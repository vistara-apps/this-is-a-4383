import { useState, useEffect } from 'react'

// Mock data generation
const generateMockJobs = () => {
  const customers = [
    'Smith Residence', 'Johnson Lawn', 'Williams Property', 'Brown Estate',
    'Davis Gardens', 'Miller Yard', 'Wilson Landscape', 'Moore Property',
    'Taylor Residence', 'Anderson Lawn', 'Thomas Gardens', 'Jackson Estate',
    'White Property', 'Harris Residence', 'Martin Lawn', 'Thompson Gardens'
  ]

  const addresses = [
    '123 Oak Street', '456 Maple Ave', '789 Pine Road', '321 Elm Drive',
    '654 Cedar Lane', '987 Birch Street', '147 Spruce Ave', '258 Willow Road',
    '369 Ash Drive', '741 Poplar Lane', '852 Cherry Street', '963 Walnut Ave'
  ]

  const weatherStatuses = ['low', 'medium', 'high']
  const jobStatuses = ['scheduled', 'in-progress', 'completed']

  return Array.from({ length: 16 }, (_, index) => ({
    jobId: `job-${index + 1}`,
    customerName: customers[index] || `Customer ${index + 1}`,
    address: addresses[index % addresses.length],
    scheduledTime: new Date(Date.now() + (index - 8) * 3600000).toISOString(),
    estimatedDuration: 30 + (index % 4) * 15,
    status: jobStatuses[index % 3],
    weatherAlertStatus: weatherStatuses[index % 3],
  }))
}

const generateMockRoutes = () => {
  return Array.from({ length: 3 }, (_, index) => ({
    routeId: `route-${index + 1}`,
    creationTime: new Date(Date.now() - index * 86400000).toISOString(),
    optimizedSequence: Array.from({ length: 8 }, (_, i) => `job-${i + 1}`),
    estimatedTravelTime: 45 + index * 10,
    weatherImpactScore: 7.2 - index * 0.5,
    jobCount: 8,
    fuelCost: 24 + index * 4,
  }))
}

const generateMockWeatherData = () => {
  return {
    current: {
      temperature: 72,
      condition: 'partly-cloudy',
      humidity: 65,
      windSpeed: 8,
    },
    forecast: Array.from({ length: 7 }, (_, index) => ({
      date: new Date(Date.now() + index * 86400000).toISOString(),
      temperature: 70 + Math.random() * 10,
      condition: ['sunny', 'cloudy', 'rainy'][Math.floor(Math.random() * 3)],
      precipitation: Math.random() * 100,
    }))
  }
}

export const useAppData = () => {
  const [jobs, setJobs] = useState([])
  const [routes, setRoutes] = useState([])
  const [weatherData, setWeatherData] = useState(null)

  useEffect(() => {
    // Initialize mock data
    setJobs(generateMockJobs())
    setRoutes(generateMockRoutes())
    setWeatherData(generateMockWeatherData())
  }, [])

  const updateJobStatus = (jobId, newStatus) => {
    setJobs(prevJobs =>
      prevJobs.map(job =>
        job.jobId === jobId ? { ...job, status: newStatus } : job
      )
    )
  }

  const optimizeRoute = async (routeId) => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setRoutes(prevRoutes =>
      prevRoutes.map(route =>
        route.routeId === routeId
          ? {
              ...route,
              estimatedTravelTime: Math.max(20, route.estimatedTravelTime - 5),
              weatherImpactScore: Math.min(10, route.weatherImpactScore + 0.5),
              fuelCost: Math.max(15, route.fuelCost - 2),
            }
          : route
      )
    )
  }

  return {
    jobs,
    routes,
    weatherData,
    updateJobStatus,
    optimizeRoute,
  }
}