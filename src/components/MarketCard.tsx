import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface MarketCardProps {
  title: string;
  value: string;
  change?: string;
  changePercent?: number;
  suffix?: string;
  icon: React.ReactNode;
  color: string;
}

const MarketCard: React.FC<MarketCardProps> = ({
  title,
  value,
  change,
  changePercent,
  suffix,
  icon,
  color
}) => {
  const isPositive = changePercent ? changePercent > 0 : false;
  const isNegative = changePercent ? changePercent < 0 : false;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-lg ${color}`}>
            {icon}
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-2xl font-bold text-gray-900">
              {value}
              {suffix && <span className="text-sm font-normal text-gray-500 ml-1">{suffix}</span>}
            </p>
          </div>
        </div>
        
        {change && changePercent !== undefined && (
          <div className={`flex items-center space-x-1 ${
            isPositive ? 'text-emerald-600' : isNegative ? 'text-red-600' : 'text-gray-600'
          }`}>
            {isPositive && <TrendingUp className="w-4 h-4" />}
            {isNegative && <TrendingDown className="w-4 h-4" />}
            <div className="text-right">
              <p className="text-sm font-medium">{change}</p>
              <p className="text-xs">
                {isPositive ? '+' : ''}{changePercent}%
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MarketCard;