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
}

const MarketCard: React.FC<MarketCardProps> = ({
  title,
  value,
  change,
  changePercent,
  suffix,
  icon,
  gradient
}) => {
  const isPositive = changePercent ? changePercent > 0 : false;
  const isNegative = changePercent ? changePercent < 0 : false;

  return (
    <div className="group relative overflow-hidden bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6 card-hover">
      <div className={`absolute inset-0 opacity-5 ${gradient}`}></div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className={`p-3 rounded-xl ${gradient} shadow-lg`}>
              {icon}
            </div>
            <div>
              <p className="text-sm font-medium text-neutral-600 mb-1">{title}</p>
              <p className="text-2xl font-bold text-neutral-900">
                {value}
                {suffix && <span className="text-sm font-normal text-neutral-500 ml-1">{suffix}</span>}
              </p>
            </div>
          </div>
          
          {change && changePercent !== undefined && (
            <div className={`flex items-center space-x-2 px-3 py-2 rounded-xl ${
              isPositive 
                ? 'bg-secondary-50 text-secondary-700' 
                : isNegative 
                ? 'bg-primary-50 text-primary-700' 
                : 'bg-neutral-100 text-neutral-700'
            }`}>
              {isPositive && <TrendingUp className="w-4 h-4" />}
              {isNegative && <TrendingDown className="w-4 h-4" />}
              <div className="text-right">
                <p className="text-sm font-semibold">{change}</p>
                <p className="text-xs font-medium">
                  {isPositive ? '+' : ''}{changePercent}%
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