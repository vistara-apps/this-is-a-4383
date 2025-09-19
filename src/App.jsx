import React, { useState } from 'react'
import AppShell from './components/AppShell'
import Dashboard from './components/Dashboard'
import JobsManager from './components/JobsManager'
import RouteOptimizer from './components/RouteOptimizer'
import CustomerComms from './components/CustomerComms'
import { useAppData } from './hooks/useAppData'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const { jobs, routes, weatherData, updateJobStatus, optimizeRoute } = useAppData()

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard jobs={jobs} routes={routes} weatherData={weatherData} />
      case 'jobs':
        return <JobsManager jobs={jobs} updateJobStatus={updateJobStatus} />
      case 'routes':
        return <RouteOptimizer routes={routes} optimizeRoute={optimizeRoute} />
      case 'communications':
        return <CustomerComms jobs={jobs} />
      default:
        return <Dashboard jobs={jobs} routes={routes} weatherData={weatherData} />
    }
  }

  return (
    <AppShell activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderActiveComponent()}
    </AppShell>
  )
}

export default App