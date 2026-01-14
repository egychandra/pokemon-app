const Loader = ({ 
  size = 'md',
  fullScreen = false,
  text = 'Loading...',
  type = 'spinner'
}) => {
  const sizes = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
    xl: 'h-16 w-16',
  }
  
  const renderLoader = () => {
    switch (type) {
      case 'dots':
        return (
          <div className="flex space-x-2">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className={`${sizes[size]} bg-gradient-to-r from-pokemon-blue to-pokemon-purple rounded-full animate-bounce`}
                style={{ animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </div>
        )
      
      case 'pulse':
        return (
          <div className="relative">
            <div className={`${sizes[size]} rounded-full bg-gradient-to-r from-pokemon-blue to-pokemon-purple animate-pulse`} />
            <div className={`${sizes[size]} rounded-full bg-gradient-to-r from-pokemon-blue/20 to-pokemon-purple/20 animate-ping absolute inset-0`} />
          </div>
        )
      
      case 'spinner':
      default:
        return (
          <div className="relative">
            <div className={`${sizes[size]} rounded-full border-4 border-gray-200`} />
            <div className={`${sizes[size]} rounded-full border-4 border-t-transparent border-gradient-to-r from-pokemon-blue to-pokemon-purple animate-spin absolute inset-0`} />
          </div>
        )
    }
  }
  
  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-blue-50 to-white flex flex-col items-center justify-center z-50">
        <div className="text-center space-y-6">
          <div className="flex justify-center">
            {renderLoader()}
          </div>
          {text && (
            <p className="text-gray-600 font-medium animate-pulse">
              {text}
            </p>
          )}
        </div>
      </div>
    )
  }
  
  return (
    <div className="flex flex-col items-center justify-center p-4">
      {renderLoader()}
      {text && (
        <p className="mt-2 text-sm text-gray-500">
          {text}
        </p>
      )}
    </div>
  )
}

export default Loader