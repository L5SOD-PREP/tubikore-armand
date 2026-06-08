/**
 * Dashboard Page
 * Displays summary statistics and quick overview
 */

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import {
  Truck, Users, Megaphone, Zap, RefreshCw, AlertTriangle,
  Info, Settings, PlusCircle, UserPlus, BarChart3, CheckCircle, AlertCircle
} from 'lucide-react';

const Dashboard = () => {
  const [summary, setSummary] = useState({
    totalVehicles: 0,
    totalCustomers: 0,
    totalPromotions: 0,
    activePromotions: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  const fetchSummary = async () => {
    try {
      const response = await api.get('/reports/summary');
      if (response.data.success) {
        setSummary(response.data.data);
        showToast('Dashboard refreshed successfully');
      }
    } catch (err) {
      setError('Failed to load dashboard data');
      showToast('Failed to load dashboard data', 'danger');
      console.error('Dashboard error:', err);
    } finally {
      setLoading(false);
    }
  };

  const dashboardCards = [
    {
      title: 'Total Vehicles',
      value: summary.totalVehicles,
      icon: Truck,
      color: '#D4AF37',
      bgColor: '#F7E8B0'
    },
    {
      title: 'Total Customers',
      value: summary.totalCustomers,
      icon: Users,
      color: '#B8960F',
      bgColor: '#F7E8B0'
    },
    {
      title: 'Total Promotions',
      value: summary.totalPromotions,
      icon: Megaphone,
      color: '#C5A028',
      bgColor: '#F7E8B0'
    },
    {
      title: 'Active Promotions',
      value: summary.activePromotions,
      icon: Zap,
      color: '#A07A00',
      bgColor: '#F7E8B0'
    }
  ];

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="page-header d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="mb-1">Dashboard</h4>
          <p className="text-muted mb-0">Welcome to SwiftWheels Promotion & Marketing Subsystem</p>
        </div>
        <button className="btn btn-outline-primary btn-sm" onClick={fetchSummary}>
          <RefreshCw size={14} className="me-1" /> Refresh
        </button>
      </div>

      {error && (
        <div className="alert alert-warning d-flex align-items-center" role="alert">
          <AlertTriangle size={18} className="me-2" />
          {error}
        </div>
      )}

      <div className="row g-4 mb-4">
        {dashboardCards.map((card, index) => {
          const IconComponent = card.icon;
          return (
            <div className="col-12 col-sm-6 col-xl-3" key={index}>
              <div className="dashboard-card">
                <div className="card-content">
                  <div className="card-icon" style={{ backgroundColor: card.bgColor }}>
                    <IconComponent size={24} style={{ color: card.color }} />
                  </div>
                  <div className="card-info">
                    <span className="card-label">{card.title}</span>
                    <span className="card-value">{card.value}</span>
                  </div>
                </div>
                <div className="card-footer-bar" style={{ backgroundColor: card.color }}></div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="row g-4">
        <div className="col-12 col-lg-8">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white border-bottom">
              <h6 className="mb-0">
                <Info size={16} className="me-2 text-primary" />
                System Overview
              </h6>
            </div>
            <div className="card-body">
              <p className="text-muted mb-3">
                The Promotion and Marketing Subsystem (PMS) helps SwiftWheels Enterprises manage
                vehicles, customers, promotions, and track marketing performance.
              </p>
              <div className="row g-3">
                <div className="col-6 col-md-3">
                  <div className="text-center p-3 bg-light rounded-3">
                    <Truck size={32} className="text-primary mb-2 d-block mx-auto" />
                    <small className="text-muted d-block">Vehicles</small>
                    <strong>{summary.totalVehicles}</strong>
                  </div>
                </div>
                <div className="col-6 col-md-3">
                  <div className="text-center p-3 bg-light rounded-3">
                    <Users size={32} className="text-gold-dark mb-2 d-block mx-auto" />
                    <small className="text-muted d-block">Customers</small>
                    <strong>{summary.totalCustomers}</strong>
                  </div>
                </div>
                <div className="col-6 col-md-3">
                  <div className="text-center p-3 bg-light rounded-3">
                    <Megaphone size={32} className="text-gold mb-2 d-block mx-auto" />
                    <small className="text-muted d-block">Promotions</small>
                    <strong>{summary.totalPromotions}</strong>
                  </div>
                </div>
                <div className="col-6 col-md-3">
                  <div className="text-center p-3 bg-light rounded-3">
                    <Zap size={32} className="text-gold-dark mb-2 d-block mx-auto" />
                    <small className="text-muted d-block">Active</small>
                    <strong>{summary.activePromotions}</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-4">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white border-bottom">
              <h6 className="mb-0">
                <Settings size={16} className="me-2 text-secondary" />
                Quick Actions
              </h6>
            </div>
            <div className="card-body">
              <div className="d-grid gap-2">
                <Link to="/vehicles" className="btn btn-outline-primary text-start">
                  <PlusCircle size={16} className="me-2" />
                  Add Vehicle
                </Link>
                <Link to="/customers" className="btn btn-outline-primary text-start">
                  <UserPlus size={16} className="me-2" />
                  Add Customer
                </Link>
                <Link to="/promotions" className="btn btn-outline-primary text-start">
                  <Megaphone size={16} className="me-2" />
                  Create Promotion
                </Link>
                <Link to="/reports" className="btn btn-outline-primary text-start">
                  <BarChart3 size={16} className="me-2" />
                  View Reports
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      {toast.show && (
        <div className="position-fixed bottom-0 end-0 p-3" style={{ zIndex: 9999 }}>
          <div className={`toast show align-items-center text-white bg-${toast.type} border-0`}>
            <div className="d-flex">
              <div className="toast-body">
                {toast.type === 'success' ? <CheckCircle size={16} className="me-2" /> : <AlertCircle size={16} className="me-2" />}
                {toast.message}
              </div>
              <button type="button" className="btn-close btn-close-white me-2 m-auto" onClick={() => setToast({ ...toast, show: false })}></button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
