import React from 'react'
import { MapPin, Cloud, CloudRain, Sun, AlertTriangle } from 'lucide-react'

const WeatherMap = ({ jobs, weatherData }) => {
  // Mock map visualization with weather zones and job locations
  const weatherZones = [
    { id: 1, type: 'sunny', intensity: 0.3, x: 15, y: 20, width: 40, height: 35 },
    { id: 2, type: 'cloudy', intensity: 0.5, x: 45, y: 15, width: 35, height: 40 },
    { id: 3, type: 'rainy', intensity: 0.8, x: 70, y: 30, width: 25, height: 30 },
  ]

  const getWeatherColor = (type, intensity) => {
    const colors = {
      sunny: `rgba(34, 197, 94, ${intensity})`, // green
      cloudy: `rgba(251, 191, 36, ${intensity})`, // yellow
      rainy: `rgba(239, 68, 68, ${intensity})`, // red
    }
    return colors[type] || colors.sunny
  }

  const getJobMarkerColor = (job) => {
    switch (job.weatherAlertStatus) {
      case 'high': return 'bg-red-500'
      case 'medium': return 'bg-yellow-400'
      case 'low': return 'bg-green-500'
      default: return 'bg-blue-500'
    }
  }

  return (
    <div className="relative w-full h-96 bg-dark-border rounded-lg overflow-hidden">
      {/* Base map background */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark-border to-dark-bg">
        {/* Grid lines to simulate map */}
        <svg className="w-full h-full opacity-20">
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Weather zones */}
      {weatherZones.map((zone) => (
        <div
          key={zone.id}
          className="absolute rounded-lg transition-opacity duration-500"
          style={{
            left: `${zone.x}%`,
            top: `${zone.y}%`,
            width: `${zone.width}%`,
            height: `${zone.height}%`,
            backgroundColor: getWeatherColor(zone.type, zone.intensity),
            border: `2px solid ${getWeatherColor(zone.type, 0.8)}`,
          }}
        >
          {/* Weather icon overlay */}
          <div className="absolute top-2 left-2">
            {zone.type === 'sunny' && <Sun className="h-4 w-4 text-yellow-400" />}
            {zone.type === 'cloudy' && <Cloud className="h-4 w-4 text-gray-400" />}
            {zone.type === 'rainy' && <CloudRain className="h-4 w-4 text-blue-400" />}
          </div>
        </div>
      ))}

      {/* Job markers */}
      {jobs.slice(0, 8).map((job, index) => (
        <div
          key={job.jobId}
          className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
          style={{
            left: `${20 + (index % 4) * 20 + Math.random() * 10}%`,
            top: `${25 + Math.floor(index / 4) * 25 + Math.random() * 15}%`,
          }}
        >
          {/* Job marker */}
          <div className={`
            w-3 h-3 rounded-full ${getJobMarkerColor(job)} 
            border-2 border-white shadow-lg
            group-hover:scale-125 transition-transform duration-200
          `} />
          
          {/* Tooltip */}
          <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <div className="bg-dark-surface border border-dark-border rounded-lg p-2 text-xs whitespace-nowrap shadow-lg">
              <div className="font-semibold text-dark-text">{job.customerName}</div>
              <div className="text-dark-textSecondary">{job.address}</div>
              <div className="flex items-center space-x-1 mt-1">
                {job.weatherAlertStatus === 'high' && (
                  <AlertTriangle className="h-3 w-3 text-red-400" />
                )}
                <span className={`
                  text-xs font-medium
                  ${job.weatherAlertStatus === 'high' ? 'text-red-400' : 
                    job.weatherAlertStatus === 'medium' ? 'text-yellow-400' : 'text-green-400'}
                `}>
                  {job.weatherAlertStatus === 'high' ? 'High Risk' : 
                   job.weatherAlertStatus === 'medium' ? 'Medium Risk' : 'Low Risk'}
                </span>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Map legend */}
      <div className="absolute bottom-4 left-4 bg-dark-surface border border-dark-border rounded-lg p-3">
        <h4 className="text-xs font-semibold text-dark-text mb-2">Weather Conditions</h4>
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-xs">
            <div className="w-3 h-3 bg-green-500/40 border border-green-500 rounded"></div>
            <span className="text-dark-textSecondary">Clear</span>
          </div>
          <div className="flex items-center space-x-2 text-xs">
            <div className="w-3 h-3 bg-yellow-400/40 border border-yellow-400 rounded"></div>
            <span className="text-dark-textSecondary">Cloudy</span>
          </div>
          <div className="flex items-center space-x-2 text-xs">
            <div className="w-3 h-3 bg-red-500/40 border border-red-500 rounded"></div>
            <span className="text-dark-textSecondary">Rain Risk</span>
          </div>
        </div>
      </div>

      {/* Map controls */}
      <div className="absolute top-4 right-4 space-y-2">
        <button className="bg-dark-surface/90 backdrop-blur-sm border border-dark-border rounded-lg p-2 hover:bg-dark-border transition-all hover:scale-105" aria-label="Zoom in">
          <span className="text-dark-textSecondary text-lg font-bold">+</span>
        </button>
        <button className="bg-dark-surface/90 backdrop-blur-sm border border-dark-border rounded-lg p-2 hover:bg-dark-border transition-all hover:scale-105" aria-label="Zoom out">
          <span className="text-dark-textSecondary text-lg font-bold">−</span>
        </button>
        <button className="bg-dark-surface/90 backdrop-blur-sm border border-dark-border rounded-lg p-2 hover:bg-dark-border transition-all hover:scale-105" aria-label="Refresh weather data">
          <div className="w-4 h-4 border-2 border-dark-textSecondary border-t-primary rounded-full animate-spin"></div>
        </button>
      </div>
    </div>
  )
}

export default WeatherMap