import React, { useState, useEffect } from 'react';
import { BarChart3, Coins, TrendingUp, Search, Sparkles, Filter, MessageCircle, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import MarketCard from '../components/MarketCard';
import AssetCard from '../components/AssetCard';
import BuyModal from '../components/BuyModal';
import DiscussModal from '../components/DiscussModal';
import { mockMarketData, mockAssets } from '../lib/mockData';
import { MarketData, Asset } from '../types';

const Dashboard: React.FC = () => {
  const [marketData, setMarketData] = useState<MarketData>(mockMarketData);
  const [assets, setAssets] = useState<Asset[]>(mockAssets);
  const [topGainers, setTopGainers] = useState<Asset[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  
  // New state and hooks for buy/discuss functionality
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [buyModalOpen, setBuyModalOpen] = useState(false);
  const [discussModalOpen, setDiscussModalOpen] = useState(false);
  
  // Handler for Buy button
  const handleBuy = (asset: Asset) => {
    if (!user) {
      // Redirect to auth if not logged in
      navigate('/auth');
      return;
    }
    
    // Open buy modal
    setSelectedAsset(asset);
    setBuyModalOpen(true);
  };
  
  // Handler for Discuss button
  const handleDiscuss = (asset: Asset) => {
    // Open discuss modal
    setSelectedAsset(asset);
    setDiscussModalOpen(true);
  };

  useEffect(() => {
    const fetchTopGainers = async () => {
      try {
        const response = await fetch('http://localhost:8000/top-gainers');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const result = await response.json();
        const formattedAssets: Asset[] = result.data.map((gainer: any) => ({
          id: gainer.ticker_symbol,
          symbol: gainer.ticker_symbol,
          name: gainer.ticker_symbol,
          price: gainer.latest_value,
          change: gainer.latest_value - gainer.previous_day_value,
          changePercent: gainer.percentage_gain,
          type: 'stock',
          lastUpdated: new Date().toISOString(),
        }));
        setTopGainers(formattedAssets);
      } catch (error) {
        console.error('Failed to fetch top gainers:', error);
      }
    };

    fetchTopGainers();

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

  return (
    <div className="space-y-20 animate-fade-in">
      {/* Hero Section */}
      <div className="text-center relative">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500/8 to-secondary-500/8 rounded-3xl blur-3xl"></div>
        <div className="relative z-10 py-12">
          <div className="flex items-center justify-center mb-6">
            <div className="p-4 rounded-2xl gradient-hero shadow-2xl">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-4">
            <span className="text-primary-700">Marchés Financiers </span>
            <span style={{ color: "#004d28" }}>Marocains</span>
          </h1>
          <div className="h-1 w-32 mx-auto rounded-full mb-6" style={{ background: "linear-gradient(to right, #C1512C, #004d28)" }}></div>
          <p className="text-xl text-neutral-700 max-w-3xl mx-auto leading-relaxed">
            Suivez les indices boursiers, les taux d'intérêt et les prix de l'or en temps réel avec une interface moderne et intuitive
          </p>
        </div>
      </div>

      {/* Market Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <MarketCard
          title="Indice MASI"
          value={marketData.masi.value.toLocaleString('fr-FR', { maximumFractionDigits: 2 })}
          change={marketData.masi.change.toFixed(2)}
          changePercent={marketData.masi.changePercent}
          suffix="points"
          icon={<TrendingUp className="w-6 h-6 text-white" />}
          gradient="bg-primary-500"
        />
        
        <MarketCard
          title="Taux Directeur BAM"
          value={marketData.centralBankRate.value.toFixed(2)}
          suffix="%"
          icon={<BarChart3 className="w-6 h-6 text-white" />}
          gradient="bg-secondary-500"
          customBgColor="#004d28"
        />
        
        <MarketCard
          title="Or (Once)"
          value={marketData.goldPrice.value.toFixed(2)}
          change={marketData.goldPrice.change.toFixed(2)}
          changePercent={marketData.goldPrice.changePercent}
          suffix="MAD"
          icon={<Coins className="w-6 h-6 text-white" />}
          gradient="bg-accent-500"
        />
      </div>

      {/* Top Gainers */}
      <div className="animate-slide-up mt-24">
        <div className="flex items-center space-x-3 mb-8">
          <div className="p-2 rounded-xl shadow-lg laser-effect" style={{ backgroundColor: "#004d28" }}>
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-neutral-900">Top Gainers</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {topGainers.map(asset => (
            <AssetCard
              key={asset.id}
              asset={asset}
              showBuyButton={true}
              showDiscussButton={true}
              onBuy={handleBuy}
              onDiscuss={handleDiscuss}
            />
          ))}
        </div>
      </div>

      {/* Asset Search Section */}
      <div className="animate-slide-up">
        {/* Header */}
        <div className="flex items-center space-x-3 mb-6">
          <div className="p-2 rounded-xl bg-primary-500 shadow-lg">
            <BarChart3 className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-neutral-900">Valeurs Mobilières</h2>
        </div>
        
        {/* Full-width Search Bar */}
        <div className="relative group mb-8">
          <div className={`relative glass-effect rounded-xl border-2 transition-all duration-300 shadow-lg ${
            searchFocused 
              ? 'border-primary-400 shadow-xl ring-4 ring-primary-100 scale-[1.01]' 
              : 'border-white/40 hover:border-primary-300 hover:shadow-xl'
          }`}>
            <div className="flex items-center">
              <div className={`p-4 rounded-l-xl transition-all duration-300 ${
                searchFocused ? 'bg-primary-500 shadow-inner' : 'bg-neutral-100'
              }`}>
                <Search className={`w-6 h-6 transition-colors duration-300 ${
                  searchFocused ? 'text-white' : 'text-neutral-500'
                }`} />
              </div>
              
              <input
                type="text"
                placeholder="Rechercher une valeur..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                className="flex-1 px-6 py-4 bg-transparent text-neutral-900 placeholder-neutral-500 font-medium text-lg focus:outline-none"
              />
              
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="p-3 mr-3 rounded-lg text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100 transition-colors duration-200 text-xl font-bold"
                >
                  ×
                </button>
              )}
              
              <div className="p-2 mr-3">
                <button className="p-3 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-600 transition-colors duration-200 shadow-sm">
                  <Filter className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            {/* Search results count */}
            {searchTerm && (
              <div className="px-6 pb-4">
                <p className="text-sm text-neutral-700 font-medium">
                  {filteredAssets.length} résultat{filteredAssets.length !== 1 ? 's' : ''} trouvé{filteredAssets.length !== 1 ? 's' : ''}
                </p>
              </div>
            )}
          </div>
          
          {/* Search suggestions */}
          {searchFocused && !searchTerm && (
            <div className="absolute top-full left-0 right-0 mt-2 glass-effect rounded-xl border border-white/30 shadow-xl p-4 z-50">
              <p className="text-sm text-neutral-700 mb-3 font-semibold">Recherche rapide :</p>
              <div className="flex flex-wrap gap-2">
                {['ATW', 'IAM', 'BCP', 'OPCVM'].map((term) => (
                  <button
                    key={term}
                    onClick={() => setSearchTerm(term)}
                    className="px-4 py-2 bg-primary-50 text-primary-700 rounded-lg text-sm font-semibold hover:bg-primary-100 border border-primary-200 transition-all duration-200 shadow-sm"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Assets Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAssets.map(asset => (
            <AssetCard
              key={asset.id}
              asset={asset}
              showBuyButton={true}
              showDiscussButton={true}
              onBuy={handleBuy}
              onDiscuss={handleDiscuss}
            />
          ))}
        </div>
        
        {/* No results state */}
        {searchTerm && filteredAssets.length === 0 && (
          <div className="text-center py-12">
            <div className="p-4 rounded-2xl bg-neutral-100 w-16 h-16 mx-auto mb-4 flex items-center justify-center shadow-sm">
              <Search className="w-8 h-8 text-neutral-400" />
            </div>
            <h3 className="text-xl font-semibold text-neutral-900 mb-2">
              Aucun résultat trouvé
            </h3>
            <p className="text-neutral-700 mb-4">
              Essayez avec un autre terme de recherche
            </p>
            <button
              onClick={() => setSearchTerm('')}
              className="text-primary-600 hover:text-primary-700 font-semibold"
            >
              Effacer la recherche
            </button>
          </div>
        )}
      </div>
      
      {/* Buy Modal */}
      {buyModalOpen && selectedAsset && (
        <BuyModal
          asset={selectedAsset}
          onClose={() => setBuyModalOpen(false)}
          onConfirm={(quantity, price) => {
            // For now, just close the modal
            console.log(`Buy ${quantity} of ${selectedAsset.symbol} at ${price} MAD`);
            setBuyModalOpen(false);
          }}
        />
      )}
      
      {/* Discuss Modal */}
      {discussModalOpen && selectedAsset && (
        <DiscussModal
          asset={selectedAsset}
          onClose={() => setDiscussModalOpen(false)}
        />
      )}
    </div>
  );
};

export default Dashboard;