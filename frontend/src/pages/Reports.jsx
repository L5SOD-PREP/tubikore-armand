/**
 * Reports Page
 * Displays promotion performance report with print functionality
 */

import React, { useState, useEffect } from 'react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import api from '../api/axios';
import { RefreshCw, FileText, Printer, AlertTriangle, Table, BarChart3, CheckCircle, AlertCircle } from 'lucide-react';

const Reports = () => {
  const [reportData, setReportData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
  };

  useEffect(() => {
    fetchReport();
  }, []);

  const fetchReport = async () => {
    try {
      setLoading(true);
      const response = await api.get('/reports/promotion-performance');
      if (response.data.success) {
        setReportData(response.data.data);
        showToast('Report generated successfully');
      }
    } catch (err) {
      setError('Failed to generate report');
      showToast('Failed to generate report', 'danger');
      console.error('Report error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = () => {
    const doc = new jsPDF('landscape', 'mm', 'a4');
    const pageWidth = doc.internal.pageSize.getWidth();

    // Header
    doc.setFillColor(212, 175, 55);
    doc.rect(0, 0, pageWidth, 40, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('SwiftWheels Enterprises - PMS', pageWidth / 2, 18, { align: 'center' });
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.text('Promotion Performance Report', pageWidth / 2, 30, { align: 'center' });

    // Date
    doc.setTextColor(100, 116, 139);
    doc.setFontSize(9);
    doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 50);

    // Table
    const tableData = reportData.map(row => [
      row.CustomerName,
      row.VehicleBrand,
      row.VehicleModel,
      row.PromotionTitle,
      row.DiscountValue,
      row.Performance || '—'
    ]);

    doc.autoTable({
      head: [['Customer Name', 'Vehicle Brand', 'Vehicle Model', 'Promotion Title', 'Discount Value', 'Performance']],
      body: tableData,
      startY: 56,
      styles: {
        fontSize: 8,
        cellPadding: 4,
        lineColor: [226, 232, 240],
        lineWidth: 0.5
      },
      headStyles: {
        fillColor: [212, 175, 55],
        textColor: [255, 255, 255],
        fontStyle: 'bold',
        fontSize: 9
      },
      alternateRowStyles: {
        fillColor: [248, 250, 252]
      },
      columnStyles: {
        0: { cellWidth: 40 },
        1: { cellWidth: 30 },
        2: { cellWidth: 30 },
        3: { cellWidth: 50 },
        4: { cellWidth: 30 },
        5: { cellWidth: 25 }
      }
    });

    // Footer
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFillColor(51, 51, 51);
      doc.rect(0, doc.internal.pageSize.getHeight() - 15, pageWidth, 15, 'F');
      doc.setTextColor(148, 163, 184);
      doc.setFontSize(7);
      doc.text(`© ${new Date().getFullYear()} SwiftWheels Enterprises | Page ${i} of ${pageCount}`, pageWidth / 2, doc.internal.pageSize.getHeight() - 5, { align: 'center' });
    }

    doc.save('promotion-performance-report.pdf');
  };

  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert('Please allow pop-ups to print the report');
      return;
    }

    const styles = Array.from(document.styleSheets)
      .map(sheet => {
        try {
          return Array.from(sheet.cssRules || [])
            .map(rule => rule.cssText)
            .join('');
        } catch (e) {
          return '';
        }
      })
      .join('');

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Promotion Performance Report - SwiftWheels Enterprises</title>
        <style>
          ${styles}
          body { padding: 40px; font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; }
          .no-print { display: none !important; }
          .report-header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #D4AF37; padding-bottom: 20px; }
          .report-header h2 { color: #000000; margin-bottom: 5px; }
          .report-header p { color: #64748B; font-size: 14px; }
          table { width: 100%; border-collapse: collapse; margin-top: 20px; background: #fff; }
          th { background: #D4AF37; color: white; padding: 12px 15px; text-align: left; font-size: 13px; }
          td { padding: 10px 15px; border-bottom: 1px solid #E2E8F0; font-size: 13px; }
          tr:nth-child(even) { background: #F8FAFC; }
          .badge { display: inline-block; padding: 3px 8px; border-radius: 4px; font-size: 11px; font-weight: 600; }
          .badge-success { background: #D4AF37; color: white; }
          .badge-info { background: #B8960F; color: white; }
          .badge-primary { background: #D4AF37; color: white; }
          .badge-warning { background: #B8960F; color: white; }
          .badge-danger { background: #8B6914; color: white; }
          .footer { text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #E2E8F0; color: #94A3B8; font-size: 12px; }
          .summary { margin-top: 20px; padding: 15px; background: #F8FAFC; border-radius: 8px; font-size: 13px; }
          @media print {
            @page { margin: 20mm; }
            body { padding: 0; }
          }
        </style>
      </head>
      <body>
        <div class="report-header">
          <h2>SwiftWheels Enterprises</h2>
          <h3>Promotion Performance Report</h3>
          <p>Generated on: ${new Date().toLocaleString()}</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>Customer Name</th>
              <th>Vehicle Brand</th>
              <th>Vehicle Model</th>
              <th>Promotion Title</th>
              <th>Discount Value</th>
              <th>Performance</th>
            </tr>
          </thead>
          <tbody>
            ${reportData.map(row => `
              <tr>
                <td><strong>${row.CustomerName}</strong></td>
                <td>${row.VehicleBrand}</td>
                <td>${row.VehicleModel}</td>
                <td>${row.PromotionTitle}</td>
                <td>${row.DiscountValue}</td>
                <td><span class="badge-${row.Performance === 'Excellent' ? 'success' : row.Performance === 'Very Good' ? 'info' : row.Performance === 'Good' ? 'primary' : row.Performance === 'Average' ? 'warning' : 'danger'}">${row.Performance || 'N/A'}</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>

        <div class="summary">
          <strong>Summary:</strong> Total Records: ${reportData.length} |
          Generated by: PMS - SwiftWheels Enterprises
        </div>

        <div class="footer">
          <p>Promotion & Marketing Subsystem &copy; ${new Date().getFullYear()} SwiftWheels Enterprises. All rights reserved.</p>
          <p>This is a computer-generated report.</p>
        </div>
      </body>
      </html>
    `);

    printWindow.document.close();
    printWindow.focus();

    // Wait for styles to render before printing
    setTimeout(() => {
      printWindow.print();
    }, 500);
  };

  const getPerformanceBadge = (performance) => {
    const colors = {
      Excellent: 'bg-success',
      'Very Good': 'bg-info',
      Good: 'bg-primary',
      Average: 'bg-warning',
      Poor: 'bg-danger'
    };
    return performance ? (
      <span className={`badge ${colors[performance] || 'bg-secondary'}`}>{performance}</span>
    ) : (
      <span className="text-muted">—</span>
    );
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3 text-muted">Generating report...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="mb-1">Reports</h4>
          <p className="text-muted mb-0">Promotion performance analysis</p>
        </div>
        <div>
          <button className="btn btn-outline-secondary me-2" onClick={fetchReport}>
            <RefreshCw size={14} className="me-1" /> Refresh
          </button>
          <button className="btn btn-outline-primary me-2" onClick={handleDownloadPDF} disabled={reportData.length === 0}>
            <FileText size={14} className="me-1" /> Download PDF
          </button>
          <button className="btn btn-primary" onClick={handlePrint} disabled={reportData.length === 0}>
            <Printer size={14} className="me-1" /> Print Report
          </button>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger d-flex align-items-center" role="alert">
          <AlertTriangle size={18} className="me-2" />
          {error}
        </div>
      )}

      {/* Summary Cards */}
      <div className="row g-3 mb-4">
        <div className="col-6 col-md-3">
          <div className="card border-0 shadow-sm text-center p-3">
            <div className="text-primary fs-4 fw-bold">{reportData.length}</div>
            <small className="text-muted">Total Records</small>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card border-0 shadow-sm text-center p-3">
            <div className="text-success fs-4 fw-bold">
              {reportData.filter(r => r.Performance === 'Excellent').length}
            </div>
            <small className="text-muted">Excellent</small>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card border-0 shadow-sm text-center p-3">
            <div className="text-warning fs-4 fw-bold">
              {reportData.filter(r => r.Performance === 'Average' || r.Performance === 'Poor').length}
            </div>
            <small className="text-muted">Needs Improvement</small>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card border-0 shadow-sm text-center p-3">
            <div className="text-info fs-4 fw-bold">
              {new Set(reportData.map(r => r.CustomerName)).size}
            </div>
            <small className="text-muted">Unique Customers</small>
          </div>
        </div>
      </div>

      {/* Report Table */}
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white border-bottom d-flex justify-content-between align-items-center">
          <h6 className="mb-0">
            <Table size={16} className="me-2 text-primary" />
            Promotion Performance Report
          </h6>
          <span className="badge bg-primary">{reportData.length} records</span>
        </div>
        <div className="card-body p-0">
          {reportData.length === 0 ? (
            <div className="text-center py-5">
              <BarChart3 size={48} className="text-muted" />
              <p className="mt-3 text-muted">No report data available</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Customer Name</th>
                    <th>Vehicle Brand</th>
                    <th>Vehicle Model</th>
                    <th>Promotion Title</th>
                    <th>Discount Value</th>
                    <th>Performance</th>
                  </tr>
                </thead>
                <tbody>
                  {reportData.map((row, index) => (
                    <tr key={index}>
                      <td><strong>{row.CustomerName}</strong></td>
                      <td>{row.VehicleBrand}</td>
                      <td>{row.VehicleModel}</td>
                      <td>{row.PromotionTitle}</td>
                      <td>{row.DiscountValue}</td>
                      <td>{getPerformanceBadge(row.Performance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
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

export default Reports;
