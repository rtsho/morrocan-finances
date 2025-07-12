# backend/scraping/test_percentage_gain.py

import asyncio
import sys
from pathlib import Path

# Import the supabase client from the local module
sys.path.append(str(Path(__file__).parent))
from database import get_top_gainers, get_bottom_gainers



async def main():
    """
    Main function to run the test queries.
    """
    print("=== Testing Supabase Queries for Percentage Gain ===")
    
    # Get top gainers
    top_gainers_result = await get_top_gainers()
    
    # Get bottom performers
    bottom_performers_result = await get_bottom_gainers()
    
    # Print the formatted results
    print("\n--- Top 10 Gainers ---")
    if top_gainers_result["formatted_results"]:
        for result in top_gainers_result["formatted_results"]:
            print(result)
    else:
        print("No top gainers found.")
    
    print("\n--- Bottom 10 Performers ---")
    if bottom_performers_result["formatted_results"]:
        for result in bottom_performers_result["formatted_results"]:
            print(result)
    else:
        print("No bottom performers found.")
    
    print("\n=== Test Complete ===")
    
    return {
        "top_gainers": top_gainers_result["data"],
        "bottom_performers": bottom_performers_result["data"]
    }

if __name__ == "__main__":
    asyncio.run(main())