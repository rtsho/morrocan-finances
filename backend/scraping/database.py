# backend/scraping/database.py

import os
import sys
import traceback
from pathlib import Path
from dotenv import load_dotenv
from supabase import create_client, Client
from typing import List, Dict, Any, Optional

# Singleton class for Supabase client
class SupabaseClient:
    _instance = None
    _initialized = False
    client = None
    
    def __new__(cls):
        if cls._instance is None:
            print(f"Creating new SupabaseClient instance")
            cls._instance = super(SupabaseClient, cls).__new__(cls)
        cls._instance.initialize()
        return cls._instance
    
    def initialize(self):
        """Initialize the Supabase client if not already initialized"""
        if self._initialized:
            return
        
        print(f"Initializing Supabase client")
        
        # --- Environment Variables Configuration ---
        # Check if environment variables are already set
        supabase_url = os.environ.get("SUPABASE_URL")
        supabase_key = os.environ.get("SUPABASE_KEY")
        
        # If environment variables are not set, try to load from .env file
        if not supabase_url or not supabase_key:
            # Determine the path to the .env file (one directory up from this script)
            env_path = Path(__file__).parent.parent / '.env'
            
            # Load environment variables from .env file
            if not load_dotenv(dotenv_path=env_path):
                print(f"Warning: Could not load .env file from {env_path}")
            
            # Try to get environment variables again after loading .env
            supabase_url = os.environ.get("SUPABASE_URL")
            supabase_key = os.environ.get("SUPABASE_KEY")
        
        # Validate that required environment variables are set
        if not supabase_url:
            print("Error: SUPABASE_URL environment variable is not set.")
            print("Please ensure it is defined in your environment or .env file")
            sys.exit(1)
        
        if not supabase_key:
            print("Error: SUPABASE_KEY environment variable is not set.")
            print("Please ensure it is defined in your environment or .env file")
            sys.exit(1)
        
        # Initialize Supabase client
        try:
            self.client = create_client(supabase_url, supabase_key)
            print(f"Successfully connected to Supabase at {supabase_url}")
            self._initialized = True
        except Exception as e:
            print(f"Error connecting to Supabase: {e}")
            traceback.print_exc()
            sys.exit(1)

# Create a singleton instance
_supabase_instance = SupabaseClient()
supabase = _supabase_instance.client


def insert_value(label: str, value: float, source: str):
    """
    Inserts the scraped value into the Supabase table.

    Args:
        label (str): The ticker symbol or identifier.
        value (float): The numerical value.
        source (str): The source from which the value was scraped (e.g., 'MarketWatch').
        
    Returns:
        dict | None: The inserted data if successful, None otherwise.
    """
    try:
        data, count = supabase.table('market_data').insert({
            "ticker_symbol": label,
            "value": value,
            "source": source
        }).execute()
        
        print(f"Successfully inserted: {data}")
        return data
        
    except Exception as e:
        print(f"Error inserting data into Supabase: {e}")
        return None


def insert_values(values: List[Dict[str, Any]], source: str):
    """
    Inserts a list of scraped ticker values into the Supabase table.

    Args:
        values (list): A list of dictionaries, each with 'ticker_symbol' and 'value'.
        source (str): The source from which the values were scraped.
        
    Returns:
        dict | None: The inserted data if successful, None otherwise.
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

def get_connection_status() -> bool:
    """
    Check if the Supabase connection is active.
    
    Returns:
        bool: True if connected, False otherwise
    """
    global supabase
    return supabase is not None


def get_latest_ticker_value(ticker_symbol: str):
    """
    Retrieves the most recent value for a given ticker symbol from the database.

    Args:
        ticker_symbol (str): The ticker symbol to look up (e.g., 'MASI').

    Returns:
        The latest ticker data or None if not found.
    """
    try:
        response = (
            supabase.table("market_data")
            .select("value, created_at, source")
            .eq("ticker_symbol", ticker_symbol)
            .order("created_at", desc=True)
            .limit(1)
            .execute()
        )
        
        if response.data:
            return response.data[0]
        return None
        
    except Exception as e:
        print(f"Error fetching latest ticker value for {ticker_symbol}: {e}")
        return None


async def get_top_gainers(limit=10):
    """
    Retrieves the top stocks with the highest percentage gain.
    Excludes records where either latest_value or previous_day_value is null.
    
    Args:
        limit (int): Number of records to return (default: 10)
        
    Returns:
        Dictionary containing data and formatted results
    """
    try:
        response = supabase.table('ticker_percentage_gain') \
            .select('ticker_symbol, latest_value, previous_day_value, percentage_gain') \
            .neq('ticker_symbol', 'MASI') \
            .neq('ticker_symbol', 'BAM') \
            .filter('latest_value', 'not.is', 'null') \
            .filter('previous_day_value', 'not.is', 'null') \
            .order('percentage_gain', desc=True) \
            .limit(limit) \
            .execute()
            
        data = response.data
        
        # Create a formatted list of results
        result_list = []
        if data:
            for i, stock in enumerate(data, 1):
                result_list.append(
                    f"{i}. {stock['ticker_symbol']}: {stock['percentage_gain']:.2f}% " +
                    f"({stock['previous_day_value']:.2f} → {stock['latest_value']:.2f})"
                )
        else:
            result_list.append("No data found for top gainers.")
            
        return {
            "data": data,
            "formatted_results": result_list
        }
        
    except Exception as e:
        error_msg = f"Error retrieving top gainers: {e}"
        print(error_msg)
        return {
            "data": None,
            "formatted_results": [error_msg]
        }


async def get_bottom_gainers(limit=10):
    """
    Retrieves the stocks with the lowest percentage gain (biggest losers).
    Excludes records where either latest_value or previous_day_value is null.
    
    Args:
        limit (int): Number of records to return (default: 10)
        
    Returns:
        Dictionary containing data and formatted results
    """
    try:
        response = supabase.table('ticker_percentage_gain') \
            .select('ticker_symbol, latest_value, previous_day_value, percentage_gain') \
            .filter('latest_value', 'not.is', 'null') \
            .filter('previous_day_value', 'not.is', 'null') \
            .order('percentage_gain') \
            .limit(limit) \
            .execute()
            
        data = response.data
        
        # Create a formatted list of results
        result_list = []
        if data:
            for i, stock in enumerate(data, 1):
                result_list.append(
                    f"{i}. {stock['ticker_symbol']}: {stock['percentage_gain']:.2f}% " +
                    f"({stock['previous_day_value']:.2f} → {stock['latest_value']:.2f})"
                )
        else:
            result_list.append("No data found for bottom performers.")
            
        return {
            "data": data,
            "formatted_results": result_list
        }
        
    except Exception as e:
        error_msg = f"Error retrieving bottom performers: {e}"
        print(error_msg)
        return {
            "data": None,
            "formatted_results": [error_msg]
        }