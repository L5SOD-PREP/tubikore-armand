/**
 * Promotion Management Page
 * Full CRUD operations with search
 */

import React, { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import { Plus, Search, XCircle, Megaphone, Pencil, Trash, Check, CheckCircle, AlertCircle, Filter } from 'lucide-react';

const Promotions = () => {
  const [promotions, setPromotions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [discountTypeFilter, setDiscountTypeFilter] = useState('');
  const [promoStatusFilter, setPromoStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [editingPromotion, setEditingPromotion] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    discount_type: 'PERCENTAGE',
    discount_value: '',
    start_date: '',
    end_date: '',
    status: 'Active'
  });
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
  };

  const fetchPromotions = useCallback(async () => {
    try {
      const params = new URLSearchParams({ search, page, limit: '10' });
      if (discountTypeFilter) params.append('discount_type', discountTypeFilter);
      if (promoStatusFilter) params.append('promo_status', promoStatusFilter);
      const response = await api.get(`/promotions?${params}`);
      if (response.data.success) {
        setPromotions(response.data.promotions);
        setTotalPages(response.data.totalPages);
        setTotal(response.data.total);
      }
    } catch (err) {
      showToast('Failed to fetch promotions', 'danger');
    } finally {
      setLoading(false);
    }
  }, [search, page, discountTypeFilter, promoStatusFilter]);

  useEffect(() => {
    fetchPromotions();
  }, [fetchPromotions]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
  };

  const openAddModal = () => {
    setEditingPromotion(null);
    setFormData({
      title: '', description: '', discount_type: 'PERCENTAGE',
      discount_value: '', start_date: '', end_date: '', status: 'Active'
    });
    setShowModal(true);
  };

  const openEditModal = (promotion) => {
    setEditingPromotion(promotion);
    setFormData({
      title: promotion.Title,
      description: promotion.Description || '',
      discount_type: promotion.Discount_Type,
      discount_value: promotion.Discount_Value,
      start_date: new Date(promotion.Start_Date).toISOString().split('T')[0],
      end_date: new Date(promotion.End_Date).toISOString().split('T')[0],
      status: promotion.Status
    });
    setShowModal(true);
  };

  // Get today's date in YYYY-MM-DD format for min attribute
  const getTodayString = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Client-side date validation
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = new Date(formData.start_date);
    const end = new Date(formData.end_date);

    if (start < today) {
      showToast('Start date cannot be in the past', 'danger');
      return;
    }
    if (end < today) {
      showToast('End date cannot be in the past', 'danger');
      return;
    }
    if (end < start) {
      showToast('End date must be after or equal to start date', 'danger');
      return;
    }

    try {
      if (editingPromotion) {
        await api.put(`/promotions/${editingPromotion.PromotionID}`, formData);
        showToast('Promotion updated successfully');
      } else {
        await api.post('/promotions', formData);
        showToast('Promotion created successfully');
      }
      setShowModal(false);
      fetchPromotions();
    } catch (err) {
      showToast(err.response?.data?.message || 'Operation failed', 'danger');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this promotion?')) return;
    try {
      await api.delete(`/promotions/${id}`);
      showToast('Promotion deleted successfully');
      fetchPromotions();
    } catch (err) {
      showToast('Failed to delete promotion', 'danger');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const discountTypes = ['FREE', 'PERCENTAGE', 'FLAT_RATE', 'CASHBACK', 'BUY_ONE_GET_ONE', 'BUNDLE', 'AMOUNT'];

  const discountBadge = (type) => {
    const colors = {
      FREE: 'bg-success',
      PERCENTAGE: 'bg-primary',
      FLAT_RATE: 'bg-info',
      CASHBACK: 'bg-warning',
      BUY_ONE_GET_ONE: 'bg-danger',
      BUNDLE: 'bg-secondary',
      AMOUNT: 'bg-dark'
    };
    return <span className={`badge ${colors[type] || 'bg-secondary'}`}>{type}</span>;
  };

  const statusBadge = (status) => {
    return <span className={`badge ${status === 'Active' ? 'bg-success' : 'bg-secondary'}`}>{status}</span>;
  };

  const formatDate = (date) => new Date(date).toLocaleDateString();

  return (
    <div className="page-container">
      <div className="page-header d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="mb-1">Promotion Management</h4>
          <p className="text-muted mb-0">Create and manage marketing promotions</p>
        </div>
        <button className="btn btn-primary" onClick={openAddModal}>
          <Plus size={16} className="me-1" /> Add Promotion
        </button>
      </div>

      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <form onSubmit={handleSearch} className="row g-2 align-items-center">
            <div className="col-12 col-md-4">
              <div className="input-group">
                <span className="input-group-text bg-white"><Search size={16} /></span>
                <input type="text" className="form-control" placeholder="Search by title, description..."
                  value={search} onChange={(e) => setSearch(e.target.value)} />
              </div>
            </div>
            <div className="col-6 col-md-2">
              <select className="form-select" value={discountTypeFilter} onChange={e => { setDiscountTypeFilter(e.target.value); setPage(1); }}>
                <option value="">All Types</option>
                <option value="FREE">FREE</option>
                <option value="PERCENTAGE">PERCENTAGE</option>
                <option value="FLAT_RATE">FLAT_RATE</option>
                <option value="CASHBACK">CASHBACK</option>
                <option value="BUY_ONE_GET_ONE">BUY_ONE_GET_ONE</option>
                <option value="BUNDLE">BUNDLE</option>
                <option value="AMOUNT">AMOUNT</option>
              </select>
            </div>
            <div className="col-6 col-md-2">
              <select className="form-select" value={promoStatusFilter} onChange={e => { setPromoStatusFilter(e.target.value); setPage(1); }}>
                <option value="">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
            <div className="col-4 col-md-2">
              <button type="submit" className="btn btn-primary w-100"><Filter size={14} className="me-1" /> Go</button>
            </div>
            <div className="col-4 col-md-2">
              <button type="button" className="btn btn-outline-secondary w-100"
                onClick={() => { setSearch(''); setDiscountTypeFilter(''); setPromoStatusFilter(''); setPage(1); }}>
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
          ) : promotions.length === 0 ? (
            <div className="text-center py-5">
              <Megaphone size={48} className="text-muted" />
              <p className="mt-3 text-muted">No promotions found</p>
            </div>
          ) : (
            <>
              <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>#</th>
                      <th>Title</th>
                      <th>Discount Type</th>
                      <th>Discount Value</th>
                      <th>Start Date</th>
                      <th>End Date</th>
                      <th>Status</th>
                      <th>Created By</th>
                      <th className="text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {promotions.map((promo) => (
                      <tr key={promo.PromotionID}>
                        <td>{promo.PromotionID}</td>
                        <td><strong>{promo.Title}</strong></td>
                        <td>{discountBadge(promo.Discount_Type)}</td>
                        <td>{promo.Discount_Value}</td>
                        <td><small>{formatDate(promo.Start_Date)}</small></td>
                        <td><small>{formatDate(promo.End_Date)}</small></td>
                        <td>{statusBadge(promo.Status)}</td>
                        <td><small className="text-muted">{promo.CreatedBy}</small></td>
                        <td className="text-center">
                          <button className="btn btn-sm btn-outline-primary me-1" onClick={() => openEditModal(promo)} title="Edit">
                            <Pencil size={14} />
                          </button>
                          <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(promo.PromotionID)} title="Delete">
                            <Trash size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="d-flex justify-content-between align-items-center p-3 border-top">
                <small className="text-muted">Showing {promotions.length} of {total} promotions</small>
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
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header bg-primary text-white">
                <h5 className="modal-title">
                  <Megaphone size={18} className="me-2" />
                  {editingPromotion ? 'Edit Promotion' : 'Add New Promotion'}
                </h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setShowModal(false)}></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  <div className="row g-3">
                    <div className="col-md-8">
                      <label className="form-label">Title</label>
                      <input type="text" className="form-control" name="title" value={formData.title}
                        onChange={handleChange} required placeholder="e.g., New Year Sale" />
                    </div>
                    <div className="col-md-4">
                      <label className="form-label">Status</label>
                      <select className="form-select" name="status" value={formData.status} onChange={handleChange}>
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                      </select>
                    </div>
                    <div className="col-12">
                      <label className="form-label">Description</label>
                      <textarea className="form-control" name="description" value={formData.description}
                        onChange={handleChange} rows="2" placeholder="Promotion description..."></textarea>
                    </div>
                    <div className="col-md-4">
                      <label className="form-label">Discount Type</label>
                      <select className="form-select" name="discount_type" value={formData.discount_type} onChange={handleChange}>
                        {discountTypes.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                    <div className="col-md-2">
                      <label className="form-label">Value</label>
                      <input type="number" className="form-control" name="discount_value" value={formData.discount_value}
                        onChange={handleChange} required min="0" step="0.01" />
                    </div>
                    <div className="col-md-3">
                      <label className="form-label">Start Date</label>
                      <input type="date" className="form-control" name="start_date" value={formData.start_date}
                        onChange={handleChange} required min={getTodayString()} />
                    </div>
                    <div className="col-md-3">
                      <label className="form-label">End Date</label>
                      <input type="date" className="form-control" name="end_date" value={formData.end_date}
                        onChange={handleChange} required min={getTodayString()} />
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary">
                    {editingPromotion ? <Check size={16} className="me-1" /> : <Plus size={16} className="me-1" />}
                    {editingPromotion ? 'Update' : 'Create'}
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

export default Promotions;
