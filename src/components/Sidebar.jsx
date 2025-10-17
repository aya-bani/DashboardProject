import { 
  BuildingOfficeIcon,
  ComputerDesktopIcon,
  ChartBarIcon,
  CogIcon,
  HomeIcon,
  BellIcon,
  UserGroupIcon,
  DocumentTextIcon,
  CloudIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline'

const Sidebar = ({ activeTab, setActiveTab, isMobileOpen, setIsMobileOpen }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: HomeIcon },
    { id: 'workspaces', label: 'Workspaces', icon: BuildingOfficeIcon },
    { id: 'devices', label: 'Devices', icon: ComputerDesktopIcon },
    { id: 'analytics', label: 'Analytics', icon: ChartBarIcon },
    { id: 'users', label: 'Users', icon: UserGroupIcon },
    { id: 'reports', label: 'Reports', icon: DocumentTextIcon },
    { id: 'integrations', label: 'Integrations', icon: CloudIcon },
    { id: 'security', label: 'Security', icon: ShieldCheckIcon },
    { id: 'settings', label: 'Settings', icon: CogIcon }
  ]

  const getIconColor = (isActive) => {
    return isActive ? 'text-purple-600' : 'text-gray-400 group-hover:text-purple-600'
  }

  const getBackgroundColor = (isActive) => {
    return isActive ? 'bg-purple-50 border-r-2 border-purple-600' : 'hover:bg-blue-50'
  }

  return (
    <>
      {/* Mobile overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-gray-600 bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg border-r border-blue-100 transform transition-transform duration-300 ease-in-out ${
        isMobileOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0`}>
      {/* Logo Section */}
      <div className="flex items-center justify-center h-16 px-4 border-b border-blue-100">
        <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
          Webex Control Hub
        </h1>
      </div>

      {/* Navigation Menu */}
      <nav className="mt-6 px-4">
        <div className="space-y-2">
          {menuItems.map((item) => {
            const IconComponent = item.icon
            const isActive = activeTab === item.id
            
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id)
                  setIsMobileOpen && setIsMobileOpen(false) // Close mobile sidebar on selection
                }}
                className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 group ${getBackgroundColor(isActive)}`}
              >
                <IconComponent className={`w-5 h-5 mr-3 ${getIconColor(isActive)}`} />
                <span className={`${isActive ? 'text-purple-700' : 'text-gray-700 group-hover:text-purple-600'}`}>
                  {item.label}
                </span>
              </button>
            )
          })}
        </div>
      </nav>

      {/* Quick Stats Section */}
      <div className="mt-8 px-4">
        <div className="bg-blue-50 rounded-lg p-4">
          <h3 className="text-sm font-medium text-gray-900 mb-3">Quick Stats</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-gray-600">Active Users</span>
              <span className="font-medium text-gray-900">1,247</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-gray-600">Online Devices</span>
              <span className="font-medium text-gray-900">298</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-gray-600">System Health</span>
              <span className="font-medium text-green-600">98.2%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Notifications Section */}
      <div className="mt-4 px-4">
        <div className="bg-yellow-50 rounded-lg p-4">
          <div className="flex items-center">
            <BellIcon className="w-4 h-4 text-yellow-600 mr-2" />
            <h3 className="text-sm font-medium text-gray-900">Alerts</h3>
          </div>
          <p className="text-xs text-gray-600 mt-1">3 new notifications</p>
          <button className="text-xs text-purple-600 hover:text-purple-800 mt-2">
            View all →
          </button>
        </div>
      </div>

      {/* User Profile Section */}
      <div className="absolute bottom-4 left-4 right-4">
        <div className="bg-gray-50 rounded-lg p-3">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3">
              <span className="text-sm font-medium text-purple-700">AD</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">Admin User</p>
              <p className="text-xs text-gray-500 truncate">admin@webex.com</p>
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  )
}

export default Sidebar
