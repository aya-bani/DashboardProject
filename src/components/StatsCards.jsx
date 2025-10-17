import { 
  BuildingOfficeIcon,
  ComputerDesktopIcon,
  ExclamationTriangleIcon,
  VideoCameraIcon
} from '@heroicons/react/24/outline'

const StatsCards = ({ statsData }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div className="bg-white rounded-lg shadow-sm p-6 border border-blue-100">
        <div className="flex items-center">
          <div className="p-3 rounded-full bg-blue-100">
            <BuildingOfficeIcon className="w-6 h-6 text-blue-600" />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600">Total Workspaces</p>
            <p className="text-2xl font-bold text-gray-900">{statsData.totalWorkspaces.toLocaleString()}</p>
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
            <p className="text-2xl font-bold text-gray-900">{statsData.totalDevices.toLocaleString()}</p>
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
            <p className="text-2xl font-bold text-gray-900">{statsData.workspacesWithIssues}</p>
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
            <p className="text-2xl font-bold text-gray-900">{statsData.activeMeetings}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StatsCards
