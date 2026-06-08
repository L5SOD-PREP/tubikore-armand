/**
 * Top Navbar Component
 * Displays branding, mobile toggle, and logout button
 */

import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Menu, UserCircle, LogOut } from 'lucide-react';

const Navbar = ({ onToggleSidebar }) => {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    window.location.href = '/login';
  };

  return (
    <nav className="top-navbar">
      <div className="navbar-left">
        <button className="btn btn-link navbar-toggler" onClick={onToggleSidebar}>
          <Menu size={24} />
        </button>
        <h5 className="navbar-brand mb-0">Promotion & Marketing Subsystem</h5>
      </div>

      <div className="navbar-right">
        <div className="navbar-user-dropdown dropdown">
          <button
            className="btn btn-link dropdown-toggle text-decoration-none"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            <UserCircle size={18} className="me-1" />
            {user?.UserName || 'User'}
          </button>
          <ul className="dropdown-menu dropdown-menu-end">
            <li>
              <span className="dropdown-item-text">
                <small className="text-muted">Signed in as</small><br />
                <strong>{user?.UserName}</strong>
                <br />
                <span className="badge bg-primary mt-1">{user?.Role}</span>
              </span>
            </li>
            <li><hr className="dropdown-divider" /></li>
            <li>
              <button className="dropdown-item text-danger" onClick={handleLogout}>
                <LogOut size={16} className="me-2" />
                Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
