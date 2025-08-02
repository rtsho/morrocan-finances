# backend/app.py

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from scraping.database import get_latest_ticker_value, get_top_gainers, get_bottom_gainers

# --- FastAPI App Initialization ---
app = FastAPI(
    title="Moroccan Finances API",
    description="API for retrieving Moroccan financial data, including the latest ticker values.",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

# --- CORS Middleware ---
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "https://moroccan-finances.fly.dev",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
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

@app.get("/top-gainers", tags=["Market Data"])
async def get_top_gainers_endpoint(limit: int = 10):
    """
    Retrieve the top stocks with the highest percentage gain.
    
    - **limit**: Number of records to return (default: 10)
    """
    result = await get_top_gainers(limit)
    
    if not result or not result["data"]:
        raise HTTPException(
            status_code=404,
            detail="No top gainers data found",
        )
        
    return {
        "count": len(result["data"]),
        "data": result["data"],
        "formatted_results": result["formatted_results"]
    }

@app.get("/bottom-performers", tags=["Market Data"])
async def get_bottom_performers_endpoint(limit: int = 10):
    """
    Retrieve the stocks with the lowest percentage gain (biggest losers).
    
    - **limit**: Number of records to return (default: 10)
    """
    result = await get_bottom_gainers(limit)
    
    if not result or not result["data"]:
        raise HTTPException(
            status_code=404,
            detail="No bottom performers data found",
        )
        
    return {
        "count": len(result["data"]),
        "data": result["data"],
        "formatted_results": result["formatted_results"]
    }


# --- Main Entry Point ---
if __name__ == "__main__":
    import uvicorn
    
    print("Starting Moroccan Finances API server...")
    print("Documentation available at: http://localhost:8000/docs")
    
    uvicorn.run(
        "app:app",
        host="0.0.0.0",
        port=8000,
        reload=False,
        log_level="info"
    )
