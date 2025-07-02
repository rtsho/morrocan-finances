import { MarketData, Asset } from '../types';

export const mockMarketData: MarketData = {
  masi: {
    value: 12847.32,
    change: 156.78,
    changePercent: 1.24,
    lastUpdated: new Date().toISOString()
  },
  centralBankRate: {
    value: 3.00,
    lastUpdated: new Date().toISOString()
  },
  goldPrice: {
    value: 2384.50,
    change: -12.30,
    changePercent: -0.51,
    lastUpdated: new Date().toISOString()
  }
};

export const mockAssets: Asset[] = [
  // Stocks
  {
    id: '1',
    symbol: 'ATW',
    name: 'Attijariwafa Bank',
    price: 452.00,
    change: 8.50,
    changePercent: 1.92,
    type: 'stock',
    sector: 'Banques',
    lastUpdated: new Date().toISOString()
  },
  {
    id: '2',
    symbol: 'IAM',
    name: 'Maroc Telecom',
    price: 135.80,
    change: -2.20,
    changePercent: -1.59,
    type: 'stock',
    sector: 'Télécommunications',
    lastUpdated: new Date().toISOString()
  },
  {
    id: '3',
    symbol: 'LHM',
    name: 'LafargeHolcim Maroc',
    price: 1890.00,
    change: 15.00,
    changePercent: 0.80,
    type: 'stock',
    sector: 'Matériaux de construction',
    lastUpdated: new Date().toISOString()
  },
  {
    id: '4',
    symbol: 'BCP',
    name: 'Banque Centrale Populaire',
    price: 278.50,
    change: 3.25,
    changePercent: 1.18,
    type: 'stock',
    sector: 'Banques',
    lastUpdated: new Date().toISOString()
  },
  {
    id: '5',
    symbol: 'BMCE',
    name: 'Bank of Africa',
    price: 198.75,
    change: -1.85,
    changePercent: -0.92,
    type: 'stock',
    sector: 'Banques',
    lastUpdated: new Date().toISOString()
  },
  {
    id: '6',
    symbol: 'TQM',
    name: 'Taqa Morocco',
    price: 892.00,
    change: 12.50,
    changePercent: 1.42,
    type: 'stock',
    sector: 'Utilities',
    lastUpdated: new Date().toISOString()
  },
  // OPCVMs
  {
    id: '7',
    symbol: 'BMCE-DIVERSIFIE',
    name: 'BMCE Capital Diversifié',
    price: 1245.80,
    change: 4.60,
    changePercent: 0.37,
    type: 'opcvm',
    lastUpdated: new Date().toISOString()
  },
  {
    id: '8',
    symbol: 'WAFA-MONETAIRE',
    name: 'Wafa Gestion Monétaire',
    price: 1078.95,
    change: 0.15,
    changePercent: 0.01,
    type: 'opcvm',
    lastUpdated: new Date().toISOString()
  },
  {
    id: '9',
    symbol: 'CDG-OBLIGATAIRE',
    name: 'CDG Capital Obligataire',
    price: 1156.30,
    change: 2.40,
    changePercent: 0.21,
    type: 'opcvm',
    lastUpdated: new Date().toISOString()
  },
  {
    id: '10',
    symbol: 'ATTIJARI-ACTIONS',
    name: 'Attijari Invest Actions',
    price: 1834.75,
    change: 28.90,
    changePercent: 1.60,
    type: 'opcvm',
    lastUpdated: new Date().toISOString()
  }
];