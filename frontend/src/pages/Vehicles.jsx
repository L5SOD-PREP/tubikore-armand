/**
 * Vehicle Management Page
 * Full CRUD operations with search and pagination
 */

import React, { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import { Plus, Search, XCircle, Truck, Pencil, Trash, Check, CheckCircle, AlertCircle, Filter } from 'lucide-react';

const Vehicles = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [brandFilter, setBrandFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState(null);
  const [formData, setFormData] = useState({
    plate_number: '',
    brand: '',
    model: '',
    year: new Date().getFullYear(),
    vehicle_type: '',
    purchase_price: '',
    status: 'Available'
  });
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
  };

  const fetchVehicles = useCallback(async () => {
    try {
      const params = new URLSearchParams({ search, page, limit: '10' });
      if (brandFilter) params.append('brand', brandFilter);
      if (typeFilter) params.append('vehicle_type', typeFilter);
      if (statusFilter) params.append('status', statusFilter);
      const response = await api.get(`/vehicles?${params}`);
      if (response.data.success) {
        setVehicles(response.data.vehicles);
        setTotalPages(response.data.totalPages);
        setTotal(response.data.total);
      }
    } catch (err) {
      showToast('Failed to fetch vehicles', 'danger');
    } finally {
      setLoading(false);
    }
  }, [search, page, brandFilter, typeFilter, statusFilter]);

  useEffect(() => {
    fetchVehicles();
  }, [fetchVehicles]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    fetchVehicles();
  };

  const openAddModal = () => {
    setEditingVehicle(null);
    setFormData({
      plate_number: '',
      brand: '',
      model: '',
      year: new Date().getFullYear(),
      vehicle_type: '',
      purchase_price: '',
      status: 'Available'
    });
    setShowModal(true);
  };

  const openEditModal = (vehicle) => {
    setEditingVehicle(vehicle);
    setFormData({
      plate_number: vehicle.Plate_Number,
      brand: vehicle.Brand,
      model: vehicle.Model,
      year: vehicle.Year,
      vehicle_type: vehicle.Vehicle_Type,
      purchase_price: vehicle.Purchase_Price,
      status: vehicle.Status
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Client-side plate number validation
    const plateRegex = /^[A-Za-z]{2,4}[-]?\d{1,4}$/;
    if (!plateRegex.test(formData.plate_number.trim())) {
      showToast('Invalid plate number format (e.g., ABC-1234)', 'danger');
      return;
    }

    // Client-side year validation
    const currentYear = new Date().getFullYear();
    const yearNum = parseInt(formData.year);
    if (yearNum < 1990 || yearNum > currentYear + 1) {
      showToast(`Year must be between 1990 and ${currentYear + 1}`, 'danger');
      return;
    }

    // Client-side price validation
    if (parseFloat(formData.purchase_price) <= 0) {
      showToast('Purchase price must be greater than zero', 'danger');
      return;
    }

    try {
      if (editingVehicle) {
        const response = await api.put(`/vehicles/${editingVehicle.Plate_Number}`, formData);
        if (response.data.success) {
          showToast('Vehicle updated successfully');
        }
      } else {
        const response = await api.post('/vehicles', formData);
        if (response.data.success) {
          showToast('Vehicle created successfully');
        }
      }
      setShowModal(false);
      fetchVehicles();
    } catch (err) {
      const msg = err.response?.data?.message || 'Operation failed';
      showToast(msg, 'danger');
    }
  };

  const handleDelete = async (plateNumber) => {
    if (!window.confirm('Are you sure you want to delete this vehicle?')) return;
    try {
      const response = await api.delete(`/vehicles/${plateNumber}`);
      if (response.data.success) {
        showToast('Vehicle deleted successfully');
        fetchVehicles();
      }
    } catch (err) {
      showToast('Failed to delete vehicle', 'danger');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const vehicleTypes = ['Sedan', 'SUV', 'Pickup', 'Hatchback', 'Crossover', 'Van', 'Truck', 'Coupe', 'Convertible'];
  const statuses = ['Available', 'Rented', 'Maintenance', 'Sold'];

  return (
    <div className="page-container">
      <div className="page-header d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="mb-1">Vehicle Management</h4>
          <p className="text-muted mb-0">Manage your vehicle inventory</p>
        </div>
        <button className="btn btn-primary" onClick={openAddModal}>
          <Plus size={16} className="me-1" /> Add Vehicle
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <form onSubmit={handleSearch} className="row g-2 align-items-center">
            <div className="col-12 col-md-4">
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <Search size={16} />
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search vehicles..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
            <div className="col-4 col-md-2">
              <select className="form-select" value={brandFilter} onChange={e => { setBrandFilter(e.target.value); setPage(1); }}>
                <option value="">All Brands</option>
                <option value="Toyota">Toyota</option>
                <option value="Honda">Honda</option>
                <option value="Ford">Ford</option>
                <option value="Mitsubishi">Mitsubishi</option>
                <option value="Nissan">Nissan</option>
                <option value="Suzuki">Suzuki</option>
                <option value="Hyundai">Hyundai</option>
                <option value="Kia">Kia</option>
              </select>
            </div>
            <div className="col-4 col-md-2">
              <select className="form-select" value={typeFilter} onChange={e => { setTypeFilter(e.target.value); setPage(1); }}>
                <option value="">All Types</option>
                <option value="Sedan">Sedan</option>
                <option value="SUV">SUV</option>
                <option value="Pickup">Pickup</option>
                <option value="Hatchback">Hatchback</option>
                <option value="Crossover">Crossover</option>
                <option value="Van">Van</option>
                <option value="Truck">Truck</option>
              </select>
            </div>
            <div className="col-4 col-md-2">
              <select className="form-select" value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setPage(1); }}>
                <option value="">All Status</option>
                <option value="Available">Available</option>
                <option value="Rented">Rented</option>
                <option value="Maintenance">Maintenance</option>
                <option value="Sold">Sold</option>
              </select>
            </div>
            <div className="col-6 col-md-1">
              <button type="submit" className="btn btn-primary w-100">
                <Filter size={14} className="me-1" /> Go
              </button>
            </div>
            <div className="col-6 col-md-1">
              <button type="button" className="btn btn-outline-secondary w-100" onClick={() => { setSearch(''); setBrandFilter(''); setTypeFilter(''); setStatusFilter(''); setPage(1); }}>
                <XCircle size={14} />
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Vehicles Table */}
      <div className="card border-0 shadow-sm">
        <div className="card-body p-0">
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : vehicles.length === 0 ? (
            <div className="text-center py-5">
              <Truck size={48} className="text-muted" />
              <p className="mt-3 text-muted">No vehicles found</p>
            </div>
          ) : (
            <>
              <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Plate Number</th>
                      <th>Brand</th>
                      <th>Model</th>
                      <th>Year</th>
                      <th>Type</th>
                      <th>Price (KSh)</th>
                      <th>Status</th>
                      <th>Registered By</th>
                      <th className="text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {vehicles.map((vehicle) => (
                      <tr key={vehicle.Plate_Number}>
                        <td><strong>{vehicle.Plate_Number}</strong></td>
                        <td>{vehicle.Brand}</td>
                        <td>{vehicle.Model}</td>
                        <td>{vehicle.Year}</td>
                        <td>{vehicle.Vehicle_Type}</td>
                        <td>{parseFloat(vehicle.Purchase_Price).toLocaleString()}</td>
                        <td>
                          <span className={`badge ${
                            vehicle.Status === 'Available' ? 'bg-success' :
                            vehicle.Status === 'Rented' ? 'bg-warning' :
                            vehicle.Status === 'Maintenance' ? 'bg-danger' : 'bg-secondary'
                          }`}>
                            {vehicle.Status}
                          </span>
                        </td>
                        <td><small className="text-muted">{vehicle.RegisteredBy}</small></td>
                        <td className="text-center">
                          <button className="btn btn-sm btn-outline-primary me-1" onClick={() => openEditModal(vehicle)} title="Edit">
                            <Pencil size={14} />
                          </button>
                          <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(vehicle.Plate_Number)} title="Delete">
                            <Trash size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="d-flex justify-content-between align-items-center p-3 border-top">
                <small className="text-muted">Showing {vehicles.length} of {total} vehicles</small>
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

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="modal d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header bg-primary text-white">
                <h5 className="modal-title">
                  <Truck size={18} className="me-2" />
                  {editingVehicle ? 'Edit Vehicle' : 'Add New Vehicle'}
                </h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setShowModal(false)}></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label">Plate Number</label>
                      <input type="text" className="form-control" name="plate_number" value={formData.plate_number}
                        onChange={handleChange} required disabled={!!editingVehicle} placeholder="e.g., ABC-1234" />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Brand</label>
                      <input type="text" className="form-control" name="brand" value={formData.brand}
                        onChange={handleChange} required placeholder="e.g., Toyota" />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Model</label>
                      <input type="text" className="form-control" name="model" value={formData.model}
                        onChange={handleChange} required placeholder="e.g., Camry" />
                    </div>
                    <div className="col-md-3">
                      <label className="form-label">Year</label>
                      <input type="number" className="form-control" name="year" value={formData.year}
                        onChange={handleChange} required min="2000" max="2030" />
                    </div>
                    <div className="col-md-3">
                      <label className="form-label">Status</label>
                      <select className="form-select" name="status" value={formData.status} onChange={handleChange}>
                        {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Vehicle Type</label>
                      <select className="form-select" name="vehicle_type" value={formData.vehicle_type} onChange={handleChange} required>
                        <option value="">Select type...</option>
                        {vehicleTypes.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Purchase Price (KSh)</label>
                      <input type="number" className="form-control" name="purchase_price" value={formData.purchase_price}
                        onChange={handleChange} required min="0" step="0.01" placeholder="e.g., 1250000" />
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary">
                    {editingVehicle ? <Check size={16} className="me-1" /> : <Plus size={16} className="me-1" />}
                    {editingVehicle ? 'Update' : 'Create'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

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

export default Vehicles;
