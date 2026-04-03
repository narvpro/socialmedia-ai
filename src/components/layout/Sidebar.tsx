'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sparkles, LayoutDashboard, PenSquare, CalendarClock,
  BarChart3, Settings, LogOut, ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { label: 'Dashboard',  href: '/dashboard',  icon: LayoutDashboard },
  { label: 'Create',     href: '/create',     icon: PenSquare },
  { label: 'Schedule',   href: '/schedule',   icon: CalendarClock },
  { label: 'Analytics',  href: '/analytics',  icon: BarChart3 },
  { label: 'Settings',   href: '/settings',   icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-full w-60 glass border-r border-white/5 flex flex-col z-40">
      {/* Logo */}
      <div className="px-5 h-16 flex items-center gap-2.5 border-b border-white/5">
        <div className="w-8 h-8 bg-gradient-to-br from-brand-400 to-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
          <Sparkles className="w-4 h-4 text-white" />
        </div>
        <span className="text-base font-bold text-white">SocialAI</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
          const active = pathname === href || (href !== '/dashboard' && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150',
                active
                  ? 'bg-brand-500/20 text-brand-300 shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              )}
            >
              <Icon className={cn('w-4.5 h-4.5', active ? 'text-brand-400' : 'text-current')} />
              {label}
              {active && <ChevronRight className="w-3.5 h-3.5 ml-auto text-brand-400/60" />}
            </Link>
          );
        })}
      </nav>

      {/* User card */}
      <div className="px-3 pb-4 border-t border-white/5 pt-4">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 cursor-pointer transition-colors">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-400 to-purple-500 flex items-center justify-center text-xs font-bold text-white">
            JD
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-white truncate">Jane Doe</div>
            <div className="text-xs text-slate-500 truncate">Pro plan</div>
          </div>
          <LogOut className="w-3.5 h-3.5 text-slate-600 flex-shrink-0" />
        </div>
      </div>
    </aside>
  );
}
