# backend/main.py

import asyncio
import os
import sys
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

# Add the parent directory to the Python path to allow module imports
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from scraping.scrape_single_value import get_value
from scraping.scrape_table import get_values
from scraping.database import insert_value, insert_values

# --- Configuration ---
SCRAPE_INTERVAL_MINUTES = int(os.environ.get("SCRAPE_INTERVAL_MINUTES", 5))


async def main_loop():
    """
    Main asynchronous loop to run the scraping and insertion process periodically.
    """
    while True:
        print("--- Starting new scraping cycle ---")

        # 1. Scrape MASI value and insert into the database
        masi_result = await get_value('MASI')
        if masi_result:
            source, value = masi_result
            print(f"Successfully scraped MASI value: {value} from {source}.\n")
            insert_value('MASI', value, source)
        else:
            print("Failed to scrape MASI value.\n")

        # 2. Scrape GOLD value and insert into the database
        gold_result = await get_value('GOLD')
        if gold_result:
            source, value = gold_result
            print(f"Successfully scraped GOLD value: {value} from {source}\n.")
            insert_value('GOLD', value, source)
        else:
            print("Failed to scrape MASI value\n.")

        # 2. Scrape BAM rate value and insert into the database
        gold_result = await get_value('BAM')
        if gold_result:
            source, value = gold_result
            print(f"Successfully scraped BAM value: {value} from {source}.\n")
            insert_value('BAM', value, source)
        else:
            print("Failed to scrape MASI value.\n")
        
        # 3. Scrape Ticker values and insert into the database
        tickers_result = await get_values('TICKERS')
        if tickers_result:
            source, values = tickers_result
            print(f"Successfully scraped {len(values)} tickers from {source}.\n")
            insert_values(values, source)
        else:
            print("Failed to scrape ticker values.\n")

        print(f"--- Cycle finished. Waiting for {SCRAPE_INTERVAL_MINUTES} minutes... ---\n")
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
