import React, { useState } from 'react'
import { Route, Zap, Clock, Fuel, MapPin, Play, BarChart3 } from 'lucide-react'

const RouteOptimizer = ({ routes, optimizeRoute }) => {
  const [selectedRoute, setSelectedRoute] = useState(routes[0]?.routeId || null)
  const [isOptimizing, setIsOptimizing] = useState(false)

  const handleOptimize = async () => {
    setIsOptimizing(true)
    try {
      await optimizeRoute(selectedRoute)
    } finally {
      setIsOptimizing(false)
    }
  }

  const selectedRouteData = routes.find(r => r.routeId === selectedRoute)

  const routeStats = selectedRouteData ? {
    totalJobs: selectedRouteData.jobCount || 8,
    estimatedTime: selectedRouteData.estimatedTravelTime || 45,
    fuelCost: selectedRouteData.fuelCost || 24,
    weatherScore: selectedRouteData.weatherImpactScore || 7.2
  } : null

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-dark-text">Route Optimizer</h1>
          <p className="text-dark-textSecondary mt-1">
            Optimize routes for maximum efficiency and weather awareness
          </p>
        </div>
        <button 
          onClick={handleOptimize}
          disabled={isOptimizing}
          className="btn-primary flex items-center space-x-2 disabled:opacity-50"
        >
          {isOptimizing ? (
            <>
              <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
              <span>Optimizing...</span>
            </>
          ) : (
            <>
              <Zap className="h-4 w-4" />
              <span>Optimize Route</span>
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Route Selection */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-dark-text mb-4">Select Route</h2>
          <div className="space-y-3">
            {routes.map((route) => (
              <button
                key={route.routeId}
                onClick={() => setSelectedRoute(route.routeId)}
                className={`
                  w-full p-3 rounded-lg border text-left transition-colors
                  ${selectedRoute === route.routeId
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-dark-border bg-dark-bg hover:bg-dark-border/30 text-dark-text'
                  }
                `}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Route {route.routeId}</div>
                    <div className="text-sm text-dark-textSecondary">
                      {new Date(route.creationTime).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="text-sm">
                    <div className="font-medium">{route.jobCount || 8} jobs</div>
                    <div className="text-dark-textSecondary">{route.estimatedTravelTime || 45}min</div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Route Stats */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-dark-text mb-4">Route Statistics</h2>
          {routeStats ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-blue-400" />
                  <span className="text-dark-textSecondary">Total Jobs</span>
                </div>
                <span className="font-semibold text-dark-text">{routeStats.totalJobs}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-green-400" />
                  <span className="text-dark-textSecondary">Travel Time</span>
                </div>
                <span className="font-semibold text-dark-text">{routeStats.estimatedTime} min</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Fuel className="h-4 w-4 text-yellow-400" />
                  <span className="text-dark-textSecondary">Fuel Cost</span>
                </div>
                <span className="font-semibold text-dark-text">${routeStats.fuelCost}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <BarChart3 className="h-4 w-4 text-purple-400" />
                  <span className="text-dark-textSecondary">Weather Score</span>
                </div>
                <span className="font-semibold text-dark-text">{routeStats.weatherScore}/10</span>
              </div>
            </div>
          ) : (
            <p className="text-dark-textSecondary">Select a route to view statistics</p>
          )}
        </div>

        {/* Optimization Recommendations */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-dark-text mb-4">Recommendations</h2>
          <div className="space-y-3">
            <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
              <div className="flex items-center space-x-2 mb-1">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-sm font-medium text-green-400">Efficiency Gain</span>
              </div>
              <p className="text-xs text-dark-textSecondary">
                Reorder jobs 3-5 to save 12 minutes travel time
              </p>
            </div>
            <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
              <div className="flex items-center space-x-2 mb-1">
                <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                <span className="text-sm font-medium text-yellow-400">Weather Alert</span>
              </div>
              <p className="text-xs text-dark-textSecondary">
                Rain expected 2-4 PM, prioritize morning jobs
              </p>
            </div>
            <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
              <div className="flex items-center space-x-2 mb-1">
                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                <span className="text-sm font-medium text-blue-400">Fuel Savings</span>
              </div>
              <p className="text-xs text-dark-textSecondary">
                Current route saves $8 compared to original
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Route Visualization */}
      <div className="card p-6">
        <h2 className="text-lg font-semibold text-dark-text mb-4">Route Sequence</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((step) => (
            <div key={step} className="flex items-center space-x-3 p-3 bg-dark-bg rounded-lg border border-dark-border">
              <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold">
                {step}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-dark-text truncate">
                  Customer {step}
                </div>
                <div className="text-xs text-dark-textSecondary">
                  {step * 5 + 15} min • {Math.round(step * 2.3)} mi
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default RouteOptimizer