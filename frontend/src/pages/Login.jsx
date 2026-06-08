/**
 * Login Page
 * Handles user authentication with session-based login
 */

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { AlertTriangle, User, Lock, LogIn, ArrowLeft, Shield, Car } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const { login, isAuthenticated, loading, error, clearError } = useAuth();

  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loginError, setLoginError] = useState('');

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    if (error) {
      setLoginError(error);
      clearError();
    }
  }, [error, clearError]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (loginError) setLoginError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.username || !formData.password) {
      setLoginError('Please enter both username and password');
      return;
    }

    setIsSubmitting(true);
    setLoginError('');

    const result = await login(formData.username, formData.password);
    setIsSubmitting(false);

    if (result.success) {
      navigate('/dashboard', { replace: true });
    } else {
      setLoginError(result.message || 'Login failed. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <div className="login-logo">
              <Car size={48} className="text-gold" />
            </div>
            <h3 className="mt-3 mb-1">SwiftWheels PMS</h3>
            <p className="text-muted">Promotion & Marketing Subsystem</p>
          </div>

          <div className="login-body">
            {loginError && (
              <div className="alert alert-danger d-flex align-items-center" role="alert">
                <AlertTriangle size={18} className="me-2" />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="username" className="form-label">Username</label>
                <div className="input-group">
                  <span className="input-group-text">
                    <User size={16} />
                  </span>
                  <input
                    type="text"
                    className="form-control"
                    id="username"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Enter your username"
                    autoFocus
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              <div className="mb-4">
                <label htmlFor="password" className="form-label">Password</label>
                <div className="input-group">
                  <span className="input-group-text">
                    <Lock size={16} />
                  </span>
                  <input
                    type="password"
                    className="form-control"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary w-100 btn-lg"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                    Signing in...
                  </>
                ) : (
                  <>
                    <LogIn size={18} className="me-2" />
                    Sign In
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="login-footer d-flex justify-content-between align-items-center">
            <Link to="/" className="text-decoration-none text-muted small">
              <ArrowLeft size={14} className="me-1" />
              Back to Home
            </Link>
            <small className="text-muted">
              <Shield size={14} className="me-1" />
              Secured
            </small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
