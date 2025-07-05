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
    <div className="group relative overflow-hidden glass-effect rounded-2xl shadow-lg border border-white/20 p-6 card-hover">
      <div className="relative z-10">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center space-x-3 min-w-0 flex-1">
            <div className={`p-3 rounded-xl ${gradient} shadow-md flex-shrink-0`}>
              {icon}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-neutral-600 mb-1">{title}</p>
              <p className="text-2xl font-bold text-neutral-900 break-words">
                {value}
                {suffix && <span className="text-sm font-normal text-neutral-500 ml-1">{suffix}</span>}
              </p>
            </div>
          </div>
          
          {change && changePercent !== undefined && (
            <div className={`flex items-center space-x-1 px-2 py-1.5 rounded-lg flex-shrink-0 ${
              isPositive 
                ? 'bg-success-50 text-success-700 border border-success-200' 
                : isNegative 
                ? 'bg-danger-50 text-danger-700 border border-danger-200' 
                : 'bg-neutral-100 text-neutral-700 border border-neutral-200'
            }`}>
              {isPositive && <TrendingUp className="w-3 h-3 flex-shrink-0" />}
              {isNegative && <TrendingDown className="w-3 h-3 flex-shrink-0" />}
              <div className="text-right">
                <p className="text-xs font-semibold leading-tight">{change}</p>
                <p className="text-xs font-medium leading-tight">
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