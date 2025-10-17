import { 
  XMarkIcon,
  PlayIcon,
  PauseIcon,
  MicrophoneIcon,
  CameraIcon,
  VideoCameraIcon
} from '@heroicons/react/24/outline'
import { getStatusColor } from '../utils/helpers'

const RemoteAccessModal = ({ device, isOpen, onClose }) => {
  if (!isOpen || !device) return null

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
        <div className="mt-3">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-gray-900">
              Remote Access - {device.product}
            </h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <XMarkIcon className="w-6 h-6" />
            </button>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-4 mb-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium text-gray-700">Location:</span>
                <span className="ml-2 text-gray-600">{device.location}</span>
              </div>
              <div>
                <span className="font-medium text-gray-700">Platform:</span>
                <span className="ml-2 text-gray-600">{device.platform}</span>
              </div>
              <div>
                <span className="font-medium text-gray-700">Version:</span>
                <span className="ml-2 text-gray-600">{device.version}</span>
              </div>
              <div>
                <span className="font-medium text-gray-700">Status:</span>
                <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(device.status)}`}>
                  {device.status}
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
              <p className="text-sm text-gray-400">Live video feed from {device.product}</p>
              <p className="text-xs text-gray-500 mt-1">Video quality: HD • Audio: Active</p>
            </div>
          </div>

          <div className="flex justify-end space-x-3">
            <button
              onClick={onClose}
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
  )
}

export default RemoteAccessModal
