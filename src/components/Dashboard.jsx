import React from 'react'
import { 
  Cloud, 
  CloudRain, 
  Sun, 
  Wind,
  AlertTriangle,
  TrendingUp,
  Clock,
  MapPin,
  Zap,
  MessageSquare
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
      color: 'text-blue-400',
      description: 'vs yesterday'
    },
    {
      title: 'Weather Alerts',
      value: weatherRiskJobs.length,
      icon: AlertTriangle,
      trend: '-8%',
      color: 'text-yellow-400',
      description: 'risk level decreased'
    },
    {
      title: 'Completed',
      value: completedJobs.length,
      icon: TrendingUp,
      trend: '+15%',
      color: 'text-green-400',
      description: 'efficiency improved'
    },
    {
      title: 'Est. Savings',
      value: '$284',
      icon: Clock,
      trend: '+22%',
      color: 'text-purple-400',
      description: 'fuel & time saved'
    }
  ]

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center space-x-3">
            <h1 className="text-3xl lg:text-4xl font-bold text-dark-text">
              Route Dashboard
            </h1>
            <div className="flex items-center space-x-2 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-green-400">Live</span>
            </div>
          </div>
          <p className="text-dark-textSecondary text-lg">
            Weather-aware route optimization for today
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          {/* Weather Status */}
          <div className="flex items-center space-x-3 px-4 py-3 bg-dark-surface border border-dark-border rounded-xl">
            <Sun className="h-5 w-5 text-yellow-400" />
            <div>
              <div className="text-sm font-semibold text-dark-text">72°F</div>
              <div className="text-xs text-dark-textSecondary">Partly Cloudy</div>
            </div>
          </div>
          
          {/* Quick Actions */}
          <div className="flex space-x-2">
            <button className="btn-primary btn-sm">
              <Wind className="h-4 w-4 mr-2" />
              Optimize Routes
            </button>
            <button className="btn-secondary btn-sm">
              View Forecast
            </button>
          </div>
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
            <div className="card border-yellow-400/30 bg-gradient-to-br from-yellow-400/5 to-orange-400/5 animate-slide-up">
              <div className="p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-yellow-400/20 border border-yellow-400/30 rounded-lg">
                      <AlertTriangle className="h-5 w-5 text-yellow-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-yellow-400">Weather Alert</h3>
                      <p className="text-xs text-dark-textSecondary">High priority</p>
                    </div>
                  </div>
                  <span className="px-2 py-1 text-xs font-semibold bg-yellow-400/20 text-yellow-400 rounded-full">
                    {weatherRiskJobs.length}
                  </span>
                </div>
                
                <p className="text-sm text-dark-text mb-4 font-medium">
                  {weatherRiskJobs.length} jobs at risk due to incoming rain
                </p>
                
                <div className="space-y-2">
                  <button className="btn-primary btn-sm w-full">
                    <AlertTriangle className="h-3 w-3 mr-2" />
                    Reschedule Affected Jobs
                  </button>
                  <button className="btn-secondary btn-sm w-full text-xs">
                    Send Customer Notifications
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Today's Jobs */}
          <div className="card p-4">
            <h3 className="font-semibold text-dark-text mb-4">Today's Schedule</h3>
            <JobList jobs={todayJobs.slice(0, 6)} compact={true} />
          </div>

          {/* Quick Actions */}
          <div className="card-hover">
            <div className="p-5">
              <h3 className="font-semibold text-dark-text mb-4 flex items-center">
                <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                Quick Actions
              </h3>
              <div className="space-y-3">
                <button className="group w-full btn-primary btn-sm justify-start">
                  <div className="flex items-center">
                    <Zap className="h-4 w-4 mr-3 group-hover:scale-110 transition-transform" />
                    <span>Optimize Today's Routes</span>
                  </div>
                </button>
                <button className="group w-full btn-secondary btn-sm justify-start">
                  <div className="flex items-center">
                    <MessageSquare className="h-4 w-4 mr-3 group-hover:scale-110 transition-transform" />
                    <span>Send Customer Updates</span>
                  </div>
                </button>
                <button className="group w-full btn-secondary btn-sm justify-start">
                  <div className="flex items-center">
                    <Cloud className="h-4 w-4 mr-3 group-hover:scale-110 transition-transform" />
                    <span>View Tomorrow's Forecast</span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard