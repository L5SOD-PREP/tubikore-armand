/**
 * Sidebar Navigation Component
 * Professional sidebar with navigation links and active state
 */

import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Gauge, Truck, Users, Megaphone, Link2, BarChart3, Car } from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
  const { user } = useAuth();

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: Gauge },
    { path: '/vehicles', label: 'Vehicles', icon: Truck },
    { path: '/customers', label: 'Customers', icon: Users },
    { path: '/promotions', label: 'Promotions', icon: Megaphone },
    { path: '/promotion-vehicles', label: 'Promotion Vehicles', icon: Link2 },
    { path: '/reports', label: 'Reports', icon: BarChart3 }
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div className="sidebar-overlay" onClick={onClose}></div>
      )}

      <nav className={`sidebar ${isOpen ? 'show' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <Car size={24} className="text-gold" />
            <div className="logo-text">
              <h5 className="mb-0">SwiftWheels</h5>
              <small>PMS</small>
            </div>
          </div>
        </div>

        <div className="sidebar-user">
          <div className="user-avatar">
            {user?.UserName?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div className="user-info">
            <span className="user-name">{user?.UserName || 'User'}</span>
            <span className="user-role">{user?.Role || 'Staff'}</span>
          </div>
        </div>

        <ul className="sidebar-nav">
          <li className="nav-section">
            <span className="nav-section-title">Main Menu</span>
          </li>
          {navItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <li className="nav-item" key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  onClick={onClose}
                >
                  <IconComponent size={18} />
                  <span>{item.label}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>

        <div className="sidebar-footer">
          <small className="text-muted">© 2024 SwiftWheels</small>
        </div>
      </nav>
    </>
  );
};

export default Sidebar;
