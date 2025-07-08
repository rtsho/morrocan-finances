
# Project State Summary: Moroccan Finances

- **Date of Summary:** July 7, 2025

## 1. Main Project Goal

The primary goal of this project is to create a full-stack web application that allows users to track, analyze, and discuss financial assets from the Moroccan market. It fetches real-time data for indices like the MASI, allows users to manage their investment portfolios, and provides a platform for community discussions on specific assets.

## 2. Installation and Running

The project is split into a React frontend and a Python backend.

### Frontend (Vite + React)

1.  **Navigate to the root directory:**
    ```bash
    cd /path/to/moroccan-finances
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Run the development server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173` (or another port if 5173 is busy).

### Backend (FastAPI + Python)

1.  **Navigate to the backend directory:**
    ```bash
    cd /path/to/moroccan-finances/backend
    ```
2.  **Create and activate a virtual environment:** (Recommended)
    ```bash
    python -m venv .venv
    source .venv/bin/activate  # On Linux/macOS
    .venv\Scripts\activate    # On Windows
    ```
3.  **Install dependencies:**
    ```bash
    pip install -r requirements.txt
    ```
4.  **Install Playwright browsers:** (Required for scraping)
    ```bash
    playwright install
    ```
5.  **Run the API server:**
    ```bash
    uvicorn main:app --reload
    ```
    The API documentation will be available at `http://localhost:8000/docs`.

## 3. Core Implemented Features

-   **User Authentication:** Full user sign-up and login functionality using Supabase.
-   **Protected Routes:** Client-side routing is set up to protect pages like the Dashboard and Portfolio, requiring a user to be logged in.
-   **Data Scraping:** A robust scraping module (`backend/scraping`) uses Playwright to fetch the MASI index value from multiple sources (TradingView, Investing.com) concurrently, ensuring high availability of data.
-   **Backend API:** A FastAPI server provides endpoints to get health status and retrieve the latest ticker values.
-   **Component-Based UI:** The frontend is built with a clear structure of reusable React components for displaying assets, market data, and modals.
-   **Mock Data:** The frontend is currently using mock data (`src/lib/mockData.ts`) for UI development, allowing for independent work from the backend.

## 4. Technologies & Frameworks

-   **Frontend:** React, TypeScript, Vite, Tailwind CSS, React Router
-   **Backend:** Python, FastAPI, Uvicorn
-   **Database & Auth:** Supabase (PostgreSQL, GoTrue)
-   **Web Scraping:** Playwright
-   **Deployment:** Docker, Fly.io (indicated by `Dockerfile` and `fly.toml` files)

## 5. Key Files and Roles

-   `src/App.tsx`: Main frontend component, handles routing.
-   `src/lib/supabase.ts`: Initializes and exports the Supabase client for the frontend.
-   `src/contexts/AuthContext.tsx`: React context for managing global authentication state.
-   `src/pages/`: Contains the main page components (Dashboard, Portfolio, etc.).
-   `src/lib/mockData.ts`: Provides placeholder data for frontend development.
-   `backend/main.py`: The main entry point for the FastAPI application, defines API endpoints.
-   `backend/scraping/scrape_masi.py`: Contains the logic for scraping MASI index data from web sources.
-   `backend/scraping/getters.py`: Acts as a bridge between the API and the database/scraper.
-   `package.json`: Defines frontend dependencies and scripts.
-   `backend/requirements.txt`: Defines backend Python dependencies.
-   `fly.toml` / `Dockerfile`: Configuration for deploying the frontend and backend separately.

## 6. Inferred Database Schema (Supabase)

Based on the application's features, the Supabase database likely uses the following tables.

| Table Name      | Columns                                                              | Description                                            |
| --------------- | -------------------------------------------------------------------- | ------------------------------------------------------ |
| `users`         | `id`, `email`, `created_at`, ...                                     | Managed by Supabase Auth. Stores user information.     |
| `portfolios`    | `id`, `user_id` (FK to `users`), `name`                              | Stores user-created portfolios.                        |
| `transactions`  | `id`, `portfolio_id` (FK), `asset_symbol`, `type`, `quantity`, `price` | Records buy/sell transactions for assets.              |
| `assets`        | `symbol`, `name`, `type`, `sector`                                   | Stores information about tradable assets.              |
| `market_data`   | `id`, `symbol`, `value`, `source`, `created_at`                      | Stores historical values from scrapers (e.g., MASI).   |
| `threads`       | `id`, `asset_id` (FK), `user_id` (FK), `title`, `created_at`          | Stores discussion threads related to specific assets.  |
| `posts`         | `id`, `thread_id` (FK), `user_id` (FK), `content`, `created_at`      | Stores replies within a discussion thread.             |

## 7. Potential Next Steps

-   **Connect Frontend to Backend:** Replace the mock data in `src/lib/mockData.ts` with actual API calls to the FastAPI backend.
-   **Implement Portfolio Logic:** Flesh out the `BuyModal.tsx` and connect it to the backend to perform `INSERT` operations into the `transactions` table.
-   **Expand Scraping:** Add more scrapers for individual stock data, OPCVMs, and other relevant financial metrics.
-   **Automate Scraping:** Set up a scheduled task (e.g., cron job or a service like GitHub Actions Scheduler / Fly Machines) to run the scraping scripts periodically and save the data.
-   **Data Visualization:** Add charts and graphs to the dashboard to visualize portfolio performance and market trends.
-   **Flesh out Discussion Feature:** Implement the backend for creating threads and posting replies.

## 8. Architectural Notes & Design Decisions

-   **Microservices-like Architecture:** The project is intentionally split into a distinct frontend and backend. This allows for independent development, scaling, and deployment, as evidenced by the separate `fly.toml` and `Dockerfile` for each part.
-   **Scraping Strategy:** The use of Playwright was a deliberate choice over simpler libraries like `requests` or `BeautifulSoup`. This suggests the target websites are heavily reliant on JavaScript to render content, making a headless browser necessary for reliable data extraction. The concurrent scraping model (running multiple scrapers and taking the first successful result) is a robust pattern to handle failures or changes in one of the data sources.
-   **Backend-as-a-Service (BaaS):** Supabase is used for authentication and database, which significantly simplifies backend development by offloading user management and providing a ready-to-use database, allowing the team to focus on the core application logic.
-   **Mock Data Driven UI:** The frontend's reliance on `mockData.ts` is a good practice that enables parallel development. The UI can be fully built and tested before the backend API is complete. The next critical step is to phase this out.
