import React, { useState, useEffect } from 'react';
import { Search, Plus, Star } from 'lucide-react';
import AssetCard from '../components/AssetCard';
import { mockAssets } from '../lib/mockData';
import { Asset, WatchlistItem } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';

const Watchlist: React.FC = () => {
  const { user } = useAuth();
  const [watchlistItems, setWatchlistItems] = useState<WatchlistItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddAssets, setShowAddAssets] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchWatchlist();
    }
  }, [user]);

  const fetchWatchlist = async () => {
    try {
      const { data, error } = await supabase
        .from('watchlist')
        .select('*, assets(*)')
        .eq('user_id', user?.id);

      if (error) throw error;
      
      // Mock data for demonstration
      const mockWatchlist: WatchlistItem[] = [
        {
          id: '1',
          user_id: user?.id || '',
          asset_id: '1',
          created_at: new Date().toISOString(),
          asset: mockAssets[0]
        },
        {
          id: '2',
          user_id: user?.id || '',
          asset_id: '2',
          created_at: new Date().toISOString(),
          asset: mockAssets[1]
        }
      ];
      
      setWatchlistItems(mockWatchlist);
    } catch (error) {
      console.error('Error fetching watchlist:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleWatchlistToggle = async (asset: Asset) => {
    const isInWatchlist = watchlistItems.some(item => item.asset_id === asset.id);
    
    if (isInWatchlist) {
      // Remove from watchlist
      setWatchlistItems(items => items.filter(item => item.asset_id !== asset.id));
    } else {
      // Add to watchlist
      const newItem: WatchlistItem = {
        id: Date.now().toString(),
        user_id: user?.id || '',
        asset_id: asset.id,
        created_at: new Date().toISOString(),
        asset
      };
      setWatchlistItems(items => [...items, newItem]);
    }
  };

  const filteredAssets = mockAssets.filter(asset => 
    asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    asset.symbol.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const watchlistAssetIds = watchlistItems.map(item => item.asset_id);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Ma Liste de Suivi</h1>
        <button
          onClick={() => setShowAddAssets(!showAddAssets)}
          className="flex items-center space-x-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Ajouter des Valeurs</span>
        </button>
      </div>

      {showAddAssets && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Ajouter à votre liste</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredAssets.map(asset => (
              <AssetCard
                key={asset.id}
                asset={asset}
                isInWatchlist={watchlistAssetIds.includes(asset.id)}
                onWatchlistToggle={handleWatchlistToggle}
              />
            ))}
          </div>
        </div>
      )}

      {watchlistItems.length === 0 ? (
        <div className="text-center py-12">
          <Star className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Votre liste de suivi est vide
          </h3>
          <p className="text-gray-600 mb-4">
            Commencez par ajouter des actions et OPCVMs à suivre
          </p>
          <button
            onClick={() => setShowAddAssets(true)}
            className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors"
          >
            Ajouter des Valeurs
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {watchlistItems.map(item => (
            <AssetCard
              key={item.id}
              asset={item.asset}
              isInWatchlist={true}
              onWatchlistToggle={handleWatchlistToggle}
              showBuyButton={true}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Watchlist;