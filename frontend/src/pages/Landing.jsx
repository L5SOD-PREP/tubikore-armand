/**
 * Landing Page
 * Simple, short welcome page
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Gauge, LogIn, Car } from 'lucide-react';

const Landing = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="landing-page">
      {/* Navigation */}
      <nav className="landing-nav scrolled">
        <div className="landing-nav-inner">
          <div className="landing-logo">
            <Car size={24} className="text-gold" />
            <div className="logo-text">
              <h5 className="mb-0">SwiftWheels</h5>
              <small>PMS</small>
            </div>
          </div>
          <div className="landing-nav-links">
            {isAuthenticated ? (
              <Link to="/dashboard" className="btn btn-primary btn-sm px-4">
                <Gauge size={16} className="me-2" />Dashboard
              </Link>
            ) : (
              <Link to="/login" className="btn btn-primary btn-sm px-4">
                <LogIn size={16} className="me-2" />Sign In
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Simple Hero */}
      <section className="hero-simple">
        <div className="hero-simple-content">
          <h1 className="hero-simple-title">
            Promotion & Marketing <span className="text-gradient">Subsystem</span>
          </h1>
          <p className="hero-simple-subtitle">
            Streamline vehicle promotions, customer management, and marketing analytics — all in one place.
          </p>
          <div className="hero-actions">
            {isAuthenticated ? (
              <Link to="/dashboard" className="btn btn-primary btn-lg px-5">
                <Gauge size={20} className="me-2" /> Go to Dashboard
              </Link>
            ) : (
              <Link to="/login" className="btn btn-primary btn-lg px-5">
                <LogIn size={20} className="me-2" /> Get Started
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="landing-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <Car size={16} className="text-gold me-1" />
            <strong>SwiftWheels Enterprises</strong>
            <span className="text-muted">PMS</span>
          </div>
          <p>&copy; {new Date().getFullYear()} SwiftWheels Enterprises. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
