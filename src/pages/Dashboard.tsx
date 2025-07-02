import React, { useState, useEffect } from 'react';
import { BarChart3, Coins, TrendingUp, Search, Sparkles } from 'lucide-react';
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
    <div className="space-y-12 animate-fade-in">
      {/* Hero Section */}
      <div className="text-center relative">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-secondary-500/10 rounded-3xl blur-3xl"></div>
        <div className="relative z-10 py-12">
          <div className="flex items-center justify-center mb-6">
            <div className="p-4 rounded-2xl bg-gradient-to-br from-primary-500 to-secondary-500 shadow-2xl shadow-primary-500/25">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-primary-600 via-secondary-600 to-accent-600 bg-clip-text text-transparent mb-6">
            Marchés Financiers Marocains
          </h1>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Suivez les indices boursiers, les taux d'intérêt et les prix de l'or en temps réel avec une interface moderne et intuitive
          </p>
        </div>
      </div>

      {/* Market Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <MarketCard
          title="Indice MASI"
          value={marketData.masi.value.toLocaleString('fr-FR', { maximumFractionDigits: 2 })}
          change={marketData.masi.change.toFixed(2)}
          changePercent={marketData.masi.changePercent}
          suffix="points"
          icon={<TrendingUp className="w-6 h-6 text-white" />}
          gradient="bg-gradient-to-br from-primary-500 to-primary-600"
        />
        
        <MarketCard
          title="Taux Directeur BAM"
          value={marketData.centralBankRate.value.toFixed(2)}
          suffix="%"
          icon={<BarChart3 className="w-6 h-6 text-white" />}
          gradient="bg-gradient-to-br from-secondary-500 to-secondary-600"
        />
        
        <MarketCard
          title="Or (Once)"
          value={marketData.goldPrice.value.toFixed(2)}
          change={marketData.goldPrice.change.toFixed(2)}
          changePercent={marketData.goldPrice.changePercent}
          suffix="MAD"
          icon={<Coins className="w-6 h-6 text-white" />}
          gradient="bg-gradient-to-br from-accent-500 to-accent-600"
        />
      </div>

      {/* Top Gainers */}
      <div className="animate-slide-up">
        <div className="flex items-center space-x-3 mb-8">
          <div className="p-2 rounded-xl bg-gradient-to-br from-accent-500 to-accent-600">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-neutral-900">Top Gainers</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {topGainers.map(asset => (
            <AssetCard key={asset.id} asset={asset} />
          ))}
        </div>
      </div>

      {/* Asset Search */}
      <div className="animate-slide-up">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-neutral-900">Valeurs Mobilières</h2>
          </div>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
            <input
              type="text"
              placeholder="Rechercher une valeur..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 pr-6 py-3 bg-white/70 backdrop-blur-sm border border-white/20 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent shadow-lg text-neutral-900 placeholder-neutral-500 font-medium"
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