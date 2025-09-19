import React from 'react'
import { Clock, MapPin, AlertTriangle, CheckCircle, Play, MoreHorizontal } from 'lucide-react'

const JobList = ({ jobs, compact = false, onJobClick }) => {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-400" />
      case 'in-progress':
        return <Play className="h-4 w-4 text-blue-400" />
      default:
        return <Clock className="h-4 w-4 text-dark-textSecondary" />
    }
  }

  const getStatusBadge = (status) => {
    const statusConfig = {
      'completed': { bg: 'bg-green-500/10', text: 'text-green-400', border: 'border-green-500/20', label: 'Done' },
      'in-progress': { bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/20', label: 'Active' },
      'scheduled': { bg: 'bg-gray-500/10', text: 'text-gray-400', border: 'border-gray-500/20', label: 'Pending' }
    }
    
    const config = statusConfig[status] || statusConfig['scheduled']
    
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full border ${config.bg} ${config.text} ${config.border}`}>
        {config.label}
      </span>
    )
  }

  const getWeatherIcon = (alertStatus) => {
    if (alertStatus === 'high') {
      return (
        <div className="flex items-center space-x-1 px-2 py-1 bg-red-500/10 border border-red-500/20 rounded-full">
          <AlertTriangle className="h-3 w-3 text-red-400" />
          <span className="text-xs font-medium text-red-400">High Risk</span>
        </div>
      )
    } else if (alertStatus === 'medium') {
      return (
        <div className="flex items-center space-x-1 px-2 py-1 bg-yellow-500/10 border border-yellow-500/20 rounded-full">
          <AlertTriangle className="h-3 w-3 text-yellow-400" />
          <span className="text-xs font-medium text-yellow-400">Medium</span>
        </div>
      )
    }
    return null
  }

  return (
    <div className="space-y-3">
      {jobs.map((job, index) => (
        <div
          key={job.jobId}
          className={`
            group card-interactive animate-fade-in
            ${compact ? 'p-3' : 'p-4'}
          `}
          style={{ animationDelay: `${index * 50}ms` }}
          onClick={() => onJobClick?.(job)}
        >
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0 space-y-2">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0">
                    {getStatusIcon(job.status)}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-semibold text-dark-text truncate group-hover:text-primary transition-colors">
                      {job.customerName}
                    </h4>
                    {!compact && getWeatherIcon(job.weatherAlertStatus)}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {getStatusBadge(job.status)}
                  <button className="opacity-0 group-hover:opacity-100 p-1 hover:bg-dark-border/50 rounded transition-all">
                    <MoreHorizontal className="h-4 w-4 text-dark-textSecondary" />
                  </button>
                </div>
              </div>
              
              {/* Details */}
              <div className="space-y-1">
                <div className="flex items-center space-x-2 text-dark-textSecondary">
                  <MapPin className="h-3 w-3 flex-shrink-0" />
                  <span className={`truncate ${compact ? 'text-xs' : 'text-sm'}`}>
                    {job.address}
                  </span>
                </div>
                
                <div className="flex items-center space-x-4 text-dark-textSecondary">
                  <div className="flex items-center space-x-1">
                    <Clock className="h-3 w-3" />
                    <span className={compact ? 'text-xs' : 'text-sm'}>
                      {new Date(job.scheduledTime).toLocaleTimeString('en-US', {
                        hour: 'numeric',
                        minute: '2-digit'
                      })}
                    </span>
                  </div>
                  <span className="text-xs">•</span>
                  <span className={`${compact ? 'text-xs' : 'text-sm'} font-medium`}>
                    {job.estimatedDuration} min
                  </span>
                  {compact && getWeatherIcon(job.weatherAlertStatus)}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
      
      {jobs.length === 0 && (
        <div className="text-center py-8 text-dark-textSecondary">
          <Clock className="h-8 w-8 mx-auto mb-2 opacity-50" />
          <p>No jobs scheduled</p>
        </div>
      )}
    </div>
  )
}

export default JobList