import React from 'react'
import { 
  LayoutDashboard, 
  MapPin, 
  Navigation, 
  MessageSquare, 
  Settings,
  Cloud,
  Menu,
  X,
  Bell,
  Search
} from 'lucide-react'

const AppShell = ({ children, activeTab, setActiveTab }) => {
  const [sidebarOpen, setSidebarOpen] = React.useState(false)

  const navigation = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard, badge: null },
    { id: 'jobs', name: 'Jobs', icon: MapPin, badge: '16' },
    { id: 'routes', name: 'Routes', icon: Navigation, badge: null },
    { id: 'communications', name: 'Communications', icon: MessageSquare, badge: '3' },
  ]

  const handleNavigation = (tabId) => {
    setActiveTab(tabId)
    setSidebarOpen(false)
  }

  return (
    <div className="flex h-screen bg-dark-bg">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden animate-fade-in"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-dark-surface/95 backdrop-blur-xl border-r border-dark-border/50
        transform transition-all duration-300 ease-out lg:translate-x-0 lg:static lg:inset-0 lg:bg-dark-surface
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center justify-between px-6 border-b border-dark-border/50">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Cloud className="h-8 w-8 text-primary" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              </div>
              <div>
                <span className="text-xl font-bold text-dark-text">RouteGuru</span>
                <div className="text-xs text-dark-textSecondary font-medium">Pro Plan</div>
              </div>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-2 rounded-lg hover:bg-dark-border/50 transition-colors"
              aria-label="Close sidebar"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2" role="navigation" aria-label="Main navigation">
            {navigation.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigation(item.id)}
                className={`
                  group w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium
                  transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/50
                  ${activeTab === item.id
                    ? 'bg-primary text-white shadow-lg shadow-primary/25'
                    : 'text-dark-textSecondary hover:bg-dark-border/50 hover:text-dark-text'
                  }
                `}
                aria-current={activeTab === item.id ? 'page' : undefined}
              >
                <div className="flex items-center space-x-3">
                  <item.icon className={`h-5 w-5 transition-transform duration-200 ${
                    activeTab === item.id ? '' : 'group-hover:scale-110'
                  }`} />
                  <span>{item.name}</span>
                </div>
                {item.badge && (
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                    activeTab === item.id 
                      ? 'bg-white/20 text-white' 
                      : 'bg-primary text-white'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>

          {/* User section */}
          <div className="p-4 border-t border-dark-border/50">
            <div className="flex items-center space-x-3 p-3 rounded-xl hover:bg-dark-border/30 transition-colors cursor-pointer">
              <div className="relative">
                <div className="h-10 w-10 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center">
                  <span className="text-sm font-semibold text-white">JD</span>
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 border-2 border-dark-surface rounded-full"></div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-dark-text">John Doe</p>
                <p className="text-xs text-dark-textSecondary">Green Lawns Co.</p>
              </div>
              <Settings className="h-4 w-4 text-dark-textSecondary hover:text-dark-text transition-colors" />
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="h-16 bg-dark-surface/95 backdrop-blur-xl border-b border-dark-border/50 flex items-center justify-between px-4 lg:px-6">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-dark-border/50 transition-colors"
              aria-label="Open sidebar"
            >
              <Menu className="h-5 w-5" />
            </button>
            
            {/* Search */}
            <div className="hidden md:flex relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-dark-textSecondary" />
              <input
                type="text"
                placeholder="Search jobs, routes, customers..."
                className="pl-10 pr-4 py-2 w-80 bg-dark-bg/50 border border-dark-border/50 rounded-lg text-sm text-dark-text placeholder-dark-textSecondary focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Notifications */}
            <button className="relative p-2 rounded-lg hover:bg-dark-border/50 transition-colors" aria-label="Notifications">
              <Bell className="h-5 w-5 text-dark-textSecondary" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-400 rounded-full"></span>
            </button>
            
            {/* Date */}
            <div className="hidden sm:block text-sm text-dark-textSecondary font-medium">
              {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                month: 'short', 
                day: 'numeric' 
              })}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto">
          <div className="animate-fade-in">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

export default AppShell