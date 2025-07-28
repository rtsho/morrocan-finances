# InvestMaroc: Moroccan Finances Tracker

InvestMaroc is a full-stack web application designed to track, analyze, and discuss financial assets from the Moroccan market. The platform enables users to monitor market indices, stock prices, and manage personal watchlists and investment portfolios. It aims to provide an intuitive, modern, and visually appealing interface for both casual and serious investors interested in the Moroccan stock market.

## ✨ Core Features

-   **Market Dashboard**: Real-time display of key market indicators including the MASI index, Bank Al-Maghrib central bank rate, and gold prices.
-   **Asset Exploration**: A comprehensive listing of Moroccan stocks and OPCVMs with advanced search and detailed asset cards.
-   **User Authentication**: Secure user sign-up and login functionality powered by Supabase, with protected routes for user-specific pages.
-   **Watchlist Management**: Ability for users to add/remove assets to a personal watchlist for easy tracking.
-   **Portfolio Simulation**: Track holdings with purchase information, and calculate current value, cost basis, and gain/loss.
-   **Community Discussion**: A dedicated space for users to discuss specific assets, fostering a community of investors.
-   **Data Scraping**: A robust backend module scrapes financial data from multiple sources concurrently to ensure data availability.

## 🛠️ Technologies & Frameworks

| Category          | Technology                                                              |
| ----------------- | ----------------------------------------------------------------------- |
| **Frontend**      | React 18, TypeScript, Vite, React Router v6                             |
| **Styling**       | Tailwind CSS, Custom Animations, Glass-effect UI                        |
| **Visuals**       | OGL (WebGL), Lucide React (Icons)                                       |
| **Backend**       | Python, FastAPI, Uvicorn                                                |
| **Database & Auth** | Supabase (PostgreSQL, GoTrue)                                           |
| **Web Scraping**  | Playwright                                                              |
| **Deployment**    | Docker, Fly.io                                                          |

## 🚀 Getting Started

The project is a monorepo split into a React frontend and a Python backend.

### Frontend Setup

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
    The application will be available at `http://localhost:5173`.

### Backend Setup

1.  **Navigate to the backend directory:**
    ```bash
    cd /path/to/moroccan-finances/backend
    ```
2.  **Create and activate a virtual environment:**
    ```bash
    python -m venv .venv
    # On Linux/macOS
    source .venv/bin/activate
    # On Windows
    .venv\Scripts\activate
    ```
3.  **Install dependencies:**
    ```bash
    pip install -r requirements.txt
    ```
4.  **Install Playwright browsers (for scraping):**
    ```bash
    playwright install
    ```
5.  **Run the API server:**
    ```bash
    uvicorn main:app --reload
    ```
    The API documentation will be available at `http://localhost:8000/docs`.

## 📂 Project Structure & Key Files

-   `frontend/`: Contains the React frontend application.
    -   `src/App.tsx`: Main component, handles routing.
    -   `src/pages/`: Main page components (Dashboard, Portfolio, etc.).
    -   `src/components/`: Reusable React components.
    -   `src/lib/supabase.ts`: Initializes the Supabase client.
    -   `src/contexts/AuthContext.tsx`: Manages global authentication state.
    -   `src/lib/mockData.ts`: Provides placeholder data for UI development.
-   `backend/`: Contains the FastAPI backend application.
    -   `main.py`: Main entry point for the FastAPI app, defines API endpoints.
    -   `scraping/`: Contains the logic for scraping financial data.
-   `supabase/`: Contains database migrations.
-   `fly.toml` & `Dockerfile`: Configuration for deploying the frontend and backend.

## 🏛️ Architecture & Design Decisions

-   **Microservices-like Architecture**: The project is split into distinct frontend and backend services, allowing for independent development, scaling, and deployment.
-   **Backend-as-a-Service (BaaS)**: Supabase is used for authentication and database, simplifying backend development by offloading user management.
-   **Robust Scraping Strategy**: Playwright is used to handle JavaScript-heavy websites. The concurrent scraping model (running multiple scrapers and taking the first successful result) ensures high data availability.
-   **Mock Data Driven UI**: The frontend heavily utilizes `mockData.ts`, enabling parallel development and allowing the UI to be built and tested independently of the backend API.
-   **Visual Design Philosophy**: The UI is designed to be modern and premium, featuring glass effects, subtle animations, and a custom color palette to create an engaging user experience.

## 🗃️ Database Schema

The database schema is managed via Supabase migrations. The core tables include:

| Table Name        | Description                                            |
| ----------------- | ------------------------------------------------------ |
| `user_profiles`   | Stores public user data, linked to `auth.users`.       |
| `ticker_comments` | Stores user comments on specific financial assets.     |
| `portfolios`      | Stores user-created portfolios.                        |
| `transactions`    | Records buy/sell transactions for assets.              |
| `assets`          | Stores information about tradable assets.              |
| `market_data`     | Stores historical values from scrapers.                |

## 🗺️ Roadmap & Future Work

-   **Implement Full Portfolio Logic**: Connect the "Buy" and "Sell" modals to the backend to persist transactions.
-   **Expand Scraping**: Add more scrapers for individual stocks, OPCVMs, and other financial metrics.
-   **Automate Scraping**: Set up scheduled tasks to run scraping scripts periodically.
-   **Data Visualization**: Add charts and graphs to visualize portfolio performance and market trends.

For a detailed list of recent changes, please see the `CHANGELOG.md` file.