import React from 'react'
import { Clock, MapPin, AlertTriangle, CheckCircle } from 'lucide-react'

const JobList = ({ jobs, compact = false }) => {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-400" />
      case 'in-progress':
        return <Clock className="h-4 w-4 text-blue-400" />
      default:
        return <Clock className="h-4 w-4 text-dark-textSecondary" />
    }
  }

  const getWeatherIcon = (alertStatus) => {
    if (alertStatus === 'high') {
      return <AlertTriangle className="h-3 w-3 text-red-400" />
    }
    return null
  }

  return (
    <div className="space-y-2">
      {jobs.map((job) => (
        <div
          key={job.jobId}
          className={`
            border border-dark-border rounded-lg p-3 hover:bg-dark-border/30 transition-colors
            ${compact ? 'text-sm' : ''}
          `}
        >
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-1">
                <span className="font-medium text-dark-text truncate">
                  {job.customerName}
                </span>
                {getWeatherIcon(job.weatherAlertStatus)}
              </div>
              <div className="flex items-center space-x-1 text-dark-textSecondary mb-1">
                <MapPin className="h-3 w-3" />
                <span className="text-xs truncate">{job.address}</span>
              </div>
              <div className="flex items-center space-x-2 text-xs text-dark-textSecondary">
                <Clock className="h-3 w-3" />
                <span>
                  {new Date(job.scheduledTime).toLocaleTimeString('en-US', {
                    hour: 'numeric',
                    minute: '2-digit'
                  })}
                </span>
                <span>•</span>
                <span>{job.estimatedDuration} min</span>
              </div>
            </div>
            <div className="flex items-center space-x-2 ml-2">
              {getStatusIcon(job.status)}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default JobList