import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface MarketCardProps {
  title: string;
  value: string;
  change?: string;
  changePercent?: number;
  suffix?: string;
  icon: React.ReactNode;
  gradient: string;
  customBgColor?: string;
}

const MarketCard: React.FC<MarketCardProps> = ({
  title,
  value,
  change,
  changePercent,
  suffix,
  icon,
  gradient,
  customBgColor
}) => {
  const isPositive = changePercent ? changePercent > 0 : false;
  const isNegative = changePercent ? changePercent < 0 : false;

  return (
    <div className="group relative overflow-hidden glass-effect rounded-2xl shadow-lg border border-white/30 p-6 card-hover">
      <div className="relative z-10">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center space-x-3 min-w-0 flex-1">
            <div
              className={`p-3 rounded-xl shadow-lg flex-shrink-0 ${!customBgColor ? gradient : ''}`}
              style={customBgColor ? { backgroundColor: customBgColor } : undefined}
            >
              {icon}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-neutral-600 mb-1">{title}</p>
              <p className="text-2xl font-bold text-neutral-900 break-words">
                {value}
                {suffix && <span className="text-sm font-normal text-neutral-500 ml-1">{suffix}</span>}
              </p>
            </div>
          </div>
          
          {change && changePercent !== undefined && (
            <div className={`flex items-center space-x-1 px-3 py-2 rounded-lg flex-shrink-0 border shadow-sm ${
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
                  {change}
                </p>
                <p className={`text-xs font-semibold leading-tight ${isNegative ? 'negative-change' : isPositive ? 'positive-change' : ''}`}>
                  {isPositive ? '+' : ''}{changePercent.toFixed(1)}%
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MarketCard;