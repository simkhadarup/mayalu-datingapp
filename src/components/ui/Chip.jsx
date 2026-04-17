export function Chip({ children, active = false, className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-medium transition ${
        active
          ? 'bg-[var(--color-primary)] text-white shadow-[0_10px_24px_rgba(232,93,117,0.22)]'
          : 'bg-white/78 text-[#6B5A5D] ring-1 ring-[#E7D9D3]'
      } ${className}`}
    >
      {children}
    </span>
  )
}
