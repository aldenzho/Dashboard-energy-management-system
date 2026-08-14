import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar/Sidebar';
import Header from './components/Header/Header';
import Home from './pages/Home';
import PowerStationList from './pages/PowerStationList';
import DeviceCenter from './pages/DeviceCenter';
import PermissionManagement from './pages/PermissionManagement';
import './styles/globals.css';
import './App.css';

/**
 * App — Root component.
 *
 * Layout architecture:
 *   ┌──────────┬──────────────────────────────┐
 *   │          │ Header                        │
 *   │ Sidebar  ├──────────────────────────────┤
 *   │          │ Page Content (routes)         │
 *   └──────────┴──────────────────────────────┘
 *
 * Adding a new page:
 *   1. Create a file in src/pages/
 *   2. Add a <Route> below
 *   3. Add nav item to Sidebar.jsx NAV_ITEMS
 */
export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        {/* Left sidebar — independent component */}
        <Sidebar />

        {/* Main content area */}
        <div className="main-area">
          {/* Top header — independent component */}
          <Header />

          {/* Routed page content */}
          <main className="page-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/stations" element={<PowerStationList />} />
              <Route path="/devices" element={<Navigate to="/devices/battery" replace />} />
              <Route path="/devices/:type" element={<DeviceCenter />} />
              <Route path="/permissions" element={<Navigate to="/permissions/users" replace />} />
              <Route path="/permissions/:sub" element={<PermissionManagement />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}
