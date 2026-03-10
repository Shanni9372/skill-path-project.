import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard, Map, TrendingUp, BookOpen,
  Briefcase, LogOut, Menu, X, Zap, Flame, ChevronRight, User
} from 'lucide-react';
import { ProgressBar } from '../ui/UIKit';

const NAV = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard',   accent: '#0ef6cc' },
  { to: '/career',    icon: Briefcase,        label: 'Career Path', accent: '#f9a825' },
  { to: '/roadmap',  icon: Map,              label: 'Roadmap',     accent: '#a78bfa' },
  { to: '/progress', icon: TrendingUp,        label: 'Analytics',   accent: '#0ef6cc' },
  { to: '/resources',icon: BookOpen,          label: 'Resources',   accent: '#f9a825' },
];

function SidebarContent({ onLinkClick }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const xpPct = ((user?.xp || 0) % 500) / 500 * 100;
  const xpToNext = 500 - ((user?.xp || 0) % 500);
  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <div className="flex flex-col h-full p-4">
      {/* Logo */}
      <div className="flex items-center gap-3 px-2 py-3 mb-6">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
          style={{ background: 'linear-gradient(135deg,rgba(14,246,204,.2),rgba(124,58,237,.25))', border: '1px solid rgba(14,246,204,.3)', boxShadow: '0 0 24px rgba(14,246,204,.15)' }}>
          🎯
        </div>
        <div>
          <p className="font-display font-bold text-base leading-none" style={{ color: 'var(--text-hi)' }}>SkillPath</p>
          <p className="font-mono text-xs mt-0.5" style={{ color: 'var(--teal)' }}>v2.0 · beta</p>
        </div>
      </div>

      {/* User card */}
      <div className="rounded-2xl p-4 mb-6" style={{ background: 'rgba(14,246,204,.04)', border: '1px solid rgba(14,246,204,.12)' }}>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center font-display font-bold text-sm flex-shrink-0"
            style={{ background: 'linear-gradient(135deg,rgba(14,246,204,.25),rgba(124,58,237,.25))', border: '1px solid rgba(14,246,204,.2)' }}>
            {user?.name?.[0]?.toUpperCase() || <User size={14} />}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm truncate" style={{ color: 'var(--text-hi)' }}>{user?.name}</p>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="font-mono text-xs" style={{ color: 'var(--teal)' }}>Lv.{user?.level || 1}</span>
              <span style={{ color: 'var(--text-lo)' }}>·</span>
              <div className="flex items-center gap-1">
                <Flame size={10} style={{ color: 'var(--amber)' }} />
                <span className="font-mono text-xs" style={{ color: 'var(--amber)' }}>{user?.streak || 0}d</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1 font-mono text-xs" style={{ color: 'var(--amber)' }}>
            <Zap size={11} />{user?.xp || 0}
          </div>
        </div>
        <ProgressBar value={xpPct} color="teal" showPct={false} />
        <p className="font-mono text-xs mt-2" style={{ color: 'var(--text-lo)' }}>
          {xpToNext} XP → Level {(user?.level || 1) + 1}
        </p>
      </div>

      <p className="font-mono text-xs px-2 mb-2" style={{ color: 'var(--text-lo)', letterSpacing: '.1em' }}>NAVIGATION</p>

      <nav className="flex-1 space-y-1">
        {NAV.map(({ to, icon: Icon, label, accent }) => (
          <NavLink key={to} to={to} onClick={onLinkClick}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            {({ isActive }) => (
              <>
                <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: isActive ? accent + '18' : 'transparent', transition: 'background .2s' }}>
                  <Icon size={15} style={{ color: isActive ? accent : 'var(--text-lo)' }} />
                </div>
                <span className="flex-1">{label}</span>
                {isActive && <ChevronRight size={13} style={{ color: accent }} />}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="mt-4 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
        <button onClick={handleLogout}
          className="nav-link w-full"
          style={{ '--hover-color': '#ff4757' }}
          onMouseEnter={e => { e.currentTarget.style.color='#ff4757'; e.currentTarget.style.background='rgba(255,71,87,.08)'; }}
          onMouseLeave={e => { e.currentTarget.style.color=''; e.currentTarget.style.background=''; }}
        >
          <LogOut size={15} />Sign out
        </button>
      </div>
    </div>
  );
}

export default function AppLayout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: 'var(--void)' }}>
      <aside className="hidden lg:flex flex-col w-64 flex-shrink-0"
        style={{ background: 'var(--abyss)', borderRight: '1px solid var(--border)' }}>
        <SidebarContent />
      </aside>

      <AnimatePresence>
        {open && (
          <>
            <motion.div className="fixed inset-0 z-40 lg:hidden"
              style={{ background: 'rgba(2,4,8,.8)', backdropFilter: 'blur(4px)' }}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setOpen(false)} />
            <motion.aside className="fixed left-0 top-0 bottom-0 w-72 z-50 lg:hidden flex flex-col"
              style={{ background: 'var(--abyss)', borderRight: '1px solid var(--border)' }}
              initial={{ x: -290 }} animate={{ x: 0 }} exit={{ x: -290 }}
              transition={{ type: 'spring', damping: 28, stiffness: 240 }}>
              <button className="absolute top-4 right-4 w-8 h-8 card flex items-center justify-center"
                onClick={() => setOpen(false)}><X size={15} /></button>
              <SidebarContent onLinkClick={() => setOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="lg:hidden flex items-center justify-between px-4 py-3 flex-shrink-0"
          style={{ borderBottom: '1px solid var(--border)', background: 'var(--abyss)' }}>
          <button className="w-9 h-9 card flex items-center justify-center" onClick={() => setOpen(true)}>
            <Menu size={16} /></button>
          <span className="font-display font-bold text-teal">SkillPath</span>
          <div className="w-9" />
        </div>

        <main className="flex-1 overflow-y-auto mesh-bg">
          <AnimatePresence mode="wait">
            <motion.div key={location.pathname}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }} className="min-h-full">
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
