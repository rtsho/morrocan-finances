import React, { useState, useEffect } from 'react';
import { Briefcase, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { PortfolioHolding } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { mockAssets } from '../lib/mockData';

const Portfolio: React.FC = () => {
  const { user } = useAuth();
  const [holdings, setHoldings] = useState<PortfolioHolding[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchPortfolio();
    }
  }, [user]);

  const fetchPortfolio = async () => {
    try {
      // Mock portfolio data
      const mockHoldings: PortfolioHolding[] = [
        {
          id: '1',
          user_id: user?.id || '',
          asset_id: '1',
          quantity: 10,
          purchase_price: 440.00,
          purchase_date: '2024-01-15',
          asset: mockAssets[0]
        },
        {
          id: '2',
          user_id: user?.id || '',
          asset_id: '7',
          quantity: 5,
          purchase_price: 1200.00,
          purchase_date: '2024-01-20',
          asset: mockAssets[6]
        }
      ];
      
      setHoldings(mockHoldings);
    } catch (error) {
      console.error('Error fetching portfolio:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateTotalValue = () => {
    return holdings.reduce((total, holding) => {
      return total + (holding.quantity * holding.asset.price);
    }, 0);
  };

  const calculateTotalCost = () => {
    return holdings.reduce((total, holding) => {
      return total + (holding.quantity * holding.purchase_price);
    }, 0);
  };

  const calculateTotalGainLoss = () => {
    return calculateTotalValue() - calculateTotalCost();
  };

  const calculateTotalGainLossPercent = () => {
    const totalCost = calculateTotalCost();
    if (totalCost === 0) return 0;
    return ((calculateTotalValue() - totalCost) / totalCost) * 100;
  };

  const totalValue = calculateTotalValue();
  const totalCost = calculateTotalCost();
  const totalGainLoss = calculateTotalGainLoss();
  const totalGainLossPercent = calculateTotalGainLossPercent();
  const isPositive = totalGainLoss > 0;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-3">
        <Briefcase className="w-8 h-8 text-red-600" />
        <h1 className="text-3xl font-bold text-gray-900">Mon Portefeuille Simulé</h1>
      </div>

      {/* Portfolio Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center space-x-3 mb-2">
            <DollarSign className="w-6 h-6 text-blue-600" />
            <h3 className="text-sm font-medium text-gray-600">Valeur Totale</h3>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {totalValue.toFixed(2)} <span className="text-sm font-normal text-gray-500">MAD</span>
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center space-x-3 mb-2">
            <DollarSign className="w-6 h-6 text-gray-600" />
            <h3 className="text-sm font-medium text-gray-600">Coût Total</h3>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {totalCost.toFixed(2)} <span className="text-sm font-normal text-gray-500">MAD</span>
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center space-x-3 mb-2">
            {isPositive ? (
              <TrendingUp className="w-6 h-6 text-emerald-600" />
            ) : (
              <TrendingDown className="w-6 h-6 text-red-600" />
            )}
            <h3 className="text-sm font-medium text-gray-600">Gain/Perte</h3>
          </div>
          <p className={`text-2xl font-bold ${isPositive ? 'text-emerald-600' : 'text-red-600'}`}>
            {isPositive ? '+' : ''}{totalGainLoss.toFixed(2)} <span className="text-sm font-normal">MAD</span>
          </p>
          <p className={`text-sm ${isPositive ? 'text-emerald-600' : 'text-red-600'}`}>
            {isPositive ? '+' : ''}{totalGainLossPercent.toFixed(2)}%
          </p>
        </div>
      </div>

      {/* Holdings */}
      {holdings.length === 0 ? (
        <div className="text-center py-12">
          <Briefcase className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Votre portefeuille est vide
          </h3>
          <p className="text-gray-600 mb-4">
            Commencez par acheter des actions depuis votre liste de suivi
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Mes Positions</h2>
          
          {holdings.map(holding => {
            const currentValue = holding.quantity * holding.asset.price;
            const costBasis = holding.quantity * holding.purchase_price;
            const gainLoss = currentValue - costBasis;
            const gainLossPercent = ((currentValue - costBasis) / costBasis) * 100;
            const isPositive = gainLoss > 0;

            return (
              <div key={holding.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="font-semibold text-gray-900">{holding.asset.symbol}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          holding.asset.type === 'stock' 
                            ? 'bg-blue-100 text-blue-700' 
                            : 'bg-purple-100 text-purple-700'
                        }`}>
                          {holding.asset.type === 'stock' ? 'Action' : 'OPCVM'}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{holding.asset.name}</p>
                      <p className="text-xs text-gray-500">
                        {holding.quantity} × {holding.purchase_price.toFixed(2)} MAD
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-lg font-semibold text-gray-900">
                      {currentValue.toFixed(2)} MAD
                    </p>
                    <div className={`flex items-center space-x-1 ${
                      isPositive ? 'text-emerald-600' : 'text-red-600'
                    }`}>
                      {isPositive ? (
                        <TrendingUp className="w-4 h-4" />
                      ) : (
                        <TrendingDown className="w-4 h-4" />
                      )}
                      <div>
                        <p className="text-sm font-medium">
                          {isPositive ? '+' : ''}{gainLoss.toFixed(2)} MAD
                        </p>
                        <p className="text-xs">
                          {isPositive ? '+' : ''}{gainLossPercent.toFixed(2)}%
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Portfolio;