import { useState } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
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
  const [activeTab, setActiveTab] = useState('dashboard')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDevice, setSelectedDevice] = useState(null)
  const [showRemoteModal, setShowRemoteModal] = useState(false)
  const [filterLocation, setFilterLocation] = useState('All Locations')
  const [filterType, setFilterType] = useState('All Types')
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const [showMobileSidebar, setShowMobileSidebar] = useState(false)

  const handleRemoteAccess = (device) => {
    setSelectedDevice(device)
    setShowRemoteModal(true)
  }

  const handleCloseModal = () => {
    setShowRemoteModal(false)
    setSelectedDevice(null)
  }

  return (
    <div className="min-h-screen bg-blue-50 flex">
      {/* Sidebar */}
      <Sidebar 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isMobileOpen={showMobileSidebar}
        setIsMobileOpen={setShowMobileSidebar}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:ml-64">
        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          showMobileMenu={showMobileMenu}
          setShowMobileMenu={setShowMobileMenu}
          showMobileSidebar={showMobileSidebar}
          setShowMobileSidebar={setShowMobileSidebar}
        />

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-8">
          {/* Dashboard Tab Content */}
          {activeTab === 'dashboard' && (
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-8">Dashboard Overview</h1>
              <StatsCards statsData={statsData} />
              
              {/* Additional dashboard widgets */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
                <AnalyticsDashboard
                  workspaces={mockWorkspaces}
                  callQualityMetrics={callQualityMetrics}
                  workspaceUtilization={workspaceUtilization}
                  energySavings={energySavings}
                />
              </div>
            </div>
          )}

          {/* Workspaces Tab Content */}
          {activeTab === 'workspaces' && (
            <WorkspacesTable
              workspaces={mockWorkspaces}
              filterLocation={filterLocation}
              setFilterLocation={setFilterLocation}
              filterType={filterType}
              setFilterType={setFilterType}
              searchQuery={searchQuery}
            />
          )}

          {/* Devices Tab Content */}
          {activeTab === 'devices' && (
            <DevicesTable
              devices={mockDevices}
              searchQuery={searchQuery}
              onRemoteAccess={handleRemoteAccess}
            />
          )}

          {/* Analytics Tab Content */}
          {activeTab === 'analytics' && (
            <AnalyticsDashboard
              workspaces={mockWorkspaces}
              callQualityMetrics={callQualityMetrics}
              workspaceUtilization={workspaceUtilization}
              energySavings={energySavings}
            />
          )}

          {/* Users Tab Content */}
          {activeTab === 'users' && (
            <div className="bg-white rounded-lg shadow-sm p-8 border border-blue-100">
              <h1 className="text-2xl font-bold text-gray-900 mb-6">User Management</h1>
              <p className="text-gray-600">User management functionality coming soon...</p>
            </div>
          )}

          {/* Reports Tab Content */}
          {activeTab === 'reports' && (
            <div className="bg-white rounded-lg shadow-sm p-8 border border-blue-100">
              <h1 className="text-2xl font-bold text-gray-900 mb-6">Reports & Analytics</h1>
              <p className="text-gray-600">Reports functionality coming soon...</p>
            </div>
          )}

          {/* Integrations Tab Content */}
          {activeTab === 'integrations' && (
            <div className="bg-white rounded-lg shadow-sm p-8 border border-blue-100">
              <h1 className="text-2xl font-bold text-gray-900 mb-6">Integrations</h1>
              <p className="text-gray-600">Integration management coming soon...</p>
            </div>
          )}

          {/* Security Tab Content */}
          {activeTab === 'security' && (
            <div className="bg-white rounded-lg shadow-sm p-8 border border-blue-100">
              <h1 className="text-2xl font-bold text-gray-900 mb-6">Security Settings</h1>
              <p className="text-gray-600">Security configuration coming soon...</p>
            </div>
          )}

          {/* Settings Tab Content */}
          {activeTab === 'settings' && (
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-8">Settings & Configuration</h1>
              <QuickActions />
            </div>
          )}
        </main>
      </div>

      <RemoteAccessModal
        device={selectedDevice}
        isOpen={showRemoteModal}
        onClose={handleCloseModal}
      />
    </div>
  )
}

export default App
