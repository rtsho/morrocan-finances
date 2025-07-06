# Project Status: InvestMaroc

*Date: July 6, 2025*

## 1. Main Goal of the Project

InvestMaroc is a modern web application designed to track and analyze Moroccan financial markets. The platform enables users to monitor market indices, stock prices, and manage personal watchlists and investment portfolios. It aims to provide an intuitive and visually appealing interface for both casual and serious investors interested in the Moroccan stock market.

## 2. Core Features Implemented So Far

- **Market Dashboard**: Real-time display of key market indicators including:
  - MASI index with change tracking
  - Bank Al-Maghrib central bank rate
  - Gold price in MAD with change tracking
  - Top gainers section

- **Asset Exploration**:
  - Comprehensive listing of Moroccan stocks and OPCVMs
  - Advanced search functionality with suggestions
  - Detailed asset cards showing price, change, and sector information
  - Planned interactive features for each asset card:
    - "Buy" button for quick portfolio additions
    - "Discuss" button for community engagement around specific assets

- **User Authentication**: 
  - Complete login/registration system
  - Protected routes for authenticated users

- **Watchlist Management**:
  - Add/remove assets to personal watchlist
  - Quick view of tracked assets

- **Portfolio Simulation**:
  - Track holdings with purchase information
  - Calculate current value, cost basis, and gain/loss
  - Portfolio performance summary

## 3. Technologies/Frameworks Used

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Routing**: React Router v6
- **Styling**: 
  - Tailwind CSS with custom configuration
  - Custom animations and transitions
  - Glass-effect UI components
  
- **Backend/Authentication**: 
  - Supabase for authentication and database
  
- **Visual Effects**:
  - OGL (WebGL library) for background thread effects
  - Custom shader implementations
  
- **Icons/UI Components**: 
  - Lucide React for iconography

## 4. Key Files and Their Roles

- **App Structure**:
  - `App.tsx`: Main routing configuration and application structure
  - `main.tsx`: Application entry point
  - `Layout.tsx`: Common layout with navigation and background effects

- **Pages**:
  - `Dashboard.tsx`: Main landing page with market overview
  - `Auth.tsx`: Authentication page (login/register)
  - `Watchlist.tsx`: User's watchlist management
  - `Portfolio.tsx`: Portfolio tracking and performance

- **Components**:
  - `MarketCard.tsx`: Display market indicators with change tracking
  - `AssetCard.tsx`: Display individual stock/OPCVM information
  - `ProtectedRoute.tsx`: Route guard for authenticated sections
  - `Threads.tsx`: WebGL-based background visual effect
  - `ShinyText.tsx`: Animated text effect component

- **State Management**:
  - `AuthContext.tsx`: Authentication state provider
  - `supabase.ts`: Supabase client configuration

- **Data**:
  - `mockData.ts`: Temporary mock data for development
  - `types/index.ts`: TypeScript interfaces for data structures

## 5. Database Schema

*Not yet implemented in production. Currently using mock data.*

The planned schema includes:
- Users (managed by Supabase Auth)
- Assets (stocks and OPCVMs)
- Watchlist items (user-asset relationships)
- Portfolio holdings (user assets with quantity and purchase info)

## 6. Context and Design Decisions

- **Visual Design Philosophy**:
  - Premium, modern UI with glass effects and subtle animations
  - Custom color palette featuring terracotta (`#C1512C`), teal (`#2F7F6E`), and amber (`#E0A937`)
  - Responsive design for all device sizes
  - Interactive elements with hover states and transitions

- **Development Approach**:
  - Currently using mock data to simulate real-time market updates
  - Planned integration with real market data APIs
  - Supabase selected for easy authentication and database management

- **Future Considerations**:
  - Real-time data integration with Moroccan market APIs
  - Enhanced portfolio analytics and performance tracking
  - Social features for sharing investment ideas
  - Mobile app version
  - **Upcoming Features**:
    - "Buy" button in each asset card to quickly add stocks to portfolio
    - "Discuss" button in asset cards to enable community discussions about specific stocks

- **Technical Notes**:
  - WebGL background effects (Threads component) provide visual interest while maintaining performance
  - Authentication flow is complete but currently operates with mock data
  - The application is structured to easily transition from mock data to real API data

This project represents a modern, visually appealing approach to financial market tracking specifically tailored to the Moroccan market, with a focus on user experience and interactive design.