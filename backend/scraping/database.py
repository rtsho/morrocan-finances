# backend/scraping/database.py

import os
from supabase import create_client, Client
from typing import List, Dict, Any

# --- Supabase Configuration ---
# It's recommended to use environment variables for these
SUPABASE_URL = os.environ.get("SUPABASE_URL", "YOUR_SUPABASE_URL")
SUPABASE_KEY = os.environ.get("SUPABASE_KEY", "YOUR_SUPABASE_KEY")

if not SUPABASE_URL or not SUPABASE_KEY:
    raise ValueError("Supabase URL and Key must be set as environment variables.")

supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

def insert_masi_value(value: float, source: str):
    """
    Inserts the scraped MASI value into the Supabase table.

    Args:
        value (float): The MASI index value.
        source (str): The source from which the value was scraped (e.g., 'MarketWatch').
    """
    try:
        data, count = supabase.table('market_data').insert({
            "ticker_symbol": "MASI",
            "value": value,
            "source": source
        }).execute()
        
        print(f"Successfully inserted: {data}")
        return data
        
    except Exception as e:
        print(f"Error inserting data into Supabase: {e}")
        return None

def insert_ticker_values(values: List[Dict[str, Any]], source: str):
    """
    Inserts a list of scraped ticker values into the Supabase table.

    Args:
        values (list): A list of dictionaries, each with 'ticker_symbol' and 'value'.
        source (str): The source from which the values were scraped.
    """
    try:
        records_to_insert = [
            {**item, "source": source} for item in values
        ]
        
        data, count = supabase.table('market_data').insert(records_to_insert).execute()
        
        print(f"Successfully inserted {len(records_to_insert)} ticker values from {source}.")
        return data
        
    except Exception as e:
        print(f"Error inserting ticker data into Supabase: {e}")
        return None
