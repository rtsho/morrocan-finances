# backend/scraping/scrape_tickers.py

import asyncio
import re
from typing import List, Coroutine, Any, Dict

from playwright.async_api import async_playwright, TimeoutError as PlaywrightTimeoutError

# --- Configuration ---
# Add the configurations for each scraper here
SCRAPER_CONFIGS = [
    {
        "name": "CIH-Bank",
        "url": "https://ebourse.cihbank.ma/bourse/vuemarche/STOCK/CASSTOCK",
        "table_selector": "table#instrument-search-table-STOCK",
        "row_selector": "tbody > tr",
        "ticker_selector": "td.longName > a",
        "value_selector": "td.lastPrice"
    }
]


class TickerListScraper:
    """
    A web scraper to fetch a list of ticker values from a given URL.
    """

    def __init__(self, name: str, url: str, table_selector: str, row_selector: str, ticker_selector: str, value_selector: str):
        """
        Initializes the scraper with a URL and CSS selectors.
        """
        self.name = name
        self.url = url
        self.table_selector = table_selector
        self.row_selector = row_selector
        self.ticker_selector = ticker_selector
        self.value_selector = value_selector

    async def scrape(self) -> tuple[str, list[dict[str, str | float]]] | None:
        """
        Launches a browser, navigates to the URL, and scrapes the table of tickers.

        Returns:
            A tuple containing the source name and a list of dictionaries with ticker data,
            or None if scraping fails.
        """
        print(f"[{self.name}] Starting scraper for {self.url}...")
        try:
            async with async_playwright() as p:
                browser = await p.chromium.launch(headless=False)
                page = await browser.new_page()
                await page.goto(self.url, timeout=15000)

                await asyncio.sleep(5)
                await page.wait_for_selector(self.table_selector, timeout=10000)
                
                rows = await page.query_selector_all(f"{self.table_selector} {self.row_selector}")
                
                scraped_data = []
                for row in rows:
                    try:
                        ticker_element = await row.query_selector(self.ticker_selector)
                        value_element = await row.query_selector(self.value_selector)

                        if ticker_element and value_element:
                            raw_ticker = await ticker_element.inner_text()
                            raw_value = await value_element.inner_text()
                            
                            cleaned_value = self._clean_data(raw_value)
                            
                            if raw_ticker and cleaned_value is not None:
                                scraped_data.append({
                                    "ticker_symbol": raw_ticker.strip(),
                                    "value": cleaned_value
                                })
                    except Exception as e:
                        print(f"[{self.name}] Error processing a row: {e}")

                await browser.close()

                if scraped_data:
                    print(f"[{self.name}] Successfully scraped {len(scraped_data)} tickers.")
                    return self.name, scraped_data

                print(f"[{self.name}] No data scraped from the page.")
                return None

        except PlaywrightTimeoutError:
            print(f"[{self.name}] Timed out waiting for selector '{self.table_selector}' at {self.url}")
            return None
        except Exception as e:
            print(f"[{self.name}] An error occurred: {e}")
            return None

    def _clean_data(self, raw_data: str) -> float | None:
        """
        Cleans the raw scraped data and converts it to a float.
        """
        try:
            value_str = re.sub(r"[\s]", "", raw_data).replace(",", ".")
            match = re.search(r"(\d+\.?\d*)", value_str)
            if match:
                return float(match.group(1))
            return None
        except (ValueError, TypeError):
            return None


async def get_ticker_list() -> tuple[str, list[dict[str, str | float]]] | None:
    """
    Runs multiple scrapers concurrently and returns the result from the first
    one to finish successfully.
    """
    scrapers = [TickerListScraper(**config) for config in SCRAPER_CONFIGS]
    tasks: List[Coroutine[Any, Any, tuple[str, list[dict[str, str | float]]] | None]] = [s.scrape() for s in scrapers]

    pending_tasks = [asyncio.create_task(task) for task in tasks]

    while pending_tasks:
        done, pending = await asyncio.wait(
            pending_tasks, return_when=asyncio.FIRST_COMPLETED
        )

        for task in done:
            result = task.result()
            if result and result[1]: # Check if data is not empty
                print(f"\n✅ Success! Got result from {result[0]}. Cancelling other scrapers...")
                for pending_task in pending:
                    pending_task.cancel()
                if pending:
                    await asyncio.gather(*pending, return_exceptions=True)
                return result

        pending_tasks = list(pending)

    print("\n❌ All scrapers failed to retrieve the ticker list.")
    return None


if __name__ == "__main__":
    print("--- Starting Ticker List Scraper ---")
    print("NOTE: This requires Playwright. If not installed, run:")
    print("pip install playwright && playwright install\n")

    final_result = asyncio.run(get_ticker_list())

    if final_result:
        source, data = final_result
        print(f"\n🏁 Final Ticker List from {source}:")
        for item in data:
            print(f"  - {item['ticker_symbol']}: {item['value']}")
    else:
        print("\n🏁 Could not retrieve ticker list.")

    print("\n--- Scraper Finished ---")