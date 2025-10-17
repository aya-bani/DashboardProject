// Helper functions for status colors and score colors
export const getStatusColor = (status) => {
  switch (status) {
    case 'Good': return 'bg-green-100 text-green-800'
    case 'Warning': return 'bg-yellow-100 text-yellow-800'
    case 'Issues': return 'bg-red-100 text-red-800'
    case 'Online': return 'bg-green-100 text-green-800'
    case 'Offline': return 'bg-gray-100 text-gray-800'
    default: return 'bg-blue-100 text-blue-800'
  }
}

export const getScoreColor = (score) => {
  if (score >= 0.8) return 'bg-green-500'
  if (score >= 0.6) return 'bg-yellow-500'
  return 'bg-red-500'
}

// Filter functions
export const filterWorkspaces = (workspaces, filterLocation, filterType, searchQuery) => {
  return workspaces.filter(workspace => {
    const matchesLocation = filterLocation === 'All Locations' || workspace.location === filterLocation
    const matchesType = filterType === 'All Types' || workspace.type === filterType
    const matchesSearch = workspace.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         workspace.location.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesLocation && matchesType && matchesSearch
  })
}

export const filterDevices = (devices, searchQuery) => {
  return devices.filter(device => {
    const matchesSearch = device.product.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         device.location.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesSearch
  })
}
