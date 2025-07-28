export interface User {
  id: string;
  email: string;
  created_at: string;
}

export interface MarketData {
  masi: {
    value: number;
    change: number;
    changePercent: number;
    lastUpdated: string;
  };
  centralBankRate: {
    value: number;
    lastUpdated: string;
  };
  goldPrice: {
    value: number;
    change: number;
    changePercent: number;
    lastUpdated: string;
  };
}

export interface Asset {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  type: 'stock' | 'opcvm';
  sector?: string;
  lastUpdated: string;
}

export interface WatchlistItem {
  id: string;
  user_id: string;
  asset_id: string;
  created_at: string;
  asset: Asset;
}

export interface PortfolioHolding {
  id: string;
  user_id: string;
  asset_id: string;
  quantity: number;
  purchase_price: number;
  purchase_date: string;
  asset: Asset;
}

export interface UserProfile {
  id: string;
  email: string;
  display_name: string | null;
  created_at: string;
  updated_at: string;
}

export interface TickerComment {
  id: string;
  ticker_symbol: string;
  user_id: string;
  content: string;
  created_at: string;
  updated_at: string;
  user_profiles: UserProfile;
}