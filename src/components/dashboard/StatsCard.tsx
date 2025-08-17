import React from 'react';
import { LucideIcon } from 'lucide-react';
import { Card } from '@/components/ui/Card';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  description?: string;
}

/**
 * Card de estatísticas responsivo para dashboards
 */
export const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  icon: Icon,
  trend,
  description,
}) => {
  return (
    <Card className="relative overflow-hidden">
      <div className="flex items-center">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-medium uppercase tracking-wide">
            {title}
          </p>
          
          <div className="mt-2 flex items-baseline">
            <p className="text-2xl font-semibold text-gray-dark">
              {value}
            </p>
            
            {trend && (
              <p className={`ml-2 text-sm font-medium ${
                trend.isPositive ? 'text-green-600' : 'text-red-600'
              }`}>
                {trend.isPositive ? '+' : ''}{trend.value}%
              </p>
            )}
          </div>
          
          {description && (
            <p className="mt-1 text-sm text-gray-light">
              {description}
            </p>
          )}
        </div>
        
        <div className="flex-shrink-0">
          <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center">
            <Icon className="w-6 h-6 text-primary" />
          </div>
        </div>
      </div>
    </Card>
  );
};