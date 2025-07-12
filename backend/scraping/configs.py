

# --- Configuration ---
# Add the configurations for each scraper here
SCRAPER_CONFIGS = {
    'MASI':
        [
            {
                "name": "TradingView",
                "url": "https://www.tradingview.com/symbols/CSEMA-MASI/",
                "selector": "div.js-symbol-header-ticker > div:first-child > div:first-child > span:first-child > span:first-child",
            },
            {
                "name": "Investing.com",
                "url": "https://ca.investing.com/indices/masi",
                "selector": "div.min-w-0 > div:first-child > div:nth-child(3) > div:first-child > div:first-child > div:first-child"
            }
        ],

    'GOLD':
        [
            {
                "name": "goldbroker",
                "url": "https://goldbroker.com/charts/gold-price/mad"   ,
                "selector": "div.spot-price-per-ounce span.large-price"             
            }  
        ],

    'BAM':
        [
            {
                "name": "bank-al-maghrib",
                "url": "https://www.bkam.ma/Politique-monetaire/Cadre-strategique/Decision-de-la-politique-monetaire/Historique-des-decisions",
                "selector": "div.onlineditor table tbody tr:nth-child(3) > td:nth-child(2)"
            }
        ],

    'TICKERS': 
        [
            {
                "name": "CIH-Bank",
                "url": "https://ebourse.cihbank.ma/bourse/vuemarche/STOCK/CASSTOCK",
                "table_selector": "table#instrument-search-table-STOCK",
                "row_selector": "tbody > tr",
                "ticker_selector": "td.longName > a",
                "value_selector": "td.lastPrice"
            }
        ]
}