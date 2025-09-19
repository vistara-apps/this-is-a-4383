import React, { useState } from 'react'
import { Search, Filter, Plus, Calendar, Clock, MapPin, AlertTriangle } from 'lucide-react'
import JobList from './JobList'

const JobsManager = ({ jobs, updateJobStatus }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterWeather, setFilterWeather] = useState('all')

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.address.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = filterStatus === 'all' || job.status === filterStatus
    
    const matchesWeather = filterWeather === 'all' || job.weatherAlertStatus === filterWeather

    return matchesSearch && matchesStatus && matchesWeather
  })

  const statusCounts = {
    all: jobs.length,
    scheduled: jobs.filter(j => j.status === 'scheduled').length,
    'in-progress': jobs.filter(j => j.status === 'in-progress').length,
    completed: jobs.filter(j => j.status === 'completed').length,
  }

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-dark-text">Jobs Manager</h1>
          <p className="text-dark-textSecondary mt-1">
            Manage and track all scheduled lawn care jobs
          </p>
        </div>
        <button className="btn-primary flex items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>Add Job</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.entries(statusCounts).map(([status, count]) => (
          <div key={status} className="card p-4">
            <div className="text-2xl font-bold text-dark-text">{count}</div>
            <div className="text-sm text-dark-textSecondary capitalize">
              {status.replace('-', ' ')}
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="card p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-dark-textSecondary" />
            <input
              type="text"
              placeholder="Search customers or addresses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text placeholder-dark-textSecondary focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Status Filter */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">All Statuses</option>
            <option value="scheduled">Scheduled</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>

          {/* Weather Filter */}
          <select
            value={filterWeather}
            onChange={(e) => setFilterWeather(e.target.value)}
            className="px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">All Weather Risks</option>
            <option value="low">Low Risk</option>
            <option value="medium">Medium Risk</option>
            <option value="high">High Risk</option>
          </select>
        </div>
      </div>

      {/* Jobs List */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-dark-text">
            Jobs ({filteredJobs.length})
          </h2>
          <div className="flex items-center space-x-2 text-sm text-dark-textSecondary">
            <Calendar className="h-4 w-4" />
            <span>Today's Date: {new Date().toLocaleDateString()}</span>
          </div>
        </div>

        {filteredJobs.length > 0 ? (
          <JobList jobs={filteredJobs} />
        ) : (
          <div className="text-center py-8">
            <AlertTriangle className="h-12 w-12 text-dark-textSecondary mx-auto mb-4" />
            <p className="text-dark-textSecondary">No jobs found matching your filters</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default JobsManager