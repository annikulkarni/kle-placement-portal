import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import Modal from '../../components/Modal';
import { FiFilter, FiCheck, FiX, FiUser, FiMail, FiPhone, FiBook, FiAward } from 'react-icons/fi';

function Applications() {
  const [searchParams] = useSearchParams();
  const { applications, jobs, students, updateApplicationStatus, getStudent, getJob } = useData();
  
  const [filterJob, setFilterJob] = useState(searchParams.get('job') || 'all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedApp, setSelectedApp] = useState(null);
  const [bulkSelected, setBulkSelected] = useState([]);
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [bulkStatus, setBulkStatus] = useState('shortlisted');

  const filteredApplications = useMemo(() => {
    return applications.filter(app => {
      if (filterJob !== 'all' && app.jobId !== filterJob) return false;
      if (filterStatus !== 'all' && app.status !== filterStatus) return false;
      return true;
    });
  }, [applications, filterJob, filterStatus]);

  const handleStatusChange = (appId, newStatus) => {
    updateApplicationStatus(appId, newStatus);
    setSelectedApp(null);
  };

  const handleBulkStatusChange = () => {
    bulkSelected.forEach(appId => {
      updateApplicationStatus(appId, bulkStatus);
    });
    setBulkSelected([]);
    setShowBulkModal(false);
  };

  const toggleBulkSelect = (appId) => {
    setBulkSelected(prev => 
      prev.includes(appId) 
        ? prev.filter(id => id !== appId)
        : [...prev, appId]
    );
  };

  const selectAll = () => {
    if (bulkSelected.length === filteredApplications.length) {
      setBulkSelected([]);
    } else {
      setBulkSelected(filteredApplications.map(a => a.id));
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'applied': return 'info';
      case 'shortlisted': return 'warning';
      case 'selected': return 'success';
      case 'rejected': return 'danger';
      default: return 'info';
    }
  };

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Applications</h1>
          <p className="page-subtitle">
            Review and manage student applications
          </p>
        </div>

        {/* Filters */}
        <div className="filters-bar">
          <div className="filter-group">
            <FiFilter size={18} />
            <select
              className="form-select"
              value={filterJob}
              onChange={(e) => setFilterJob(e.target.value)}
            >
              <option value="all">All Jobs</option>
              {jobs.map(job => (
                <option key={job.id} value={job.id}>
                  {job.company.name} - {job.role}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <select
              className="form-select"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="all">All Statuses</option>
              <option value="applied">Applied</option>
              <option value="shortlisted">Shortlisted</option>
              <option value="selected">Selected</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          {bulkSelected.length > 0 && (
            <button className="btn btn-primary" onClick={() => setShowBulkModal(true)}>
              Update {bulkSelected.length} Selected
            </button>
          )}
        </div>

        {/* Results */}
        <div className="results-info mb-md">
          <span className="text-secondary">
            {filteredApplications.length} application(s) found
          </span>
        </div>

        {filteredApplications.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📬</div>
            <h3 className="empty-title">No applications found</h3>
            <p className="empty-message">
              {filterJob !== 'all' || filterStatus !== 'all'
                ? 'Try adjusting your filters'
                : 'No applications have been submitted yet'}
            </p>
          </div>
        ) : (
          <div className="applications-table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>
                    <label className="form-checkbox">
                      <input
                        type="checkbox"
                        checked={bulkSelected.length === filteredApplications.length && filteredApplications.length > 0}
                        onChange={selectAll}
                      />
                    </label>
                  </th>
                  <th>Student</th>
                  <th>Applied For</th>
                  <th>CGPA</th>
                  <th>Branch</th>
                  <th>Applied On</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredApplications.map(app => {
                  const student = getStudent(app.studentId);
                  const job = getJob(app.jobId);
                  if (!student || !job) return null;

                  return (
                    <tr key={app.id}>
                      <td>
                        <label className="form-checkbox">
                          <input
                            type="checkbox"
                            checked={bulkSelected.includes(app.id)}
                            onChange={() => toggleBulkSelect(app.id)}
                          />
                        </label>
                      </td>
                      <td>
                        <div className="student-cell">
                          <div className="student-avatar">
                            {student.fullName.charAt(0)}
                          </div>
                          <div>
                            <div className="student-name">{student.fullName}</div>
                            <div className="student-roll">{student.rollNumber}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="job-cell-mini">
                          <div>{job.role}</div>
                          <div className="text-muted">{job.company.name}</div>
                        </div>
                      </td>
                      <td>
                        <span className={student.cgpa >= 7.5 ? 'text-success' : student.cgpa >= 6.5 ? 'text-warning' : ''}>
                          {student.cgpa}
                        </span>
                      </td>
                      <td>{student.branch}</td>
                      <td className="text-muted">
                        {new Date(app.appliedAt).toLocaleDateString()}
                      </td>
                      <td>
                        <span className={`badge badge-${getStatusBadgeClass(app.status)}`}>
                          {app.status}
                        </span>
                      </td>
                      <td>
                        <button
                          className="btn btn-ghost btn-sm"
                          onClick={() => setSelectedApp(app)}
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Application Detail Modal */}
      <Modal
        isOpen={!!selectedApp}
        onClose={() => setSelectedApp(null)}
        title="Application Details"
        size="lg"
      >
        {selectedApp && (() => {
          const student = getStudent(selectedApp.studentId);
          const job = getJob(selectedApp.jobId);
          if (!student || !job) return null;

          return (
            <div className="app-detail">
              <div className="app-detail-header">
                <div className="student-avatar-lg">
                  {student.fullName.charAt(0)}
                </div>
                <div>
                  <h3>{student.fullName}</h3>
                  <p className="text-secondary">Applied for {job.role} at {job.company.name}</p>
                </div>
              </div>

              <div className="app-detail-sections">
                <div className="detail-section">
                  <h4><FiUser size={16} /> Contact Information</h4>
                  <div className="detail-grid">
                    <div><FiMail size={14} /> {student.email}</div>
                    <div><FiPhone size={14} /> {student.phone}</div>
                  </div>
                </div>

                <div className="detail-section">
                  <h4><FiBook size={16} /> Academic Details</h4>
                  <div className="detail-grid">
                    <div><strong>Roll:</strong> {student.rollNumber}</div>
                    <div><strong>Branch:</strong> {student.branch}</div>
                    <div><strong>CGPA:</strong> {student.cgpa}</div>
                    <div><strong>Year:</strong> {student.year}</div>
                    <div><strong>10th:</strong> {student.tenthMarks}%</div>
                    <div><strong>12th:</strong> {student.twelfthMarks}%</div>
                    <div><strong>Backlogs:</strong> {student.backlogs?.count || 0}</div>
                  </div>
                </div>

                {student.skills?.length > 0 && (
                  <div className="detail-section">
                    <h4><FiAward size={16} /> Skills</h4>
                    <div className="skills-tags">
                      {student.skills.map((skill, i) => (
                        <span key={i} className="badge badge-primary">{skill}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="app-status-actions">
                <p className="mb-md text-secondary">Update application status:</p>
                <div className="status-buttons">
                  <button
                    className={`status-btn shortlisted ${selectedApp.status === 'shortlisted' ? 'active' : ''}`}
                    onClick={() => handleStatusChange(selectedApp.id, 'shortlisted')}
                  >
                    <FiCheck size={16} />
                    Shortlist
                  </button>
                  <button
                    className={`status-btn selected ${selectedApp.status === 'selected' ? 'active' : ''}`}
                    onClick={() => handleStatusChange(selectedApp.id, 'selected')}
                  >
                    <FiCheck size={16} />
                    Select
                  </button>
                  <button
                    className={`status-btn rejected ${selectedApp.status === 'rejected' ? 'active' : ''}`}
                    onClick={() => handleStatusChange(selectedApp.id, 'rejected')}
                  >
                    <FiX size={16} />
                    Reject
                  </button>
                </div>
              </div>
            </div>
          );
        })()}
      </Modal>

      {/* Bulk Update Modal */}
      <Modal
        isOpen={showBulkModal}
        onClose={() => setShowBulkModal(false)}
        title="Bulk Update Status"
        footer={
          <>
            <button className="btn btn-secondary" onClick={() => setShowBulkModal(false)}>
              Cancel
            </button>
            <button className="btn btn-primary" onClick={handleBulkStatusChange}>
              Update {bulkSelected.length} Applications
            </button>
          </>
        }
      >
        <p className="mb-lg">
          Update status for <strong>{bulkSelected.length}</strong> selected applications:
        </p>
        <select
          className="form-select"
          value={bulkStatus}
          onChange={(e) => setBulkStatus(e.target.value)}
        >
          <option value="shortlisted">Shortlisted</option>
          <option value="selected">Selected</option>
          <option value="rejected">Rejected</option>
        </select>
      </Modal>

      <style>{`
        .filters-bar {
          display: flex;
          gap: var(--space-md);
          margin-bottom: var(--space-lg);
          flex-wrap: wrap;
        }

        .filter-group {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          color: var(--text-secondary);
        }

        .applications-table-container {
          overflow-x: auto;
        }

        .table {
          min-width: 900px;
        }

        .student-cell {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
        }

        .student-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--primary), var(--accent));
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          color: white;
          font-size: 0.875rem;
        }

        .student-name {
          font-weight: 500;
        }

        .student-roll {
          font-size: 0.8125rem;
          color: var(--text-muted);
        }

        .job-cell-mini {
          font-size: 0.875rem;
        }

        .app-detail-header {
          display: flex;
          align-items: center;
          gap: var(--space-lg);
          margin-bottom: var(--space-xl);
        }

        .student-avatar-lg {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--primary), var(--accent));
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          color: white;
          font-size: 1.5rem;
        }

        .app-detail-sections {
          display: flex;
          flex-direction: column;
          gap: var(--space-lg);
          margin-bottom: var(--space-xl);
        }

        .detail-section {
          padding: var(--space-md);
          background: var(--bg-glass);
          border-radius: var(--radius-md);
        }

        .detail-section h4 {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          font-size: 0.9375rem;
          margin-bottom: var(--space-md);
          color: var(--text-secondary);
        }

        .detail-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--space-sm);
          font-size: 0.875rem;
        }

        .detail-grid > div {
          display: flex;
          align-items: center;
          gap: var(--space-xs);
        }

        .skills-tags {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-xs);
        }

        .app-status-actions {
          padding-top: var(--space-lg);
          border-top: 1px solid var(--border);
        }

        .status-buttons {
          display: flex;
          gap: var(--space-sm);
        }

        .status-btn {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          padding: var(--space-sm) var(--space-md);
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          background: var(--bg-glass);
          color: var(--text-secondary);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .status-btn:hover {
          border-color: var(--border-light);
        }

        .status-btn.shortlisted:hover,
        .status-btn.shortlisted.active {
          background: var(--warning-bg);
          border-color: var(--warning);
          color: var(--warning);
        }

        .status-btn.selected:hover,
        .status-btn.selected.active {
          background: var(--success-bg);
          border-color: var(--success);
          color: var(--success);
        }

        .status-btn.rejected:hover,
        .status-btn.rejected.active {
          background: var(--danger-bg);
          border-color: var(--danger);
          color: var(--danger);
        }
      `}</style>
    </div>
  );
}

export default Applications;
