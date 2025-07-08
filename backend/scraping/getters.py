# backend/scraping/getters.py

from .database import supabase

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
