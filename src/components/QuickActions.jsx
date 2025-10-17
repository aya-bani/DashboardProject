import { 
  ComputerDesktopIcon,
  ExclamationTriangleIcon,
  CogIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline'

const QuickActions = () => {
  const actions = [
    {
      icon: ComputerDesktopIcon,
      title: 'Remote Device Access',
      description: 'Access and control devices remotely',
      color: 'blue'
    },
    {
      icon: ExclamationTriangleIcon,
      title: 'Troubleshooting Tools',
      description: 'Diagnose and fix common issues',
      color: 'purple'
    },
    {
      icon: CogIcon,
      title: 'Workspace Configuration',
      description: 'Configure workspace settings',
      color: 'green'
    },
    {
      icon: ChartBarIcon,
      title: 'Integration Settings',
      description: 'Manage third-party integrations',
      color: 'yellow'
    }
  ]

  const getColorClasses = (color) => {
    switch (color) {
      case 'blue':
        return 'bg-blue-100 text-blue-600'
      case 'purple':
        return 'bg-purple-100 text-purple-600'
      case 'green':
        return 'bg-green-100 text-green-600'
      case 'yellow':
        return 'bg-yellow-100 text-yellow-600'
      default:
        return 'bg-gray-100 text-gray-600'
    }
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {actions.map((action, index) => {
        const IconComponent = action.icon
        return (
          <div 
            key={index}
            className="bg-white rounded-lg shadow-sm p-6 border border-blue-100 hover:shadow-md transition-shadow cursor-pointer"
          >
            <div className="text-center">
              <div className={`p-3 rounded-full w-12 h-12 mx-auto mb-4 flex items-center justify-center ${getColorClasses(action.color)}`}>
                <IconComponent className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-medium text-gray-900 mb-2">{action.title}</h3>
              <p className="text-xs text-gray-500">{action.description}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default QuickActions
