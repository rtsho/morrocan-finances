# backend/main.py

from fastapi import FastAPI, HTTPException
from scraping.getters import get_latest_ticker_value

# --- FastAPI App Initialization ---
app = FastAPI(
    title="Moroccan Finances API",
    description="API for retrieving Moroccan financial data, including the latest ticker values.",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

# --- API Endpoints ---
@app.get("/", tags=["Health"])
def read_root():
    """
    Root endpoint for health checks. Returns the application's status.
    """
    return {"status": "ok", "message": "Welcome to the Moroccan Finances API!"}

@app.get("/ticker/{ticker_symbol}", tags=["Tickers"])
def get_ticker(ticker_symbol: str):
    """
    Retrieve the latest recorded value for a given ticker symbol.

    - **ticker_symbol**: The stock or index symbol (e.g., 'MASI').
    """
    if not ticker_symbol:
        raise HTTPException(
            status_code=400,
            detail="Ticker symbol cannot be empty.",
        )

    data = get_latest_ticker_value(ticker_symbol.upper())
    
    if not data:
        raise HTTPException(
            status_code=404,
            detail=f"No data found for ticker symbol: {ticker_symbol}",
        )
        
    return {
        "ticker_symbol": ticker_symbol.upper(),
        "value": data.get("value"),
        "source": data.get("source"),
        "retrieved_at": data.get("created_at"),
    }
