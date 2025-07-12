# backend/scrape_masi.py

import asyncio
import random
import re
from typing import List, Coroutine, Any

from playwright.async_api import async_playwright, TimeoutError as PlaywrightTimeoutError

from .configs import SCRAPER_CONFIGS

class ScrapeSingleValue:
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
            value_str = re.sub(r"[\s,]", "", raw_data)
            # Extract the first valid floating-point number from the string
            match = re.search(r"(\d+\.?\d*)", value_str)
            if match:
                return float(match.group(1))
            return None
        except (ValueError, TypeError):
            return None


async def get_value(which: str) -> tuple[str, float] | None:
    """
    Selects a random scraper from the configuration and attempts to scrape
    the MASI value.

    Returns:
        A tuple containing the source name and the scraped value, or None if
        the randomly selected scraper fails.
    """
    # Select a random scraper configuration
    random_config = random.choice(SCRAPER_CONFIGS[which])
    
    print(f"Randomly selected scraper: {random_config['name']}")
    
    # Instantiate and run the selected scraper
    scraper = ScrapeSingleValue(**random_config)
    result = await scraper.scrape()

    if result:
        print(f"\n✅ Success! Got result from {random_config['name']}: {result}")
        return result
    else:
        print(f"\n❌ Scraper {random_config['name']} failed to retrieve the MASI value.")
        return None


async def get_value_resilient(which: str) -> tuple[str, float] | None:
    """
    Tries multiple scrapers from the configuration until one succeeds or all fail.
    
    This function is more resilient than get_value as it will try all available
    scrapers for the given type instead of just one random scraper.
    
    Args:
        which (str): The type of value to scrape (e.g., 'MASI').
        
    Returns:
        A tuple containing the source name and the scraped value, or None if
        all scrapers fail.
    """
    # Make a copy of the scraper configurations to avoid modifying the original
    configs_copy = SCRAPER_CONFIGS[which].copy()
    
    print(f"Starting resilient scraping for {which} with {len(configs_copy)} scrapers")
    
    # Try scrapers until one succeeds or we run out of options
    while configs_copy:
        # Pop a random configuration
        random_index = random.randrange(len(configs_copy))
        config = configs_copy.pop(random_index)
        
        print(f"Trying scraper: {config['name']} ({len(configs_copy)} remaining)")
        
        # Instantiate and run the selected scraper
        scraper = ScrapeSingleValue(**config)
        result = await scraper.scrape()
        
        if result:
            print(f"\n✅ Success! Got result from {config['name']}: {result}")
            return result
        else:
            print(f"\n❌ Scraper {config['name']} failed to retrieve the value.")
    
    print(f"\n❌ All scrapers failed to retrieve the {which} value.")
    return None


if __name__ == "__main__":
    print("--- Starting MASI Index Scraper ---")
    print("NOTE: This requires Playwright. If not installed, run:")
    print("pip install playwright && playwright install\n")

    # Choose which function to use
    use_resilient = True
    
    if use_resilient:
        print("Using resilient scraping method (will try multiple scrapers)")
        final_result = asyncio.run(get_value_resilient('MASI'))
    else:
        print("Using single scraper method (will try only one random scraper)")
        final_result = asyncio.run(get_value('MASI'))

    if final_result:
        source, value = final_result
        print(f"\n🏁 Final MASI Value from {source}: {value}")
    else:
        print("\n🏁 Could not retrieve MASI value.")

    print("\n--- Scraper Finished ---")
