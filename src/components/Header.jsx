import { 
  MagnifyingGlassIcon, 
  BellIcon, 
  UserCircleIcon,
  ChartBarIcon,
  CogIcon,
  ComputerDesktopIcon,
  BuildingOfficeIcon,
  Bars3Icon
} from '@heroicons/react/24/outline'

const Header = ({ 
  activeTab, 
  setActiveTab, 
  searchQuery, 
  setSearchQuery, 
  showMobileMenu, 
  setShowMobileMenu,
  showMobileSidebar,
  setShowMobileSidebar
}) => {
  return (
    <>
      <header className="bg-white shadow-sm border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Mobile menu button and Logo */}
            <div className="flex items-center">
              {/* Mobile sidebar toggle */}
              <button
                onClick={() => setShowMobileSidebar(!showMobileSidebar)}
                className="lg:hidden p-2 text-gray-400 hover:text-gray-600 mr-3"
              >
                <Bars3Icon className="w-6 h-6" />
              </button>
              
              {/* Logo - hidden on mobile since it's in sidebar */}
              <div className="flex-shrink-0 hidden lg:block">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  Webex Control Hub
                </h1>
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex space-x-8">
              <button
                onClick={() => setActiveTab('workspaces')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'workspaces' 
                    ? 'bg-purple-100 text-purple-700' 
                    : 'text-gray-700 hover:text-purple-600'
                }`}
              >
                <BuildingOfficeIcon className="w-4 h-4 inline mr-2" />
                Workspaces
              </button>
              <button
                onClick={() => setActiveTab('devices')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'devices' 
                    ? 'bg-purple-100 text-purple-700' 
                    : 'text-gray-700 hover:text-purple-600'
                }`}
              >
                <ComputerDesktopIcon className="w-4 h-4 inline mr-2" />
                Devices
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'analytics' 
                    ? 'bg-purple-100 text-purple-700' 
                    : 'text-gray-700 hover:text-purple-600'
                }`}
              >
                <ChartBarIcon className="w-4 h-4 inline mr-2" />
                Analytics
              </button>
              <button
                onClick={() => setActiveTab('settings')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'settings' 
                    ? 'bg-purple-100 text-purple-700' 
                    : 'text-gray-700 hover:text-purple-600'
                }`}
              >
                <CogIcon className="w-4 h-4 inline mr-2" />
                Settings
              </button>
            </nav>

            {/* Search and User */}
            <div className="flex items-center space-x-4">
              <div className="relative hidden md:block">
                <MagnifyingGlassIcon className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search workspaces, devices..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent w-64"
                />
              </div>
              <button className="p-2 text-gray-400 hover:text-gray-600 relative">
                <BellIcon className="w-6 h-6" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <UserCircleIcon className="w-8 h-8 text-gray-400 hover:text-gray-600 cursor-pointer" />
              
              {/* Mobile menu button */}
              <button
                onClick={() => setShowMobileMenu(!showMobileMenu)}
                className="md:hidden p-2 text-gray-400 hover:text-gray-600"
              >
                <Bars3Icon className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Menu */}
      {showMobileMenu && (
        <div className="md:hidden bg-white border-b border-gray-200">
          <div className="px-4 py-3 space-y-2">
            <button
              onClick={() => {setActiveTab('workspaces'); setShowMobileMenu(false)}}
              className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'workspaces' 
                  ? 'bg-purple-100 text-purple-700' 
                  : 'text-gray-700 hover:text-purple-600'
              }`}
            >
              <BuildingOfficeIcon className="w-4 h-4 inline mr-2" />
              Workspaces
            </button>
            <button
              onClick={() => {setActiveTab('devices'); setShowMobileMenu(false)}}
              className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'devices' 
                  ? 'bg-purple-100 text-purple-700' 
                  : 'text-gray-700 hover:text-purple-600'
              }`}
            >
              <ComputerDesktopIcon className="w-4 h-4 inline mr-2" />
              Devices
            </button>
            <button
              onClick={() => {setActiveTab('analytics'); setShowMobileMenu(false)}}
              className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'analytics' 
                  ? 'bg-purple-100 text-purple-700' 
                  : 'text-gray-700 hover:text-purple-600'
              }`}
            >
              <ChartBarIcon className="w-4 h-4 inline mr-2" />
              Analytics
            </button>
            <button
              onClick={() => {setActiveTab('settings'); setShowMobileMenu(false)}}
              className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'settings' 
                  ? 'bg-purple-100 text-purple-700' 
                  : 'text-gray-700 hover:text-purple-600'
              }`}
            >
              <CogIcon className="w-4 h-4 inline mr-2" />
              Settings
            </button>
            <div className="pt-2 border-t border-gray-200">
              <div className="relative">
                <MagnifyingGlassIcon className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Header
