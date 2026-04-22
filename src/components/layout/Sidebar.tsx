import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, Cloud, SquareCheck, Microscope, Sprout,
  Newspaper, TrendingUp, Store, Users, ShoppingCart,
  UserCheck, Receipt, ChevronLeft, ChevronRight, Leaf
} from 'lucide-react'

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
}

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/weather', icon: Cloud, label: 'Weather' },
  { to: '/tasks', icon: SquareCheck, label: 'Task Manager' },
  { to: '/crop-disease', icon: Microscope, label: 'Disease Detection' },
  { to: '/crop-management', icon: Sprout, label: 'Crop Management' },
  { to: '/news', icon: Newspaper, label: 'News & Alerts' },
  { to: '/market-insights', icon: TrendingUp, label: 'Market Insights' },
  { to: '/mandi', icon: Store, label: 'Mandi Prices' },
  { to: '/community', icon: Users, label: 'Community' },
  { to: '/shop', icon: ShoppingCart, label: 'Shop' },
  { to: '/expert-advice', icon: UserCheck, label: 'Expert Advice' },
  { to: '/expenses', icon: Receipt, label: 'Expense Manager' },
]

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  return (
    <aside
      className={`fixed top-0 left-0 h-screen z-50 flex flex-col transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
        collapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Glassmorphism Background */}
      <div className="absolute inset-0 bg-white/80 backdrop-blur-2xl border-r border-white/60 shadow-[0_0_40px_rgba(0,0,0,0.06)]" />

      {/* Logo */}
      <div className="relative flex items-center gap-3 px-4 py-4 border-b border-white/40 min-h-[64px]">
        <div className="flex-shrink-0 w-9 h-9 bg-emerald-600 rounded-xl flex items-center justify-center shadow-[0_4px_12px_rgba(16,185,129,0.3)]">
          <Leaf className="w-5 h-5 text-white" />
        </div>
        {!collapsed && (
          <div className="animate-fade-in">
            <div className="text-sm font-bold text-slate-800 leading-tight">IntelliFarm</div>
            <div className="text-xs text-slate-400 leading-tight">Smart Farming</div>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="relative flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              isActive ? 'nav-item-active' : 'nav-item-inactive'
            }
          >
            <Icon className="w-5 h-5 flex-shrink-0" />
            {!collapsed && (
              <span className="truncate animate-fade-in">{label}</span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Toggle button */}
      <div className="relative border-t border-white/40 p-2">
        <button
          onClick={onToggle}
          className="w-full flex items-center justify-center p-2.5 text-slate-400 hover:text-slate-600 hover:bg-white/60 rounded-xl transition-all duration-200"
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </button>
      </div>
    </aside>
  )
}
