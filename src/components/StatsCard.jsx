import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

const StatsCard = ({ title, value, icon: Icon, trend, color }) => {
  const isPositive = trend.startsWith('+')

  return (
    <div className="card p-4 lg:p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-lg bg-dark-border ${color}`}>
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm text-dark-textSecondary">{title}</p>
            <p className="text-2xl font-bold text-dark-text">{value}</p>
          </div>
        </div>
        <div className={`flex items-center space-x-1 text-sm ${
          isPositive ? 'text-green-400' : 'text-red-400'
        }`}>
          {isPositive ? (
            <TrendingUp className="h-4 w-4" />
          ) : (
            <TrendingDown className="h-4 w-4" />
          )}
          <span>{trend}</span>
        </div>
      </div>
    </div>
  )
}

export default StatsCard