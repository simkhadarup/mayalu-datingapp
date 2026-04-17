import { AppNavigation } from '../../components/layout/AppNavigation'

export function AppScreenFrame({ children, activeTab, onTabChange, hideNav = false }) {
  return (
    <div className="space-y-5">
      <div>{children}</div>
      {!hideNav ? (
        <div className="rounded-[30px] border border-white/65 bg-white/76 p-2 shadow-[0_20px_60px_rgba(77,44,47,0.06)]">
          <AppNavigation activeTab={activeTab} onTabChange={onTabChange} />
        </div>
      ) : null}
    </div>
  )
}
