import React from 'react'
import { 
  Cloud, 
  CloudRain, 
  Sun, 
  Wind,
  AlertTriangle,
  TrendingUp,
  Clock,
  MapPin
} from 'lucide-react'
import WeatherMap from './WeatherMap'
import StatsCard from './StatsCard'
import JobList from './JobList'

const Dashboard = ({ jobs, routes, weatherData }) => {
  const todayJobs = jobs.filter(job => {
    const today = new Date().toDateString()
    return new Date(job.scheduledTime).toDateString() === today
  })

  const weatherRiskJobs = todayJobs.filter(job => job.weatherAlertStatus === 'high')
  const completedJobs = todayJobs.filter(job => job.status === 'completed')

  const stats = [
    {
      title: 'Jobs Today',
      value: todayJobs.length,
      icon: MapPin,
      trend: '+12%',
      color: 'text-blue-400'
    },
    {
      title: 'Weather Alerts',
      value: weatherRiskJobs.length,
      icon: AlertTriangle,
      trend: '-8%',
      color: 'text-yellow-400'
    },
    {
      title: 'Completed',
      value: completedJobs.length,
      icon: TrendingUp,
      trend: '+15%',
      color: 'text-green-400'
    },
    {
      title: 'Est. Savings',
      value: '$284',
      icon: Clock,
      trend: '+22%',
      color: 'text-purple-400'
    }
  ]

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-dark-text">
            Route Dashboard
          </h1>
          <p className="text-dark-textSecondary mt-1">
            Weather-aware route optimization for today
          </p>
        </div>
        <div className="flex items-center space-x-2 text-sm">
          <Sun className="h-4 w-4 text-yellow-400" />
          <span className="text-dark-textSecondary">72°F, Partly Cloudy</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map Section */}
        <div className="lg:col-span-2">
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-dark-text">
                Service Area & Weather
              </h2>
              <div className="flex space-x-2">
                <button className="px-3 py-1 text-xs bg-dark-border rounded-md text-dark-textSecondary hover:bg-dark-border/80">
                  Satellite
                </button>
                <button className="px-3 py-1 text-xs bg-primary rounded-md text-white">
                  Weather
                </button>
              </div>
            </div>
            <WeatherMap jobs={todayJobs} weatherData={weatherData} />
          </div>
        </div>

        {/* Jobs Sidebar */}
        <div className="space-y-6">
          {/* Weather Alert */}
          {weatherRiskJobs.length > 0 && (
            <div className="card p-4 border-yellow-400/20 bg-yellow-400/5">
              <div className="flex items-center space-x-2 mb-3">
                <AlertTriangle className="h-5 w-5 text-yellow-400" />
                <h3 className="font-semibold text-yellow-400">Weather Alert</h3>
              </div>
              <p className="text-sm text-dark-textSecondary mb-3">
                {weatherRiskJobs.length} jobs at risk due to incoming rain
              </p>
              <button className="btn-primary text-xs">
                Reschedule Affected Jobs
              </button>
            </div>
          )}

          {/* Today's Jobs */}
          <div className="card p-4">
            <h3 className="font-semibold text-dark-text mb-4">Today's Schedule</h3>
            <JobList jobs={todayJobs.slice(0, 6)} compact={true} />
          </div>

          {/* Quick Actions */}
          <div className="card p-4">
            <h3 className="font-semibold text-dark-text mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full btn-primary text-sm">
                Optimize Today's Routes
              </button>
              <button className="w-full bg-dark-border text-dark-text hover:bg-dark-border/80 px-4 py-2 rounded-md text-sm font-medium">
                Send Customer Updates
              </button>
              <button className="w-full bg-dark-border text-dark-text hover:bg-dark-border/80 px-4 py-2 rounded-md text-sm font-medium">
                View Tomorrow's Forecast
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard