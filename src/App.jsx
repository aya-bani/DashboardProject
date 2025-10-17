import { useState } from 'react'
import Header from './components/Header'
import StatsCards from './components/StatsCards'
import WorkspacesTable from './components/WorkspacesTable'
import DevicesTable from './components/DevicesTable'
import AnalyticsDashboard from './components/AnalyticsDashboard'
import QuickActions from './components/QuickActions'
import RemoteAccessModal from './components/RemoteAccessModal'
import { 
  mockWorkspaces, 
  mockDevices, 
  statsData, 
  callQualityMetrics, 
  workspaceUtilization, 
  energySavings 
} from './utils/constants'

function App() {
  const [activeTab, setActiveTab] = useState('workspaces')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDevice, setSelectedDevice] = useState(null)
  const [showRemoteModal, setShowRemoteModal] = useState(false)
  const [filterLocation, setFilterLocation] = useState('All Locations')
  const [filterType, setFilterType] = useState('All Types')
  const [showMobileMenu, setShowMobileMenu] = useState(false)

  const handleRemoteAccess = (device) => {
    setSelectedDevice(device)
    setShowRemoteModal(true)
  }

  const handleCloseModal = () => {
    setShowRemoteModal(false)
    setSelectedDevice(null)
  }

  return (
    <div className="min-h-screen bg-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="flex-shrink-0">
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

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Overview Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6 border border-blue-100">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-blue-100">
                <BuildingOfficeIcon className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Workspaces</p>
                <p className="text-2xl font-bold text-gray-900">1,532</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 border border-blue-100">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-purple-100">
                <ComputerDesktopIcon className="w-6 h-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Devices</p>
                <p className="text-2xl font-bold text-gray-900">322</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 border border-blue-100">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-yellow-100">
                <ExclamationTriangleIcon className="w-6 h-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Workspaces with Issues</p>
                <p className="text-2xl font-bold text-gray-900">39</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 border border-blue-100">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-green-100">
                <VideoCameraIcon className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Active Meetings</p>
                <p className="text-2xl font-bold text-gray-900">195</p>
              </div>
            </div>
          </div>
        </div>

        {/* Workspaces Management Section */}
        {activeTab === 'workspaces' && (
          <div className="bg-white rounded-lg shadow-sm border border-blue-100">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h2 className="text-lg font-semibold text-gray-900">Workspaces Management</h2>
                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 w-full sm:w-auto">
                  <select 
                    value={filterLocation}
                    onChange={(e) => setFilterLocation(e.target.value)}
                    className="border border-gray-300 rounded-md px-3 py-2 text-sm"
                  >
                    <option>All Locations</option>
                    <option>San Francisco</option>
                    <option>New York</option>
                    <option>Chicago</option>
                    <option>Austin</option>
                    <option>Seattle</option>
                  </select>
                  <select 
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                    className="border border-gray-300 rounded-md px-3 py-2 text-sm"
                  >
                    <option>All Types</option>
                    <option>Meeting Room</option>
                    <option>Focus</option>
                    <option>Huddle</option>
                    <option>Desk</option>
                  </select>
                  <button className="bg-purple-600 text-white px-4 py-2 rounded-md text-sm hover:bg-purple-700 transition-colors w-full sm:w-auto">
                    Bulk Actions
                  </button>
                </div>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Type
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Location
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Score
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Devices
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredWorkspaces.map((workspace) => (
                    <tr key={workspace.id} className="hover:bg-blue-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {workspace.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {workspace.type}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {workspace.location}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(workspace.status)}`}>
                          {workspace.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                            <div 
                              className={`h-2 rounded-full ${getScoreColor(workspace.score)}`}
                              style={{ width: `${workspace.score * 100}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-900">{workspace.score}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {workspace.devices}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button className="text-purple-600 hover:text-purple-900 mr-3">Configure</button>
                        <button className="text-blue-600 hover:text-blue-900">Access</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Devices Monitoring Section */}
        {activeTab === 'devices' && (
          <div className="bg-white rounded-lg shadow-sm border border-blue-100">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h2 className="text-lg font-semibold text-gray-900">Devices Monitoring</h2>
                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 w-full sm:w-auto">
                  <select className="border border-gray-300 rounded-md px-3 py-2 text-sm">
                    <option>All Platforms</option>
                    <option>RoomOS</option>
                    <option>MTR</option>
                  </select>
                  <select className="border border-gray-300 rounded-md px-3 py-2 text-sm">
                    <option>All Status</option>
                    <option>Online</option>
                    <option>Offline</option>
                    <option>Issues</option>
                  </select>
                </div>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Product
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Platform
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Location
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Version
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredDevices.map((device) => (
                    <tr key={device.id} className="hover:bg-blue-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {device.product}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(device.status)}`}>
                          {device.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {device.platform}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {device.location}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {device.version}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button 
                          onClick={() => handleRemoteAccess(device)}
                          className="text-purple-600 hover:text-purple-900 mr-3"
                        >
                          Remote Access
                        </button>
                        <button className="text-blue-600 hover:text-blue-900">Troubleshoot</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Software Version Alerts */}
            <div className="px-6 py-4 border-t border-gray-200">
              <h3 className="text-sm font-medium text-gray-900 mb-3">Software Version Alerts</h3>
              <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4">
                <div className="flex">
                  <ExclamationTriangleIcon className="w-5 h-5 text-yellow-400 mr-2" />
                  <div>
                    <p className="text-sm text-yellow-800">
                      <strong>2 devices</strong> have outdated software versions. Update recommended for security and feature improvements.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Analytics & Insights */}
        {activeTab === 'analytics' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* AI-powered Workspace Ranking */}
            <div className="bg-white rounded-lg shadow-sm p-6 border border-blue-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">AI-powered Workspace Ranking</h3>
              <div className="space-y-4">
                {mockWorkspaces.slice(0, 5).map((workspace, index) => (
                  <div key={workspace.id} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                        <span className="text-sm font-bold text-purple-700">{index + 1}</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{workspace.name}</p>
                        <p className="text-xs text-gray-500">{workspace.location}</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                        <div 
                          className={`h-2 rounded-full ${getScoreColor(workspace.score)}`}
                          style={{ width: `${workspace.score * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-900">{workspace.score}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Call Quality Metrics */}
            <div className="bg-white rounded-lg shadow-sm p-6 border border-blue-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Call Quality Metrics</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Poor Quality Meetings</span>
                  <span className="text-lg font-bold text-red-600">23</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Total Calls Today</span>
                  <span className="text-lg font-bold text-gray-900">1,247</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Average Call Duration</span>
                  <span className="text-lg font-bold text-gray-900">24 min</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Success Rate</span>
                  <span className="text-lg font-bold text-green-600">98.2%</span>
                </div>
              </div>
            </div>

            {/* Workspace Utilization */}
            <div className="bg-white rounded-lg shadow-sm p-6 border border-blue-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Workspace Utilization</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Meeting Rooms</span>
                    <span className="text-gray-900">78%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '78%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Focus Rooms</span>
                    <span className="text-gray-900">45%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-purple-500 h-2 rounded-full" style={{ width: '45%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Huddle Spaces</span>
                    <span className="text-gray-900">62%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '62%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Energy Savings */}
            <div className="bg-white rounded-lg shadow-sm p-6 border border-blue-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Energy Savings</h3>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">23%</div>
                <p className="text-sm text-gray-600 mb-4">Energy savings achieved this month</p>
                <div className="bg-green-50 border border-green-200 rounded-md p-4">
                  <p className="text-sm text-green-800">
                    <strong>$2,340</strong> saved in energy costs through intelligent device management and occupancy-based controls.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Quick Actions Panel */}
        {activeTab === 'settings' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg shadow-sm p-6 border border-blue-100 hover:shadow-md transition-shadow cursor-pointer">
              <div className="text-center">
                <div className="p-3 rounded-full bg-blue-100 w-12 h-12 mx-auto mb-4 flex items-center justify-center">
                  <ComputerDesktopIcon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-sm font-medium text-gray-900 mb-2">Remote Device Access</h3>
                <p className="text-xs text-gray-500">Access and control devices remotely</p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 border border-blue-100 hover:shadow-md transition-shadow cursor-pointer">
              <div className="text-center">
                <div className="p-3 rounded-full bg-purple-100 w-12 h-12 mx-auto mb-4 flex items-center justify-center">
                  <ExclamationTriangleIcon className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-sm font-medium text-gray-900 mb-2">Troubleshooting Tools</h3>
                <p className="text-xs text-gray-500">Diagnose and fix common issues</p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 border border-blue-100 hover:shadow-md transition-shadow cursor-pointer">
              <div className="text-center">
                <div className="p-3 rounded-full bg-green-100 w-12 h-12 mx-auto mb-4 flex items-center justify-center">
                  <CogIcon className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-sm font-medium text-gray-900 mb-2">Workspace Configuration</h3>
                <p className="text-xs text-gray-500">Configure workspace settings</p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 border border-blue-100 hover:shadow-md transition-shadow cursor-pointer">
              <div className="text-center">
                <div className="p-3 rounded-full bg-yellow-100 w-12 h-12 mx-auto mb-4 flex items-center justify-center">
                  <ChartBarIcon className="w-6 h-6 text-yellow-600" />
                </div>
                <h3 className="text-sm font-medium text-gray-900 mb-2">Integration Settings</h3>
                <p className="text-xs text-gray-500">Manage third-party integrations</p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Remote Access Modal */}
      {showRemoteModal && selectedDevice && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium text-gray-900">
                  Remote Access - {selectedDevice.product}
                </h3>
                <button
                  onClick={() => setShowRemoteModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XMarkIcon className="w-6 h-6" />
                </button>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Location:</span>
                    <span className="ml-2 text-gray-600">{selectedDevice.location}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Platform:</span>
                    <span className="ml-2 text-gray-600">{selectedDevice.platform}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Version:</span>
                    <span className="ml-2 text-gray-600">{selectedDevice.version}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Status:</span>
                    <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(selectedDevice.status)}`}>
                      {selectedDevice.status}
                    </span>
                  </div>
                </div>
              </div>

              {/* Remote Control Interface */}
              <div className="border rounded-lg p-4 mb-4">
                <h4 className="text-sm font-medium text-gray-900 mb-3">Remote Controls</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <button className="flex flex-col items-center p-3 border rounded-lg hover:bg-blue-50 transition-colors">
                    <PlayIcon className="w-6 h-6 text-green-600 mb-2" />
                    <span className="text-xs text-gray-700">Start Meeting</span>
                  </button>
                  <button className="flex flex-col items-center p-3 border rounded-lg hover:bg-blue-50 transition-colors">
                    <PauseIcon className="w-6 h-6 text-yellow-600 mb-2" />
                    <span className="text-xs text-gray-700">Pause</span>
                  </button>
                  <button className="flex flex-col items-center p-3 border rounded-lg hover:bg-blue-50 transition-colors">
                    <MicrophoneIcon className="w-6 h-6 text-blue-600 mb-2" />
                    <span className="text-xs text-gray-700">Mute/Unmute</span>
                  </button>
                  <button className="flex flex-col items-center p-3 border rounded-lg hover:bg-blue-50 transition-colors">
                    <CameraIcon className="w-6 h-6 text-purple-600 mb-2" />
                    <span className="text-xs text-gray-700">Camera</span>
                  </button>
                </div>
              </div>

              {/* Live Video Feed Placeholder */}
              <div className="bg-gray-900 rounded-lg p-8 mb-4">
                <div className="text-center text-white">
                  <VideoCameraIcon className="w-12 h-12 mx-auto mb-2 text-gray-400" />
                  <p className="text-sm text-gray-400">Live video feed from {selectedDevice.product}</p>
                  <p className="text-xs text-gray-500 mt-1">Video quality: HD • Audio: Active</p>
                </div>
              </div>

              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowRemoteModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button className="px-4 py-2 bg-purple-600 text-white rounded-md text-sm font-medium hover:bg-purple-700">
                  Take Control
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
