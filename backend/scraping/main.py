# backend/main.py

import asyncio
import os
import sys
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

# Add the parent directory to the Python path to allow module imports
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from scraping.scrape_masi import get_masi_value
from scraping.scrape_tickers import get_ticker_list
from scraping.database import insert_masi_value, insert_ticker_values

# --- Configuration ---
SCRAPE_INTERVAL_MINUTES = int(os.environ.get("SCRAPE_INTERVAL_MINUTES", 5))


async def main_loop():
    """
    Main asynchronous loop to run the scraping and insertion process periodically.
    """
    while True:
        print("--- Starting new scraping cycle ---")

        # 1. Scrape MASI value and insert into the database
        masi_result = await get_masi_value()
        if masi_result:
            source, value = masi_result
            print(f"Successfully scraped MASI value: {value} from {source}")
            insert_masi_value(value, source)
        else:
            print("Failed to scrape MASI value in this cycle.")

        # Add a small delay between scraping tasks to be polite to the servers
        await asyncio.sleep(10)

        # 2. Scrape Ticker values and insert into the database
        tickers_result = await get_ticker_list()
        if tickers_result:
            source, values = tickers_result
            print(f"Successfully scraped {len(values)} tickers from {source}")
            insert_ticker_values(values, source)
        else:
            print("Failed to scrape ticker values in this cycle.")

        print(f"--- Cycle finished. Waiting for {SCRAPE_INTERVAL_MINUTES} minutes... ---")
        await asyncio.sleep(SCRAPE_INTERVAL_MINUTES * 60)


if __name__ == "__main__":
    try:
        print("--- Starting Moroccan Finances Scraper ---")
        print(f"Scraping interval is set to {SCRAPE_INTERVAL_MINUTES} minutes.")
        print("Press Ctrl+C to stop the scraper.")
        asyncio.run(main_loop())
    except KeyboardInterrupt:
        print("\n--- Scraper stopped by user. ---")
    except Exception as e:
        print(f"An unexpected error occurred: {e}")
        # Optionally, add more specific error handling or logging here
    finally:
        print("--- Scraper shut down. ---")
