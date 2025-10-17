import { getScoreColor } from '../utils/helpers'

const AnalyticsDashboard = ({ 
  workspaces, 
  callQualityMetrics, 
  workspaceUtilization, 
  energySavings 
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* AI-powered Workspace Ranking */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-blue-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">AI-powered Workspace Ranking</h3>
        <div className="space-y-4">
          {workspaces.slice(0, 5).map((workspace, index) => (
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
            <span className="text-lg font-bold text-red-600">{callQualityMetrics.poorQualityMeetings}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Total Calls Today</span>
            <span className="text-lg font-bold text-gray-900">{callQualityMetrics.totalCallsToday.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Average Call Duration</span>
            <span className="text-lg font-bold text-gray-900">{callQualityMetrics.averageCallDuration}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Success Rate</span>
            <span className="text-lg font-bold text-green-600">{callQualityMetrics.successRate}</span>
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
              <span className="text-gray-900">{workspaceUtilization.meetingRooms}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${workspaceUtilization.meetingRooms}%` }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600">Focus Rooms</span>
              <span className="text-gray-900">{workspaceUtilization.focusRooms}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-purple-500 h-2 rounded-full" style={{ width: `${workspaceUtilization.focusRooms}%` }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600">Huddle Spaces</span>
              <span className="text-gray-900">{workspaceUtilization.huddleSpaces}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: `${workspaceUtilization.huddleSpaces}%` }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Energy Savings */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-blue-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Energy Savings</h3>
        <div className="text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">{energySavings.percentage}%</div>
          <p className="text-sm text-gray-600 mb-4">Energy savings achieved this month</p>
          <div className="bg-green-50 border border-green-200 rounded-md p-4">
            <p className="text-sm text-green-800">
              <strong>${energySavings.amount.toLocaleString()}</strong> saved in energy costs through intelligent device management and occupancy-based controls.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AnalyticsDashboard
