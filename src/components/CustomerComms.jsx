import React, { useState } from 'react'
import { Send, MessageSquare, Clock, CheckCircle, AlertTriangle, Phone, Mail } from 'lucide-react'

const CustomerComms = ({ jobs }) => {
  const [selectedTemplate, setSelectedTemplate] = useState('weather-delay')
  const [customMessage, setCustomMessage] = useState('')
  const [selectedJobs, setSelectedJobs] = useState([])

  const templates = {
    'weather-delay': {
      name: 'Weather Delay',
      subject: 'Service Postponed Due to Weather',
      message: 'Hi [Customer], due to incoming rain, we need to reschedule your lawn service originally planned for [Date]. We\'ll contact you with a new time slot. Thank you for understanding!'
    },
    'on-way': {
      name: 'On the Way',
      subject: 'Crew En Route to Your Property',
      message: 'Hi [Customer], our crew is on the way to your property and should arrive within [ETA] minutes. Thank you for choosing our service!'
    },
    'completed': {
      name: 'Service Complete',
      subject: 'Lawn Service Completed',
      message: 'Hi [Customer], we\'ve completed your lawn service today. Thank you for your business! Please let us know if you have any questions.'
    }
  }

  const weatherRiskJobs = jobs.filter(job => job.weatherAlertStatus === 'high')
  const todayJobs = jobs.filter(job => {
    const today = new Date().toDateString()
    return new Date(job.scheduledTime).toDateString() === today
  })

  const handleJobSelection = (jobId) => {
    setSelectedJobs(prev => 
      prev.includes(jobId) 
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    )
  }

  const handleSendMessages = () => {
    // Simulate sending messages
    alert(`Sending messages to ${selectedJobs.length} customers`)
    setSelectedJobs([])
  }

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-dark-text">Customer Communications</h1>
          <p className="text-dark-textSecondary mt-1">
            Send automated updates and notifications to customers
          </p>
        </div>
        <div className="flex space-x-2">
          <button className="btn-primary flex items-center space-x-2">
            <MessageSquare className="h-4 w-4" />
            <span>SMS</span>
          </button>
          <button className="bg-dark-border text-dark-text hover:bg-dark-border/80 px-4 py-2 rounded-md flex items-center space-x-2">
            <Mail className="h-4 w-4" />
            <span>Email</span>
          </button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card p-4">
          <div className="flex items-center space-x-2 mb-2">
            <AlertTriangle className="h-5 w-5 text-red-400" />
            <h3 className="font-semibold text-dark-text">Weather Alerts</h3>
          </div>
          <p className="text-2xl font-bold text-dark-text">{weatherRiskJobs.length}</p>
          <p className="text-sm text-dark-textSecondary">Jobs need weather notifications</p>
          <button className="btn-primary text-xs mt-2">
            Send Weather Alerts
          </button>
        </div>

        <div className="card p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Clock className="h-5 w-5 text-blue-400" />
            <h3 className="font-semibold text-dark-text">Today's Updates</h3>
          </div>
          <p className="text-2xl font-bold text-dark-text">{todayJobs.length}</p>
          <p className="text-sm text-dark-textSecondary">Customers scheduled today</p>
          <button className="bg-dark-border text-dark-text hover:bg-dark-border/80 px-3 py-1 rounded-md text-xs mt-2">
            Send Arrival Notifications
          </button>
        </div>

        <div className="card p-4">
          <div className="flex items-center space-x-2 mb-2">
            <CheckCircle className="h-5 w-5 text-green-400" />
            <h3 className="font-semibold text-dark-text">Completed Jobs</h3>
          </div>
          <p className="text-2xl font-bold text-dark-text">
            {jobs.filter(j => j.status === 'completed').length}
          </p>
          <p className="text-sm text-dark-textSecondary">Send completion confirmations</p>
          <button className="bg-dark-border text-dark-text hover:bg-dark-border/80 px-3 py-1 rounded-md text-xs mt-2">
            Send Confirmations
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Message Composer */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-dark-text mb-4">Compose Message</h2>
          
          {/* Template Selection */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-dark-text mb-2">
              Message Template
            </label>
            <select
              value={selectedTemplate}
              onChange={(e) => setSelectedTemplate(e.target.value)}
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {Object.entries(templates).map(([key, template]) => (
                <option key={key} value={key}>
                  {template.name}
                </option>
              ))}
            </select>
          </div>

          {/* Message Preview */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-dark-text mb-2">
              Message Preview
            </label>
            <div className="p-3 bg-dark-bg border border-dark-border rounded-lg">
              <div className="text-sm font-medium text-dark-text mb-1">
                Subject: {templates[selectedTemplate].subject}
              </div>
              <div className="text-sm text-dark-textSecondary">
                {templates[selectedTemplate].message}
              </div>
            </div>
          </div>

          {/* Custom Message */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-dark-text mb-2">
              Custom Message (Optional)
            </label>
            <textarea
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              placeholder="Add a custom message..."
              rows={3}
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text placeholder-dark-textSecondary focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            />
          </div>

          <button 
            onClick={handleSendMessages}
            disabled={selectedJobs.length === 0}
            className="btn-primary w-full disabled:opacity-50 flex items-center justify-center space-x-2"
          >
            <Send className="h-4 w-4" />
            <span>Send to {selectedJobs.length} Selected</span>
          </button>
        </div>

        {/* Customer Selection */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-dark-text mb-4">Select Customers</h2>
          
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {todayJobs.map((job) => (
              <div
                key={job.jobId}
                className={`
                  p-3 border rounded-lg cursor-pointer transition-colors
                  ${selectedJobs.includes(job.jobId)
                    ? 'border-primary bg-primary/10'
                    : 'border-dark-border hover:bg-dark-border/30'
                  }
                `}
                onClick={() => handleJobSelection(job.jobId)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="font-medium text-dark-text">
                      {job.customerName}
                    </div>
                    <div className="text-sm text-dark-textSecondary">
                      {job.address}
                    </div>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="text-xs text-dark-textSecondary">
                        {new Date(job.scheduledTime).toLocaleTimeString('en-US', {
                          hour: 'numeric',
                          minute: '2-digit'
                        })}
                      </span>
                      {job.weatherAlertStatus === 'high' && (
                        <AlertTriangle className="h-3 w-3 text-red-400" />
                      )}
                    </div>
                  </div>
                  <div className="flex space-x-1">
                    <Phone className="h-4 w-4 text-dark-textSecondary" />
                    <Mail className="h-4 w-4 text-dark-textSecondary" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 p-3 bg-dark-bg rounded-lg">
            <div className="text-sm text-dark-textSecondary">
              Selected: {selectedJobs.length} customers
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CustomerComms