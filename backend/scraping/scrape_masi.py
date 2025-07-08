# backend/scrape_masi.py

import asyncio
import re
from typing import List, Coroutine, Any

from playwright.async_api import async_playwright, TimeoutError as PlaywrightTimeoutError

# --- Configuration ---
# Add the configurations for each scraper here
SCRAPER_CONFIGS = [
    {
        "name": "TradingView",
        "url": "https://www.tradingview.com/symbols/CSEMA-MASI/",
        "selector": "div.js-symbol-header-ticker > div:first-child > div:first-child > span:first-child > span:first-child",
    },
    {
        "name": "Investing.com",
        "url": "https://ca.investing.com/indices/masi",
        "selector": "div.min-w-0 > div:first-child > div:nth-child(3) > div:first-child > div:first-child > div:first-child"
    }
]


class MasiScraper:
    """
    A web scraper to fetch the MASI index value from a given URL.
    """

    def __init__(self, name: str, url: str, selector: str):
        """
        Initializes the scraper with a URL and a CSS selector.

        Args:
            name (str): The name of the scraper (e.g., 'MarketWatch').
            url (str): The URL to scrape.
            selector (str): The CSS selector to locate the MASI value.
        """
        self.name = name
        self.url = url
        self.selector = selector

    async def scrape(self) -> tuple[str, float] | None:
        """
        Launches a browser, navigates to the URL, and scrapes the data.

        Returns:
            float | None: The MASI index value as a float, or None if scraping fails.
        """
        print(f"[{self.name}] Starting scraper for {self.url}...")
        try:
            async with async_playwright() as p:
                browser = await p.chromium.launch(
                    headless=True
                )
                page = await browser.new_page()
                await page.goto(self.url, timeout=15000)

                # Wait for the selector to be visible
                await page.wait_for_selector(self.selector, timeout=10000)
                raw_value = await page.inner_text(self.selector)

                await browser.close()

                cleaned_value = self._clean_data(raw_value)
                if cleaned_value:
                    print(f"[{self.name}] Successfully scraped value: {cleaned_value}")
                    return self.name, cleaned_value

                print(f"[{self.name}] Failed to clean raw value: {raw_value}")
                return None

        except PlaywrightTimeoutError:
            print(f"[{self.name}] Timed out waiting for selector '{self.selector}' at {self.url}")
            return None
        except Exception as e:
            print(f"[{self.name}] An error occurred: {e}")
            return None

    def _clean_data(self, raw_data: str) -> float | None:
        """
        Cleans the raw scraped data and converts it to a float.

        Args:
            raw_data (str): The raw string extracted from the web page.

        Returns:
            float | None: The cleaned value as a float, or None if cleaning fails.
        """
        try:
            # Remove thousands separators (commas, spaces) and convert comma decimal to period
            value_str = re.sub(r"[,\s]", "", raw_data).replace(",", ".")
            # Extract the first valid floating-point number from the string
            match = re.search(r"(\d+\.?\d*)", value_str)
            if match:
                return float(match.group(1))
            return None
        except (ValueError, TypeError):
            return None


async def get_masi_value() -> tuple[str, float] | None:
    """
    Runs multiple scrapers concurrently and returns the result from the first
    one to finish successfully.
    
    Returns:
        A tuple containing the source name and the scraped value, or None.
    """
    scrapers = [MasiScraper(**config) for config in SCRAPER_CONFIGS]
    tasks: List[Coroutine[Any, Any, tuple[str, float] | None]] = [s.scrape() for s in scrapers]

    # Create asyncio tasks
    pending_tasks = [asyncio.create_task(task) for task in tasks]

    while pending_tasks:
        # Wait for the first task to complete
        done, pending = await asyncio.wait(
            pending_tasks, return_when=asyncio.FIRST_COMPLETED
        )

        for task in done:
            result = task.result()
            if result is not None:
                print(f"\n✅ Success! Got result: {result}. Cancelling other scrapers...")

                # Cancel the remaining pending tasks
                for pending_task in pending:
                    pending_task.cancel()
                
                # Ensure all tasks are cancelled before returning
                if pending:
                    await asyncio.gather(*pending, return_exceptions=True)

                return result

        # If the completed tasks didn't return a value, update the list of pending tasks
        pending_tasks = list(pending)

    print("\n❌ All scrapers failed to retrieve the MASI value.")
    return None


if __name__ == "__main__":
    print("--- Starting MASI Index Scraper ---")
    print("NOTE: This requires Playwright. If not installed, run:")
    print("pip install playwright && playwright install\n")

    final_result = asyncio.run(get_masi_value())

    if final_result:
        source, value = final_result
        print(f"\n🏁 Final MASI Value from {source}: {value}")
    else:
        print("\n🏁 Could not retrieve MASI value.")

    print("\n--- Scraper Finished ---")
