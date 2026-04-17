export function PhoneShell({ children }) {
  return (
    <div className="relative mx-auto flex min-h-[860px] w-full max-w-[390px] overflow-hidden rounded-[36px] border border-white/55 bg-[rgba(255,252,249,0.82)] shadow-[0_40px_100px_rgba(93,53,54,0.16)] backdrop-blur-xl">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-[linear-gradient(180deg,rgba(255,255,255,0.55),rgba(255,255,255,0))]" />
      <div className="pointer-events-none absolute inset-x-10 top-3 h-1.5 rounded-full bg-[#2A2326]/10" />
      <div className="relative z-10 flex flex-1 flex-col">{children}</div>
    </div>
  )
}
