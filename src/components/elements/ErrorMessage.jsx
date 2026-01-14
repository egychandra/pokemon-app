import { FaExclamationCircle, FaTimes } from 'react-icons/fa'

const ErrorMessage = ({ 
  message, 
  onRetry, 
  onClose, 
  title = 'Error',
  type = 'error',
  fullWidth = false 
}) => {
  const types = {
    error: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      text: 'text-red-800',
      icon: <FaExclamationCircle className="text-red-500" />,
    },
    warning: {
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      text: 'text-yellow-800',
      icon: <FaExclamationCircle className="text-yellow-500" />,
    },
    info: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      text: 'text-blue-800',
      icon: <FaExclamationCircle className="text-blue-500" />,
    },
  }
  
  const currentType = types[type] || types.error
  
  return (
    <div className={`${fullWidth ? 'w-full' : ''}`}>
      <div className={`rounded-xl border ${currentType.border} ${currentType.bg} p-4`}>
        <div className="flex">
          <div className="flex-shrink-0">
            {currentType.icon}
          </div>
          <div className="ml-3 flex-1">
            <h3 className={`text-sm font-medium ${currentType.text}`}>
              {title}
            </h3>
            <div className={`mt-2 text-sm ${currentType.text}`}>
              <p>{message}</p>
            </div>
            <div className="mt-4 flex space-x-3">
              {onRetry && (
                <button
                  type="button"
                  onClick={onRetry}
                  className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md shadow-sm text-white bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                >
                  Try Again
                </button>
              )}
              {onClose && (
                <button
                  type="button"
                  onClick={onClose}
                  className={`inline-flex items-center px-3 py-2 border ${currentType.border} ${currentType.text} bg-white text-sm font-medium rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500`}
                >
                  Dismiss
                </button>
              )}
            </div>
          </div>
          {onClose && (
            <div className="ml-auto pl-3">
              <div className="-mx-1.5 -my-1.5">
                <button
                  type="button"
                  onClick={onClose}
                  className={`inline-flex rounded-md p-1.5 ${currentType.text} hover:bg-white/50 focus:outline-none focus:ring-2 focus:ring-offset-2 ${currentType.text.replace('text-', 'focus:ring-')}`}
                >
                  <span className="sr-only">Dismiss</span>
                  <FaTimes className="h-5 w-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ErrorMessage