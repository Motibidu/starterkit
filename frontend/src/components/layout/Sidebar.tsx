import { LayoutDashboard, PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

const navItems = [
  { to: '/dashboard', label: '대시보드', icon: LayoutDashboard },
]

interface SidebarProps {
  collapsed?: boolean
  onToggle?: () => void
}

export default function Sidebar({ collapsed = false, onToggle }: SidebarProps) {
  return (
    <aside
      className={cn(
        'hidden md:flex flex-col border-r border-border bg-card shrink-0 transition-all duration-200 overflow-hidden',
        collapsed ? 'w-14' : 'w-56'
      )}
    >
      {/* 상단: 로고 + 토글 버튼 */}
      <div
        className={cn(
          'h-16 flex items-center shrink-0 px-3',
          collapsed ? 'justify-center' : 'justify-start gap-2'
        )}
      >
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggle}
          aria-label={collapsed ? '사이드바 펼치기' : '사이드바 접기'}
          className="shrink-0"
        >
          {collapsed
            ? <PanelLeftOpen size={18} />
            : <PanelLeftClose size={18} />
          }
        </Button>
        {!collapsed && (
          <Link to="/dashboard" className="pl-1">
            <span className="text-2xl font-extrabold text-primary tracking-tight">
              StarterKit
            </span>
          </Link>
        )}
      </div>

      {/* 네비게이션 */}
      <nav className="flex-1 p-2 space-y-1 mt-1">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            title={collapsed ? label : undefined}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-3 rounded-md transition-colors',
                collapsed && 'justify-center px-0',
                isActive
                  ? 'bg-primary text-primary-foreground font-semibold'
                  : 'text-muted-foreground hover:bg-accent hover:text-foreground'
              )
            }
          >
            <Icon size={22} className="shrink-0" />
            {!collapsed && (
              <span className="text-base font-medium">{label}</span>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
