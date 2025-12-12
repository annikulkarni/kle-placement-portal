import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { FiEdit2, FiTrash2, FiUsers, FiCalendar, FiMapPin, FiDollarSign, FiPlusCircle } from 'react-icons/fi';
import Modal from '../../components/Modal';

function ManageJobs() {
  const { jobs, updateJob, deleteJob, getJobApplications } = useData();
  const [deleteModal, setDeleteModal] = useState({ open: false, job: null });

  const handleStatusToggle = (jobId, currentStatus) => {
    updateJob(jobId, { status: currentStatus === 'active' ? 'closed' : 'active' });
  };

  const handleDelete = () => {
    if (deleteModal.job) {
      deleteJob(deleteModal.job.id);
      setDeleteModal({ open: false, job: null });
    }
  };

  return (
    <div className="page">
      <div className="container">
        <div className="page-header flex justify-between items-start">
          <div>
            <h1 className="page-title">Manage Jobs</h1>
            <p className="page-subtitle">
              View and manage all job postings
            </p>
          </div>
          <Link to="/officer/post-job" className="btn btn-primary">
            <FiPlusCircle size={18} />
            Post New Job
          </Link>
        </div>

        {jobs.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3 className="empty-title">No jobs posted yet</h3>
            <p className="empty-message">
              Start by posting your first job opportunity for students.
            </p>
            <Link to="/officer/post-job" className="btn btn-primary mt-lg">
              Post First Job
            </Link>
          </div>
        ) : (
          <div className="jobs-table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Company & Role</th>
                  <th>Location</th>
                  <th>CTC</th>
                  <th>Deadline</th>
                  <th>Applicants</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map(job => {
                  const applicants = getJobApplications(job.id);
                  const deadline = new Date(job.deadline);
                  const isExpired = deadline < new Date();

                  return (
                    <tr key={job.id}>
                      <td>
                        <div className="job-cell">
                          <div className="job-cell-logo">
                            {job.company.name.charAt(0)}
                          </div>
                          <div>
                            <div className="job-cell-company">{job.company.name}</div>
                            <div className="job-cell-role">{job.role}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="flex items-center gap-xs text-secondary">
                          <FiMapPin size={14} />
                          {job.location}
                        </span>
                      </td>
                      <td>
                        <span className="text-success font-medium">{job.ctc}</span>
                      </td>
                      <td>
                        <span className={isExpired ? 'text-danger' : 'text-secondary'}>
                          {deadline.toLocaleDateString()}
                        </span>
                      </td>
                      <td>
                        <Link 
                          to={`/officer/applications?job=${job.id}`}
                          className="applicant-count"
                        >
                          <FiUsers size={14} />
                          {applicants.length}
                        </Link>
                      </td>
                      <td>
                        <button
                          className={`status-toggle ${job.status}`}
                          onClick={() => handleStatusToggle(job.id, job.status)}
                        >
                          {job.status === 'active' ? 'Active' : 'Closed'}
                        </button>
                      </td>
                      <td>
                        <div className="actions-cell">
                          <button
                            className="btn btn-ghost btn-icon"
                            onClick={() => setDeleteModal({ open: true, job })}
                            title="Delete"
                          >
                            <FiTrash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteModal.open}
        onClose={() => setDeleteModal({ open: false, job: null })}
        title="Delete Job Posting"
        footer={
          <>
            <button className="btn btn-secondary" onClick={() => setDeleteModal({ open: false, job: null })}>
              Cancel
            </button>
            <button className="btn btn-danger" onClick={handleDelete}>
              Delete
            </button>
          </>
        }
      >
        <p>
          Are you sure you want to delete the job posting for{' '}
          <strong>{deleteModal.job?.role}</strong> at{' '}
          <strong>{deleteModal.job?.company.name}</strong>?
        </p>
        <p className="text-muted mt-md">
          This will also delete all associated applications.
        </p>
      </Modal>

      <style>{`
        .jobs-table-container {
          overflow-x: auto;
        }

        .table {
          min-width: 900px;
        }

        .job-cell {
          display: flex;
          align-items: center;
          gap: var(--space-md);
        }

        .job-cell-logo {
          width: 40px;
          height: 40px;
          border-radius: var(--radius-md);
          background: linear-gradient(135deg, var(--primary), var(--accent));
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          color: white;
        }

        .job-cell-company {
          font-size: 0.8125rem;
          color: var(--text-muted);
        }

        .job-cell-role {
          font-weight: 500;
        }

        .applicant-count {
          display: inline-flex;
          align-items: center;
          gap: var(--space-xs);
          padding: var(--space-xs) var(--space-sm);
          background: var(--bg-glass);
          border-radius: var(--radius-sm);
          color: var(--text-secondary);
          font-size: 0.875rem;
        }

        .applicant-count:hover {
          background: var(--bg-card-hover);
          color: var(--primary-light);
        }

        .status-toggle {
          padding: var(--space-xs) var(--space-sm);
          border-radius: var(--radius-full);
          border: none;
          font-size: 0.75rem;
          font-weight: 500;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .status-toggle.active {
          background: var(--success-bg);
          color: var(--success);
        }

        .status-toggle.closed {
          background: var(--danger-bg);
          color: var(--danger);
        }

        .status-toggle:hover {
          opacity: 0.8;
        }

        .actions-cell {
          display: flex;
          gap: var(--space-xs);
        }

        .font-medium {
          font-weight: 500;
        }
      `}</style>
    </div>
  );
}

export default ManageJobs;
