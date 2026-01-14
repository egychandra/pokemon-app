const Card = ({
  children,
  className = '',
  hover = false,
  padding = 'p-6',
  shadow = 'shadow-lg',
  border = true,
  gradient = false,
  ...props
}) => {
  const baseStyles = 'rounded-2xl transition-all duration-300'
  const borderStyle = border ? 'border border-gray-200' : ''
  const hoverStyle = hover ? 'hover:shadow-2xl hover:scale-[1.02]' : ''
  const gradientStyle = gradient ? 'bg-gradient-to-br from-white to-blue-50' : 'bg-white'
  
  return (
    <div
      className={`${baseStyles} ${gradientStyle} ${borderStyle} ${shadow} ${hoverStyle} ${padding} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export const CardHeader = ({ children, className = '' }) => (
  <div className={`mb-4 ${className}`}>{children}</div>
)

export const CardBody = ({ children, className = '' }) => (
  <div className={className}>{children}</div>
)

export const CardFooter = ({ children, className = '' }) => (
  <div className={`mt-4 pt-4 border-t border-gray-100 ${className}`}>{children}</div>
)

export default Card