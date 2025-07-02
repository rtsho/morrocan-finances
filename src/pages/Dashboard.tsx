import React, { useState, useEffect } from 'react';
import { BarChart3, Coins, TrendingUp, Search } from 'lucide-react';
import MarketCard from '../components/MarketCard';
import AssetCard from '../components/AssetCard';
import { mockMarketData, mockAssets } from '../lib/mockData';
import { MarketData, Asset } from '../types';

const Dashboard: React.FC = () => {
  const [marketData, setMarketData] = useState<MarketData>(mockMarketData);
  const [assets, setAssets] = useState<Asset[]>(mockAssets);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setMarketData(prev => ({
        ...prev,
        masi: {
          ...prev.masi,
          value: prev.masi.value + (Math.random() - 0.5) * 20,
          change: prev.masi.change + (Math.random() - 0.5) * 10,
        }
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const filteredAssets = assets.filter(asset => 
    asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    asset.symbol.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const topGainers = assets
    .filter(asset => asset.changePercent > 0)
    .sort((a, b) => b.changePercent - a.changePercent)
    .slice(0, 3);

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Marchés Financiers Marocains
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Suivez les indices boursiers, les taux d'intérêt et les prix de l'or en temps réel
        </p>
      </div>

      {/* Market Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MarketCard
          title="Indice MASI"
          value={marketData.masi.value.toLocaleString('fr-FR', { maximumFractionDigits: 2 })}
          change={marketData.masi.change.toFixed(2)}
          changePercent={marketData.masi.changePercent}
          suffix="points"
          icon={<TrendingUp className="w-6 h-6 text-white" />}
          color="bg-red-600"
        />
        
        <MarketCard
          title="Taux Directeur BAM"
          value={marketData.centralBankRate.value.toFixed(2)}
          suffix="%"
          icon={<BarChart3 className="w-6 h-6 text-white" />}
          color="bg-blue-600"
        />
        
        <MarketCard
          title="Or (Once)"
          value={marketData.goldPrice.value.toFixed(2)}
          change={marketData.goldPrice.change.toFixed(2)}
          changePercent={marketData.goldPrice.changePercent}
          suffix="MAD"
          icon={<Coins className="w-6 h-6 text-white" />}
          color="bg-yellow-600"
        />
      </div>

      {/* Top Gainers */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Top Gainers</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {topGainers.map(asset => (
            <AssetCard key={asset.id} asset={asset} />
          ))}
        </div>
      </div>

      {/* Asset Search */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Valeurs Mobilières</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher une valeur..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAssets.map(asset => (
            <AssetCard key={asset.id} asset={asset} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;