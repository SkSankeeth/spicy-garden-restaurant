const variants = {
  primary:
    'bg-spice-500 text-white hover:bg-spice-400 border border-spice-500 hover:border-spice-400',
  secondary:
    'bg-transparent text-spice-100 border border-spice-200/60 hover:bg-spice-100/8',
  soft: 'bg-spice-900 text-spice-100 border border-spice-800 hover:bg-spice-800',
}

function Button({ as = 'button', className = '', variant = 'primary', children, ...props }) {
  const Component = as
  const baseClass =
    'inline-flex items-center justify-center rounded-sm px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase transition-colors duration-300'

  return (
    <Component className={`${baseClass} ${variants[variant]} ${className}`.trim()} {...props}>
      {children}
    </Component>
  )
}

export default Button