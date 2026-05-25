import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, GitPullRequest, BarChart3, Settings, Zap,
} from 'lucide-react';

const nav = [
  { to: '/',          icon: LayoutDashboard, label: 'Dashboard'     },
  { to: '/prs',       icon: GitPullRequest,  label: 'Pull Requests' },
  { to: '/analytics', icon: BarChart3,       label: 'Analytics'     },
  { to: '/settings',  icon: Settings,        label: 'Settings'      },
];

export default function Sidebar() {
  return (
    <aside style={{
      width: 240, minHeight: '100vh', background: '#ffffff',
      borderRight: '1px solid #d0d7de', display: 'flex', flexDirection: 'column',
      position: 'sticky', top: 0, height: '100vh', flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{ padding: '20px 20px 16px', borderBottom: '1px solid #d0d7de' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            background: 'linear-gradient(135deg, #0969da, #8250df)',
            borderRadius: 10, padding: 8, display: 'flex', alignItems: 'center',
          }}>
            <Zap size={18} color="#fff" fill="#fff" />
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#1f2328', lineHeight: 1.2 }}>AI PR Review</div>
            <div style={{ fontSize: 11, color: '#656d76' }}>Dashboard</div>
          </div>
        </div>
      </div>

      {/* Nav links */}
      <nav style={{ padding: '12px 10px', flex: 1 }}>
        {nav.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to} end={to === '/'} style={({ isActive }) => ({
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '9px 12px', borderRadius: 8, marginBottom: 2,
            textDecoration: 'none', fontSize: 14, fontWeight: 500,
            color: isActive ? '#0969da' : '#656d76',
            background: isActive ? 'rgba(9,105,218,0.08)' : 'transparent',
            transition: 'all 0.15s',
          })}>
            {({ isActive }) => (
              <>
                <Icon size={17} color={isActive ? '#0969da' : '#656d76'} />
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div style={{ padding: '12px 16px', borderTop: '1px solid #d0d7de' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            background: 'linear-gradient(135deg, #0969da, #8250df)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 13, fontWeight: 700, color: '#fff',
          }}>AL</div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#1f2328' }}>Alvina</div>
            <div style={{ fontSize: 11, color: '#656d76' }}>Admin</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
