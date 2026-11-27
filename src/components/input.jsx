import { useId } from 'react'

function Input({
  label,
  type = 'text',
  name,
  className = '',
  ref,
  ...props
}) {
  const id = useId()

  return (
    <div>
      {label && <label htmlFor={id}>{label}</label>}
      <input
        id={id}
        type={type}
        name={name}
        className={`border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
        {...props}
        ref={ref}
      />
    </div>
  )
}

export default Input
