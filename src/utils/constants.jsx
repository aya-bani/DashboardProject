// Mock data based on PDF content
export const mockWorkspaces = [
  { id: 1, name: 'Aworkspace', type: 'Meeting Room', location: 'San Francisco', status: 'Good', score: 0.9, devices: 3 },
  { id: 2, name: 'AT Scale Space', type: 'Meeting Room', location: 'San Francisco', status: 'Good', score: 0.8, devices: 2 },
  { id: 3, name: '3G Autonium', type: 'Meeting Room', location: 'San Francisco', status: 'Warning', score: 0.6, devices: 1 },
  { id: 4, name: 'Audi', type: 'Meeting Room', location: 'San Francisco', status: 'Good', score: 0.9, devices: 2 },
  { id: 5, name: 'Focus Room 1', type: 'Focus', location: 'New York', status: 'Good', score: 0.8, devices: 1 },
  { id: 6, name: 'Huddle Space A', type: 'Huddle', location: 'Chicago', status: 'Issues', score: 0.4, devices: 1 },
  { id: 7, name: 'Desk 101', type: 'Desk', location: 'Austin', status: 'Good', score: 0.9, devices: 1 },
  { id: 8, name: 'Conference Room B', type: 'Meeting Room', location: 'Seattle', status: 'Good', score: 0.7, devices: 3 }
]

export const mockDevices = [
  { id: 1, product: 'Webex Board Pro', status: 'Online', platform: 'RoomOS', location: 'San Francisco', version: '12.0.1' },
  { id: 2, product: 'Webex Room Kit Pro', status: 'Online', platform: 'RoomOS', location: 'San Francisco', version: '12.0.1' },
  { id: 3, product: 'Microsoft Teams Room', status: 'Issues', platform: 'MTR', location: 'New York', version: '4.19.37.0' },
  { id: 4, product: 'Webex Desk Pro', status: 'Online', platform: 'RoomOS', location: 'Chicago', version: '12.0.1' },
  { id: 5, product: 'Webex Room Navigator', status: 'Offline', platform: 'RoomOS', location: 'Austin', version: '12.0.0' }
]

export const statsData = {
  totalWorkspaces: 1532,
  totalDevices: 322,
  workspacesWithIssues: 39,
  activeMeetings: 195
}

export const callQualityMetrics = {
  poorQualityMeetings: 23,
  totalCallsToday: 1247,
  averageCallDuration: '24 min',
  successRate: '98.2%'
}

export const workspaceUtilization = {
  meetingRooms: 78,
  focusRooms: 45,
  huddleSpaces: 62
}

export const energySavings = {
  percentage: 23,
  amount: 2340
}
