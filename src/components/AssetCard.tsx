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
    <div className="group relative overflow-hidden bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6 card-hover">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50/50 to-secondary-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <h3 className="font-bold text-neutral-900 text-lg">{asset.symbol}</h3>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                asset.type === 'stock' 
                  ? 'bg-gradient-to-r from-primary-100 to-primary-200 text-primary-700' 
                  : 'bg-gradient-to-r from-secondary-100 to-secondary-200 text-secondary-700'
              }`}>
                {asset.type === 'stock' ? 'Action' : 'OPCVM'}
              </span>
            </div>
            <p className="text-sm text-neutral-600 mb-1 font-medium">{asset.name}</p>
            {asset.sector && (
              <p className="text-xs text-neutral-500 bg-neutral-100 px-2 py-1 rounded-lg inline-block">
                {asset.sector}
              </p>
            )}
          </div>
          
          <div className="flex items-center space-x-2">
            {onWatchlistToggle && (
              <button
                onClick={() => onWatchlistToggle(asset)}
                className={`p-2 rounded-xl border-2 transition-all duration-200 ${
                  isInWatchlist
                    ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 border-yellow-400 text-white shadow-lg shadow-yellow-400/25'
                    : 'bg-white border-neutral-200 text-neutral-400 hover:text-yellow-500 hover:border-yellow-400 hover:bg-yellow-50'
                }`}
              >
                <Star className={`w-4 h-4 ${isInWatchlist ? 'fill-current' : ''}`} />
              </button>
            )}
            
            {showBuyButton && onBuy && (
              <button
                onClick={() => onBuy(asset)}
                className="p-2 rounded-xl bg-gradient-to-r from-accent-400 to-accent-500 border-2 border-accent-400 text-white hover:shadow-lg hover:shadow-accent-400/25 transition-all duration-200 transform hover:scale-110"
              >
                <Plus className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-3xl font-bold text-neutral-900">
              {asset.price.toFixed(2)} 
              <span className="text-sm font-normal text-neutral-500 ml-1">MAD</span>
            </p>
          </div>
          
          <div className={`flex items-center space-x-2 px-3 py-2 rounded-xl ${
            isPositive 
              ? 'bg-accent-50 text-accent-700' 
              : isNegative 
              ? 'bg-red-50 text-red-700' 
              : 'bg-neutral-100 text-neutral-700'
          }`}>
            {isPositive && <TrendingUp className="w-4 h-4" />}
            {isNegative && <TrendingDown className="w-4 h-4" />}
            <div className="text-right">
              <p className="text-sm font-semibold">
                {isPositive ? '+' : ''}{asset.change.toFixed(2)}
              </p>
              <p className="text-xs font-medium">
                {isPositive ? '+' : ''}{asset.changePercent.toFixed(2)}%
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssetCard;