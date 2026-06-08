/**
 * Promotion Vehicle Management Page
 * CRUD operations for promotion-vehicle assignments
 */

import React, { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import { Plus, Link2, Pencil, Trash, Check, CheckCircle, AlertCircle, Filter, XCircle } from 'lucide-react';

const PromotionVehicles = () => {
  const [assignments, setAssignments] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [promotions, setPromotions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [performanceFilter, setPerformanceFilter] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [editingAssignment, setEditingAssignment] = useState(null);
  const [formData, setFormData] = useState({
    promotion_id: '',
    plate_number: '',
    performance: ''
  });
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
  };

  const fetchAssignments = useCallback(async () => {
    try {
      const params = new URLSearchParams({ page, limit: '10' });
      if (performanceFilter) params.append('performance', performanceFilter);
      const response = await api.get(`/promotion-vehicles?${params}`);
      if (response.data.success) {
        setAssignments(response.data.assignments);
        setTotalPages(response.data.totalPages);
        setTotal(response.data.total);
      }
    } catch (err) {
      showToast('Failed to fetch assignments', 'danger');
    } finally {
      setLoading(false);
    }
  }, [page, performanceFilter]);

  const fetchDropdownData = async () => {
    try {
      const [vehRes, promRes] = await Promise.all([
        api.get('/vehicles/all'),
        api.get('/promotions/all')
      ]);
      if (vehRes.data.success) setVehicles(vehRes.data.data);
      if (promRes.data.success) setPromotions(promRes.data.data);
    } catch (err) {
      console.error('Failed to load dropdown data:', err);
    }
  };

  useEffect(() => {
    fetchAssignments();
  }, [fetchAssignments]);

  const openAddModal = async () => {
    setEditingAssignment(null);
    setFormData({ promotion_id: '', plate_number: '', performance: '' });
    await fetchDropdownData();
    setShowModal(true);
  };

  const openEditModal = async (assignment) => {
    setEditingAssignment(assignment);
    setFormData({
      promotion_id: assignment.PromotionID,
      plate_number: assignment.Plate_Number,
      performance: assignment.Performance || ''
    });
    await fetchDropdownData();
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingAssignment) {
        await api.put(`/promotion-vehicles/${editingAssignment.PromotionVehicleID}`, formData);
        showToast('Assignment updated successfully');
      } else {
        await api.post('/promotion-vehicles', formData);
        showToast('Assignment created successfully');
      }
      setShowModal(false);
      fetchAssignments();
    } catch (err) {
      showToast(err.response?.data?.message || 'Operation failed', 'danger');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this assignment?')) return;
    try {
      await api.delete(`/promotion-vehicles/${id}`);
      showToast('Assignment deleted successfully');
      fetchAssignments();
    } catch (err) {
      showToast('Failed to delete assignment', 'danger');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const performanceBadge = (perf) => {
    const colors = {
      Excellent: 'bg-success',
      'Very Good': 'bg-info',
      Good: 'bg-primary',
      Average: 'bg-warning',
      Poor: 'bg-danger'
    };
    return perf ? <span className={`badge ${colors[perf] || 'bg-secondary'}`}>{perf}</span> : <span className="text-muted">—</span>;
  };

  return (
    <div className="page-container">
      <div className="page-header d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="mb-1">Promotion Vehicle Management</h4>
          <p className="text-muted mb-0">Assign promotions to vehicles and track performance</p>
        </div>
        <button className="btn btn-primary" onClick={openAddModal}>
          <Plus size={16} className="me-1" /> New Assignment
        </button>
      </div>

      {/* Performance Filter */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body py-3">
          <div className="row g-2 align-items-center">
            <div className="col-6 col-md-3">
              <select className="form-select" value={performanceFilter} onChange={e => { setPerformanceFilter(e.target.value); setPage(1); }}>
                <option value="">All Performance</option>
                <option value="Excellent">Excellent</option>
                <option value="Very Good">Very Good</option>
                <option value="Good">Good</option>
                <option value="Average">Average</option>
                <option value="Poor">Poor</option>
              </select>
            </div>
            <div className="col-3 col-md-2">
              <button className="btn btn-primary w-100" onClick={() => fetchAssignments()}>
                <Filter size={14} className="me-1" /> Filter
              </button>
            </div>
            <div className="col-3 col-md-2">
              <button className="btn btn-outline-secondary w-100" onClick={() => { setPerformanceFilter(''); setPage(1); }}>
                <XCircle size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-body p-0">
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status"><span className="visually-hidden">Loading...</span></div>
            </div>
          ) : assignments.length === 0 ? (
            <div className="text-center py-5">
              <Link2 size={48} className="text-muted" />
              <p className="mt-3 text-muted">No assignments found</p>
            </div>
          ) : (
            <>
              <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>#</th>
                      <th>Promotion</th>
                      <th>Vehicle</th>
                      <th>Brand</th>
                      <th>Model</th>
                      <th>Discount</th>
                      <th>Performance</th>
                      <th className="text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {assignments.map((a) => (
                      <tr key={a.PromotionVehicleID}>
                        <td>{a.PromotionVehicleID}</td>
                        <td><strong>{a.PromotionTitle}</strong></td>
                        <td><code>{a.Plate_Number}</code></td>
                        <td>{a.Brand}</td>
                        <td>{a.Model}</td>
                        <td>{a.Discount_Type} - {a.Discount_Value}</td>
                        <td>{performanceBadge(a.Performance)}</td>
                        <td className="text-center">
                          <button className="btn btn-sm btn-outline-primary me-1" onClick={() => openEditModal(a)} title="Edit">
                            <Pencil size={14} />
                          </button>
                          <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(a.PromotionVehicleID)} title="Delete">
                            <Trash size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="d-flex justify-content-between align-items-center p-3 border-top">
                <small className="text-muted">Showing {assignments.length} of {total} assignments</small>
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
                  <Link2 size={18} className="me-2" />
                  {editingAssignment ? 'Edit Assignment' : 'New Promotion-Vehicle Assignment'}
                </h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setShowModal(false)}></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  <div className="row g-3">
                    <div className="col-12">
                      <label className="form-label">Promotion</label>
                      <select className="form-select" name="promotion_id" value={formData.promotion_id}
                        onChange={handleChange} required>
                        <option value="">Select promotion...</option>
                        {promotions.map(p => (
                          <option key={p.PromotionID} value={p.PromotionID}>
                            {p.Title} ({p.Discount_Type} - {p.Discount_Value})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="col-12">
                      <label className="form-label">Vehicle</label>
                      <select className="form-select" name="plate_number" value={formData.plate_number}
                        onChange={handleChange} required>
                        <option value="">Select vehicle...</option>
                        {vehicles.map(v => (
                          <option key={v.Plate_Number} value={v.Plate_Number}>
                            {v.Plate_Number} - {v.Brand} {v.Model} ({v.Year})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="col-12">
                      <label className="form-label">Performance</label>
                      <select className="form-select" name="performance" value={formData.performance}
                        onChange={handleChange}>
                        <option value="">Select performance...</option>
                        <option value="Excellent">Excellent</option>
                        <option value="Very Good">Very Good</option>
                        <option value="Good">Good</option>
                        <option value="Average">Average</option>
                        <option value="Poor">Poor</option>
                      </select>
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary">
                    {editingAssignment ? <Check size={16} className="me-1" /> : <Plus size={16} className="me-1" />}
                    {editingAssignment ? 'Update' : 'Create'}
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

export default PromotionVehicles;
