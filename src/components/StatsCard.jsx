import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

const StatsCard = ({ title, value, icon: Icon, trend, color, description }) => {
  const isPositive = trend.startsWith('+')
  
  // Extract color class for background
  const colorMap = {
    'text-blue-400': 'bg-blue-500/10 border-blue-500/20',
    'text-yellow-400': 'bg-yellow-500/10 border-yellow-500/20',
    'text-green-400': 'bg-green-500/10 border-green-500/20',
    'text-purple-400': 'bg-purple-500/10 border-purple-500/20',
    'text-red-400': 'bg-red-500/10 border-red-500/20',
  }
  
  const bgClass = colorMap[color] || 'bg-gray-500/10 border-gray-500/20'

  return (
    <div className="card-hover group">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className={`p-3 rounded-xl ${bgClass} border group-hover:scale-110 transition-transform duration-200`}>
            <Icon className={`h-6 w-6 ${color}`} />
          </div>
          <div className={`flex items-center space-x-1 text-sm font-medium px-2 py-1 rounded-lg ${
            isPositive 
              ? 'text-green-400 bg-green-500/10' 
              : 'text-red-400 bg-red-500/10'
          }`}>
            {isPositive ? (
              <TrendingUp className="h-3 w-3" />
            ) : (
              <TrendingDown className="h-3 w-3" />
            )}
            <span>{trend}</span>
          </div>
        </div>
        
        <div className="space-y-1">
          <p className="text-sm font-medium text-dark-textSecondary">{title}</p>
          <p className="text-3xl font-bold text-dark-text tracking-tight">{value}</p>
          {description && (
            <p className="text-xs text-dark-textSecondary/80">{description}</p>
          )}
        </div>
        
        {/* Progress indicator */}
        <div className="mt-4 h-1 bg-dark-border rounded-full overflow-hidden">
          <div 
            className={`h-full ${color.replace('text-', 'bg-')} rounded-full transition-all duration-500 ease-out`}
            style={{ width: isPositive ? '75%' : '45%' }}
          />
        </div>
      </div>
    </div>
  )
}

export default StatsCard