# Project State Summary

### 0. Today's Date
- July 7, 2025

### 1. Main Goal
The primary goal of this project is to scrape financial data related to the Moroccan stock market, specifically the MASI (Moroccan All Shares Index) and individual stock tickers. The scraped data is then stored in a database for future analysis and use in a financial application.

### 2. How to Install and Run
1.  **Prerequisites**: Python 3.12 and `uv` (or `pip`) are expected to be installed.
2.  **Set up Environment**:
    - Create a virtual environment: `python -m venv .venv`
    - Activate it: `source .venv/bin/activate` (Linux/macOS) or `.\.venv\Scripts\activate` (Windows).
3.  **Install Dependencies**:
    - Install Python packages: `uv pip install -r requirements.txt` (or `pip install -r requirements.txt`).
    - Install Playwright browsers: `playwright install`
4.  **Environment Variables**:
    - The application requires a Supabase backend. You must create a `.env` file in the `backend` directory and add the following variables:
      ```
      SUPABASE_URL="your_supabase_url"
      SUPABASE_KEY="your_supabase_key"
      ```
    - You can also optionally set `SCRAPE_INTERVAL_MINUTES` to control the loop timing (defaults to 5 minutes).
5.  **Run the Scraper Loop**:
    - To run the main scraping loop: `python -m scraping.main`

### 3. Core Features Implemented
- **Scheduled Scraping Loop**: The main entry point (`scraping/main.py`) runs an infinite asynchronous loop that periodically scrapes data.
- **Randomized Scraping**: Instead of concurrent scraping, the system now chooses a random source for both MASI and tickers in each cycle to reduce load and improve stealth.
- **Database Integration**: Scraped data is cleaned and stored in a Supabase `market_data` table.
- **Data Retrieval**: A getter function exists to retrieve the latest value for any given ticker from the database.

### 4. Technologies/Frameworks Used
- **Language**: Python 3.12
- **Web Scraping**: Playwright (for browser automation)
- **Concurrency/Scheduling**: `asyncio`
- **Database**: Supabase (PostgreSQL)
- **Package Management**: `uv` / `pip`
- **Environment Management**: `python-dotenv`

### 5. Key Files and Their Roles
- `scraping/main.py`: The main entry point for the application. It runs a continuous, scheduled loop to trigger the scraping of MASI and ticker values and stores them in the database.
- `scraping/scrape_masi.py`: Contains the logic for scraping the MASI index from a randomly selected source.
- `scraping/scrape_tickers.py`: Contains the logic for scraping the list of all stock tickers from a randomly selected source.
- `scraping/database.py`: Manages the connection to the Supabase database and provides functions to insert data.
- `scraping/getters.py`: Provides functions to retrieve data from the database.
- `requirements.txt`: Lists the Python dependencies for the project.

### 6. Database Schema
The project uses a single table in Supabase named `market_data`.

- **Table**: `market_data`
- **Columns**:
  - `id`: `bigint` (Primary Key)
  - `created_at`: `timestamp with time zone` (Defaults to `now()`)
  - `ticker_symbol`: `text` (e.g., "MASI", "IAM")
  - `value`: `double precision` (The scraped numerical value)
  - `source`: `text` (The website the data was scraped from, e.g., "TradingView")

### 7. Potential Future Next Steps
- **Develop API**: Implement a FastAPI server to expose the scraped data via RESTful endpoints.
- **Expand Data Sources**: Add more scrapers for redundancy and to gather a wider range of data.
- **Refine Error Handling**: Implement more robust error handling and logging, especially for cases where all scrapers in a cycle might fail.
- **Frontend Application**: Build a web or mobile frontend to visualize the market data.

### 8. Context on Design Decisions
- **Randomized Scrapers**: The initial approach used concurrent scrapers to fetch data from multiple sources at once. This has been changed to select a single, random source per cycle. This modification reduces the risk of being blocked by services for making too many requests and simplifies the logic, as there's no longer a need to manage multiple concurrent tasks for a single piece of data.
- **Environment Variables for Keys**: Supabase credentials are not hardcoded. They are loaded from environment variables (`database.py`), which is a security best practice.
- **Data Cleaning**: Each scraper has a `_clean_data` method to sanitize the scraped text, which is crucial for data consistency.