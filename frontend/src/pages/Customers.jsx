/**
 * Customer Management Page
 * Full CRUD operations with search
 */

import React, { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import { Plus, Search, XCircle, Users, Pencil, Trash, Check, CheckCircle, AlertCircle, User, Filter } from 'lucide-react';

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone_number: '',
    status: 'Active'
  });
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
  };

  const fetchCustomers = useCallback(async () => {
    try {
      const params = new URLSearchParams({ search, page, limit: '10' });
      if (statusFilter) params.append('status', statusFilter);
      const response = await api.get(`/customers?${params}`);
      if (response.data.success) {
        setCustomers(response.data.customers);
        setTotalPages(response.data.totalPages);
        setTotal(response.data.total);
      }
    } catch (err) {
      showToast('Failed to fetch customers', 'danger');
    } finally {
      setLoading(false);
    }
  }, [search, page, statusFilter]);

  useEffect(() => {
    fetchCustomers();
  }, [fetchCustomers]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
  };

  const openAddModal = () => {
    setEditingCustomer(null);
    setFormData({ first_name: '', last_name: '', email: '', phone_number: '', status: 'Active' });
    setShowModal(true);
  };

  const openEditModal = (customer) => {
    setEditingCustomer(customer);
    setFormData({
      first_name: customer.FirstName,
      last_name: customer.LastName,
      email: customer.Email,
      phone_number: customer.PhoneNumber,
      status: customer.Status
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Client-side email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      showToast('Please enter a valid email address', 'danger');
      return;
    }

    // Client-side phone validation
    const phoneDigits = formData.phone_number.replace(/\D/g, '');
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      showToast('Phone number must have 10-15 digits', 'danger');
      return;
    }

    // Client-side name length validation
    if (formData.first_name.length < 2 || formData.first_name.length > 50) {
      showToast('First name must be between 2 and 50 characters', 'danger');
      return;
    }
    if (formData.last_name.length < 2 || formData.last_name.length > 50) {
      showToast('Last name must be between 2 and 50 characters', 'danger');
      return;
    }

    try {
      if (editingCustomer) {
        await api.put(`/customers/${editingCustomer.CustomerID}`, formData);
        showToast('Customer updated successfully');
      } else {
        await api.post('/customers', formData);
        showToast('Customer created successfully');
      }
      setShowModal(false);
      fetchCustomers();
    } catch (err) {
      showToast(err.response?.data?.message || 'Operation failed', 'danger');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this customer?')) return;
    try {
      await api.delete(`/customers/${id}`);
      showToast('Customer deleted successfully');
      fetchCustomers();
    } catch (err) {
      showToast('Failed to delete customer', 'danger');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const statusBadge = (status) => {
    const map = { Active: 'bg-success', Inactive: 'bg-secondary', Blocked: 'bg-danger' };
    return <span className={`badge ${map[status] || 'bg-secondary'}`}>{status}</span>;
  };

  return (
    <div className="page-container">
      <div className="page-header d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="mb-1">Customer Management</h4>
          <p className="text-muted mb-0">Manage your customer database</p>
        </div>
        <button className="btn btn-primary" onClick={openAddModal}>
          <Plus size={16} className="me-1" /> Add Customer
        </button>
      </div>

      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <form onSubmit={handleSearch} className="row g-2 align-items-center">
            <div className="col-12 col-md-5">
              <div className="input-group">
                <span className="input-group-text bg-white"><Search size={16} /></span>
                <input type="text" className="form-control" placeholder="Search by name, email, or phone..."
                  value={search} onChange={(e) => setSearch(e.target.value)} />
              </div>
            </div>
            <div className="col-6 col-md-3">
              <select className="form-select" value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setPage(1); }}>
                <option value="">All Statuses</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Blocked">Blocked</option>
              </select>
            </div>
            <div className="col-3 col-md-2">
              <button type="submit" className="btn btn-primary w-100">
                <Filter size={14} className="me-1" /> Go
              </button>
            </div>
            <div className="col-3 col-md-2">
              <button type="button" className="btn btn-outline-secondary w-100"
                onClick={() => { setSearch(''); setStatusFilter(''); setPage(1); }}>
                <XCircle size={14} />
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-body p-0">
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status"><span className="visually-hidden">Loading...</span></div>
            </div>
          ) : customers.length === 0 ? (
            <div className="text-center py-5">
              <Users size={48} className="text-muted" />
              <p className="mt-3 text-muted">No customers found</p>
            </div>
          ) : (
            <>
              <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>#</th>
                      <th>First Name</th>
                      <th>Last Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Status</th>
                      <th>Registered By</th>
                      <th>Created</th>
                      <th className="text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {customers.map((customer) => (
                      <tr key={customer.CustomerID}>
                        <td>{customer.CustomerID}</td>
                        <td>{customer.FirstName}</td>
                        <td>{customer.LastName}</td>
                        <td><a href={`mailto:${customer.Email}`} className="text-decoration-none">{customer.Email}</a></td>
                        <td>{customer.PhoneNumber}</td>
                        <td>{statusBadge(customer.Status)}</td>
                        <td><small className="text-muted">{customer.RegisteredBy}</small></td>
                        <td><small className="text-muted">{new Date(customer.CreatedAt).toLocaleDateString()}</small></td>
                        <td className="text-center">
                          <button className="btn btn-sm btn-outline-primary me-1" onClick={() => openEditModal(customer)} title="Edit">
                            <Pencil size={14} />
                          </button>
                          <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(customer.CustomerID)} title="Delete">
                            <Trash size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="d-flex justify-content-between align-items-center p-3 border-top">
                <small className="text-muted">Showing {customers.length} of {total} customers</small>
                <nav>
                  <ul className="pagination pagination-sm mb-0">
                    <li className={`page-item ${page <= 1 ? 'disabled' : ''}`}>
                      <button className="page-link" onClick={() => setPage(p => Math.max(1, p - 1))}>Previous</button>
                    </li>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                      <li key={p} className={`page-item ${page === p ? 'active' : ''}`}>
                        <button className="page-link" onClick={() => setPage(p)}>{p}</button>
                      </li>
                    ))}
                    <li className={`page-item ${page >= totalPages ? 'disabled' : ''}`}>
                      <button className="page-link" onClick={() => setPage(p => Math.min(totalPages, p + 1))}>Next</button>
                    </li>
                  </ul>
                </nav>
              </div>
            </>
          )}
        </div>
      </div>

      {showModal && (
        <div className="modal d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header bg-primary text-white">
                <h5 className="modal-title">
                  <User size={18} className="me-2" />
                  {editingCustomer ? 'Edit Customer' : 'Add New Customer'}
                </h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setShowModal(false)}></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label">First Name</label>
                      <input type="text" className="form-control" name="first_name" value={formData.first_name}
                        onChange={handleChange} required placeholder="First name" />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Last Name</label>
                      <input type="text" className="form-control" name="last_name" value={formData.last_name}
                        onChange={handleChange} required placeholder="Last name" />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Email</label>
                      <input type="email" className="form-control" name="email" value={formData.email}
                        onChange={handleChange} required placeholder="email@example.com" />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Phone Number</label>
                      <input type="text" className="form-control" name="phone_number" value={formData.phone_number}
                        onChange={handleChange} required placeholder="e.g., 09171234567" />
                    </div>
                    <div className="col-md-12">
                      <label className="form-label">Status</label>
                      <select className="form-select" name="status" value={formData.status} onChange={handleChange}>
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                        <option value="Blocked">Blocked</option>
                      </select>
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary">
                    {editingCustomer ? <Check size={16} className="me-1" /> : <Plus size={16} className="me-1" />}
                    {editingCustomer ? 'Update' : 'Create'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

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

export default Customers;
