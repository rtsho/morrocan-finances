import React from 'react';
import { Star, Plus, TrendingUp, TrendingDown } from 'lucide-react';
import { Asset } from '../types';

interface AssetCardProps {
  asset: Asset;
  isInWatchlist?: boolean;
  onWatchlistToggle?: (asset: Asset) => void;
  onBuy?: (asset: Asset) => void;
  showBuyButton?: boolean;
}

const AssetCard: React.FC<AssetCardProps> = ({
  asset,
  isInWatchlist,
  onWatchlistToggle,
  onBuy,
  showBuyButton = false
}) => {
  const isPositive = asset.changePercent > 0;
  const isNegative = asset.changePercent < 0;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <h3 className="font-semibold text-gray-900">{asset.symbol}</h3>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
              asset.type === 'stock' 
                ? 'bg-blue-100 text-blue-700' 
                : 'bg-purple-100 text-purple-700'
            }`}>
              {asset.type === 'stock' ? 'Action' : 'OPCVM'}
            </span>
          </div>
          <p className="text-sm text-gray-600 mb-2">{asset.name}</p>
          {asset.sector && (
            <p className="text-xs text-gray-500">{asset.sector}</p>
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          {onWatchlistToggle && (
            <button
              onClick={() => onWatchlistToggle(asset)}
              className={`p-2 rounded-lg border transition-colors ${
                isInWatchlist
                  ? 'bg-yellow-50 border-yellow-200 text-yellow-600'
                  : 'bg-gray-50 border-gray-200 text-gray-400 hover:text-yellow-600 hover:bg-yellow-50'
              }`}
            >
              <Star className={`w-4 h-4 ${isInWatchlist ? 'fill-current' : ''}`} />
            </button>
          )}
          
          {showBuyButton && onBuy && (
            <button
              onClick={() => onBuy(asset)}
              className="p-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-600 hover:bg-emerald-100 transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <p className="text-2xl font-bold text-gray-900">
            {asset.price.toFixed(2)} <span className="text-sm font-normal text-gray-500">MAD</span>
          </p>
        </div>
        
        <div className={`flex items-center space-x-1 ${
          isPositive ? 'text-emerald-600' : isNegative ? 'text-red-600' : 'text-gray-600'
        }`}>
          {isPositive && <TrendingUp className="w-4 h-4" />}
          {isNegative && <TrendingDown className="w-4 h-4" />}
          <div className="text-right">
            <p className="text-sm font-medium">
              {isPositive ? '+' : ''}{asset.change.toFixed(2)}
            </p>
            <p className="text-xs">
              {isPositive ? '+' : ''}{asset.changePercent.toFixed(2)}%
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssetCard;