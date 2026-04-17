export function PrimaryButton({
  children,
  variant = 'primary',
  className = '',
  ...props
}) {
  const variants = {
    primary:
      'bg-[linear-gradient(135deg,var(--color-primary)_0%,var(--color-primary-deep)_100%)] text-white shadow-[0_16px_30px_rgba(185,60,90,0.28)] hover:-translate-y-0.5',
    soft:
      'bg-white/82 text-[#7B3647] ring-1 ring-white/70 backdrop-blur-md hover:bg-white',
    ghost:
      'bg-transparent text-[#6E4953] ring-1 ring-[#E9D5CD] hover:bg-white/60',
  }

  return (
    <button
      className={`inline-flex items-center justify-center gap-1 rounded-full px-5 py-3 text-sm font-semibold transition duration-300 ease-out ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
