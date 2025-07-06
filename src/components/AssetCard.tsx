import React from 'react';
import { Star, Plus, TrendingUp, TrendingDown, MessageCircle } from 'lucide-react';
import { Asset } from '../types';

interface AssetCardProps {
  asset: Asset;
  isInWatchlist?: boolean;
  onWatchlistToggle?: (asset: Asset) => void;
  onBuy?: (asset: Asset) => void;
  onDiscuss?: (asset: Asset) => void;  // New prop
  showBuyButton?: boolean;
  showDiscussButton?: boolean;  // New prop
}

const AssetCard: React.FC<AssetCardProps> = ({
  asset,
  isInWatchlist,
  onWatchlistToggle,
  onBuy,
  onDiscuss,
  showBuyButton = false,
  showDiscussButton = false
}) => {
  const isPositive = asset.changePercent > 0;
  const isNegative = asset.changePercent < 0;

  return (
    <div className="group relative overflow-hidden glass-effect rounded-2xl shadow-lg border border-white/30 p-6 card-hover">
      <div className="relative z-10">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 mb-2">
              <h3 className="font-bold text-neutral-900 text-lg truncate">{asset.symbol}</h3>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold border flex-shrink-0 shadow-sm ${
                asset.type === 'stock' 
                  ? 'bg-primary-50 text-primary-700 border-primary-200' 
                  : 'bg-secondary-50 text-secondary-700 border-secondary-200'
              }`}>
                {asset.type === 'stock' ? 'Action' : 'OPCVM'}
              </span>
            </div>
            <p className="text-sm text-neutral-700 mb-1 font-medium truncate">{asset.name}</p>
            {asset.sector && (
              <p className="text-xs text-neutral-600 bg-neutral-100 border border-neutral-200 px-2 py-1 rounded-lg inline-block shadow-sm">
                {asset.sector}
              </p>
            )}
          </div>
          
          <div className="flex items-center space-x-2 flex-shrink-0">
            {onWatchlistToggle && (
              <button
                onClick={() => onWatchlistToggle(asset)}
                className={`p-2 rounded-xl border-2 transition-all duration-200 shadow-sm hover:shadow-md ${
                  isInWatchlist
                    ? 'bg-accent-500 border-accent-500 text-white hover:bg-accent-600'
                    : 'bg-white border-neutral-200 text-neutral-400 hover:text-accent-500 hover:border-accent-400 hover:bg-accent-50'
                }`}
              >
                <Star className={`w-4 h-4 ${isInWatchlist ? 'fill-current' : ''}`} />
              </button>
            )}
            
            {showBuyButton && onBuy && (
              <button
                onClick={() => onBuy(asset)}
                className="p-2 rounded-xl bg-success-50 border-2 border-success-200 text-success-600 hover:bg-success-100 hover:border-success-300 transition-all duration-200 shadow-sm hover:shadow-md"
              >
                <Plus className="w-4 h-4" />
              </button>
            )}
            
            {/* New Discuss button */}
            {showDiscussButton && onDiscuss && (
              <button
                onClick={() => onDiscuss(asset)}
                className="p-2 rounded-xl bg-primary-50 border-2 border-primary-200 text-primary-600 hover:bg-primary-100 hover:border-primary-300 transition-all duration-200 shadow-sm hover:shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0 flex-1">
            <p className="text-3xl font-bold text-neutral-900 truncate">
              {asset.price.toFixed(2)} 
              <span className="text-sm font-normal text-neutral-500 ml-1">MAD</span>
            </p>
          </div>
          
          <div className={`flex items-center space-x-2 px-3 py-2 rounded-lg flex-shrink-0 border shadow-sm ${
            isPositive 
              ? 'bg-success-50 text-success-600 border-success-200' 
              : isNegative 
              ? 'bg-danger-50 text-danger-600 border-danger-200' 
              : 'bg-neutral-100 text-neutral-700 border-neutral-200'
          }`}>
            {isPositive && <TrendingUp className="w-4 h-4 flex-shrink-0" />}
            {isNegative && <TrendingDown className="w-4 h-4 flex-shrink-0" />}
            <div className="text-right">
              <p className={`text-sm font-bold leading-tight ${isNegative ? 'negative-change' : isPositive ? 'positive-change' : ''}`}>
                {isPositive ? '+' : ''}{asset.change.toFixed(2)}
              </p>
              <p className={`text-xs font-semibold leading-tight ${isNegative ? 'negative-change' : isPositive ? 'positive-change' : ''}`}>
                {isPositive ? '+' : ''}{asset.changePercent.toFixed(1)}%
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssetCard;