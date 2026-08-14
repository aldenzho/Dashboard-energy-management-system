import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import './Header.css';

const PAGE_TITLES = {
  '/': 'Home',
  '/stations': 'Power Station List',
  '/devices': 'Device Center',
  '/devices/battery': 'Battery Devices',
  '/devices/inverter': 'Inverter Devices',
  '/devices/grid': 'Grid Meters',
  '/permissions': 'Permission Management',
  '/permissions/users': 'User Management',
  '/permissions/roles': 'Role Management',
};

/* ── Icon Components ─────────────────────────────────────── */

const RefreshIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="23 4 23 10 17 10"/>
    <path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/>
  </svg>
);
const UploadIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="16 16 12 12 8 16"/>
    <line x1="12" y1="12" x2="12" y2="21"/>
    <path d="M20.39 18.39A5 5 0 0018 9h-1.26A8 8 0 103 16.3"/>
  </svg>
);
const BellIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
    <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
  </svg>
);
const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);
const FullscreenIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/>
    <line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>
  </svg>
);
const ExitFullscreenIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="8 3 8 8 3 8"/><polyline points="16 3 16 8 21 8"/>
    <polyline points="8 21 8 16 3 16"/><polyline points="16 21 16 16 21 16"/>
    <line x1="8" y1="8" x2="3" y2="3"/><line x1="16" y1="8" x2="21" y2="3"/>
    <line x1="8" y1="16" x2="3" y2="21"/><line x1="16" y1="16" x2="21" y2="21"/>
  </svg>
);
const ChevronDown = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="6 9 12 15 18 9"/>
  </svg>
);

/* ── Component ───────────────────────────────────────────── */
export default function Header() {
  const location = useLocation();
  const currentPage = PAGE_TITLES[location.pathname] || 'Dashboard';
  
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState('none');
  const fileInputRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest('.header-dropdown-container')) {
        setOpenDropdown('none');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleFullmapEvent = (e) => {
      const isFull = e.detail;
      setIsFullscreen(isFull);
      if (isFull) {
        document.body.classList.add('is-fullscreen');
      } else {
        document.body.classList.remove('is-fullscreen');
      }
    };
    
    window.addEventListener('set-fullmap', handleFullmapEvent);
    return () => window.removeEventListener('set-fullmap', handleFullmapEvent);
  }, []);

  const toggleFullscreen = () => {
    window.dispatchEvent(new CustomEvent('set-fullmap', { detail: !isFullscreen }));
  };


  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      alert(`File "${e.target.files[0].name}" selected for upload!`);
      e.target.value = ''; // Reset
    }
  };

  const toggleDropdown = (name) => {
    setOpenDropdown(prev => prev === name ? 'none' : name);
  };

  return (
    <header className="header">

      {/* Breadcrumb */}
      <div className="header-breadcrumb">
        <span className="breadcrumb-current">{currentPage}</span>
      </div>

      {/* Right actions */}
      <div className="header-actions">
        {/* Hidden File Input */}
        <input type="file" ref={fileInputRef} style={{ display: 'none' }} onChange={handleFileChange} />
        
        <button className="header-icon-btn" title="Upload" onClick={handleUploadClick}>
          <UploadIcon />
        </button>

        <button className="header-icon-btn" title="Font Settings" onClick={() => alert('Font settings toggled!')}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="4 7 4 4 20 4 20 7"/>
            <line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/>
          </svg>
        </button>

        {/* Notifications Dropdown */}
        <div className="header-dropdown-container">
          <button className="header-icon-btn" title="Notifications" onClick={() => toggleDropdown('notif')}>
            <BellIcon />
            <span className="header-badge" />
          </button>
          {openDropdown === 'notif' && (
            <div className="header-dropdown-menu notif-dropdown">
              <div className="notif-header">
                <span className="notif-header-title">Notifications</span>
                <span className="notif-count">5 new</span>
              </div>
              <div className="notification-list">
                <div className="notification-item unread">
                  <div className="notif-icon notif-icon-alarm">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                  </div>
                  <div className="notif-content">
                    <div className="notif-title">Alarm: ENERGIA-TRIMITRA07</div>
                    <div className="notif-desc">Battery temperature exceeds 50°C threshold.</div>
                    <div className="notif-time">2 minutes ago</div>
                  </div>
                  <div className="notif-dot" />
                </div>
                <div className="notification-item unread">
                  <div className="notif-icon notif-icon-warning">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                  </div>
                  <div className="notif-content">
                    <div className="notif-title">Fault: ENERGIA-TRIMITRA23</div>
                    <div className="notif-desc">Inverter communication lost. Auto-retry in 30s.</div>
                    <div className="notif-time">8 minutes ago</div>
                  </div>
                  <div className="notif-dot" />
                </div>
                <div className="notification-item unread">
                  <div className="notif-icon notif-icon-offline">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="1" y1="1" x2="23" y2="23"/><path d="M16.72 11.06A10.94 10.94 0 0119 12.55"/><path d="M5 12.55a10.94 10.94 0 015.17-2.39"/><path d="M10.71 5.05A16 16 0 0122.56 9"/><path d="M1.42 9a15.91 15.91 0 014.7-2.88"/><path d="M8.53 16.11a6 6 0 016.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>
                  </div>
                  <div className="notif-content">
                    <div className="notif-title">Offline: ENERGIA-TRIMITRA41</div>
                    <div className="notif-desc">Station went offline. Last seen 15 min ago.</div>
                    <div className="notif-time">15 minutes ago</div>
                  </div>
                  <div className="notif-dot" />
                </div>
                <div className="notification-item unread">
                  <div className="notif-icon notif-icon-success">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                  </div>
                  <div className="notif-content">
                    <div className="notif-title">System Update Deployed</div>
                    <div className="notif-desc">Firmware v1.2.4 applied to 12 stations.</div>
                    <div className="notif-time">1 hour ago</div>
                  </div>
                  <div className="notif-dot" />
                </div>
                <div className="notification-item unread">
                  <div className="notif-icon notif-icon-info">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
                  </div>
                  <div className="notif-content">
                    <div className="notif-title">Efficiency Report Ready</div>
                    <div className="notif-desc">Weekly efficiency report for all stations is available.</div>
                    <div className="notif-time">3 hours ago</div>
                  </div>
                  <div className="notif-dot" />
                </div>
                <div className="notification-item">
                  <div className="notif-icon notif-icon-success">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                  </div>
                  <div className="notif-content">
                    <div className="notif-title">Maintenance Complete</div>
                    <div className="notif-desc">ENERGIA-TRIMITRA15 back online after scheduled maintenance.</div>
                    <div className="notif-time">Yesterday</div>
                  </div>
                </div>
                <div className="notification-item">
                  <div className="notif-icon notif-icon-info">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
                  </div>
                  <div className="notif-content">
                    <div className="notif-title">New Device Registered</div>
                    <div className="notif-desc">Battery unit BT-0048 added to ENERGIA-TRIMITRA32.</div>
                    <div className="notif-time">2 days ago</div>
                  </div>
                </div>
              </div>
              <div className="notif-footer">
                <button className="notif-footer-btn">Mark all as read</button>
                <button className="notif-footer-btn">View all</button>
              </div>
            </div>
          )}
        </div>

        {/* Search Dropdown */}
        <div className="header-dropdown-container">
          <button className="header-icon-btn" title="Search" onClick={() => toggleDropdown('search')}>
            <SearchIcon />
          </button>
          {openDropdown === 'search' && (
            <div className="header-dropdown-menu">
              <div className="search-input-wrapper">
                <input type="text" placeholder="Search devices, stations..." autoFocus />
              </div>
            </div>
          )}
        </div>

        <button className="header-icon-btn" title="Fullscreen" onClick={toggleFullscreen}>
          {isFullscreen ? <ExitFullscreenIcon /> : <FullscreenIcon />}
        </button>

        {/* User profile Dropdown */}
        <div className="header-dropdown-container">
          <div className="header-user" onClick={() => toggleDropdown('user')}>
            <div className="user-avatar">BI</div>
            <span className="user-name">Bima Indrajaya</span>
            <ChevronDown />
          </div>
          {openDropdown === 'user' && (
            <div className="header-dropdown-menu">
              <button className="dropdown-item">My Profile</button>
              <button className="dropdown-item">Account Settings</button>
              <div className="dropdown-divider" />
              <button className="dropdown-item" style={{ color: 'var(--accent-red)' }}>Log Out</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
