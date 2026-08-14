import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import './Sidebar.css';

/* ── SVG Icons (inline for zero dependency) ─────────────── */
const HomeIcon = () => (
  <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);

const StationIcon = () => (
  <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <rect x="2" y="3" width="7" height="7"/><rect x="15" y="3" width="7" height="7"/>
    <rect x="2" y="14" width="7" height="7"/><rect x="15" y="14" width="7" height="7"/>
  </svg>
);

const DeviceIcon = () => (
  <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <rect x="2" y="2" width="20" height="20" rx="2"/>
    <line x1="8" y1="2" x2="8" y2="22"/><line x1="16" y1="2" x2="16" y2="22"/>
    <line x1="2" y1="8" x2="22" y2="8"/><line x1="2" y1="16" x2="22" y2="16"/>
  </svg>
);

const PermissionIcon = () => (
  <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);

const ChevronIcon = () => (
  <svg className="nav-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="6 9 12 15 18 9"/>
  </svg>
);

/* ── Navigation Config ───────────────────────────────────── */
const NAV_ITEMS = [
  { id: 'home', label: 'Home', path: '/', icon: <HomeIcon /> },
  { id: 'stations', label: 'Power Station List', path: '/stations', icon: <StationIcon /> },
  {
    id: 'devices',
    label: 'Device Center',
    path: '/devices',
    icon: <DeviceIcon />,
    children: [
      { label: 'Battery Devices', path: '/devices/battery' },
      { label: 'Inverter Devices', path: '/devices/inverter' },
      { label: 'Grid Meters', path: '/devices/grid' },
    ],
  },
  {
    id: 'permission',
    label: 'Permission Management',
    path: '/permissions',
    icon: <PermissionIcon />,
    children: [
      { label: 'User Management', path: '/permissions/users' },
      { label: 'Role Management', path: '/permissions/roles' },
    ],
  },
];

const MenuIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>
  </svg>
);

/* ── Component ───────────────────────────────────────────── */
export default function Sidebar() {
  const [openMenus, setOpenMenus] = useState({});
  const location = useLocation();

  const toggleMenu = (id) => {
    setOpenMenus(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSidebar = () => {
    document.body.classList.toggle('sidebar-collapsed');
  };

  return (
    <aside className="sidebar">
      {/* Brand + Hamburger */}
      <div className="sidebar-logo">
        <button className="sidebar-toggle-btn" onClick={toggleSidebar} aria-label="Toggle sidebar">
          <MenuIcon />
        </button>
        <div className="sidebar-logo-icon">⚡</div>
        <span className="sidebar-logo-text">trimitra</span>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        {NAV_ITEMS.map((item) => {
          const isActive = location.pathname === item.path ||
            (item.path !== '/' && location.pathname.startsWith(item.path));
          const isOpen = openMenus[item.id];

          if (item.children) {
            return (
              <div key={item.id}>
                <div
                  className={`nav-item ${isActive ? 'active' : ''}`}
                  onClick={() => toggleMenu(item.id)}
                  role="button"
                  tabIndex={0}
                >
                  {item.icon}
                  <span className="nav-label">{item.label}</span>
                  <span className={`nav-arrow ${isOpen ? 'open' : ''}`}>
                    <ChevronIcon />
                  </span>
                </div>
                <div className={`sub-nav ${isOpen ? 'open' : ''}`}>
                  {item.children.map((child) => (
                    <NavLink
                      key={child.path}
                      to={child.path}
                      className="sub-nav-item"
                      style={({ isActive }) => isActive ? { color: 'var(--accent-cyan)' } : {}}
                    >
                      <span className="sub-nav-dot" />
                      {child.label}
                    </NavLink>
                  ))}
                </div>
              </div>
            );
          }

          return (
            <NavLink
              key={item.id}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
            >
              {item.icon}
              <span className="nav-label">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        ENERGIA v1.0.0
      </div>
    </aside>
  );
}
