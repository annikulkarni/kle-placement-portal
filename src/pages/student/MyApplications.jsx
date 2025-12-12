import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { FiCalendar, FiMapPin, FiDollarSign, FiExternalLink } from 'react-icons/fi';

function MyApplications() {
  const { user } = useAuth();
  const { getStudentApplications, getJob } = useData();
  
  const myApplications = getStudentApplications(user?.id);

  const getStatusColor = (status) => {
    switch (status) {
      case 'applied': return 'info';
      case 'shortlisted': return 'warning';
      case 'selected': return 'success';
      case 'rejected': return 'danger';
      default: return 'info';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'applied': return 'Application Submitted';
      case 'shortlisted': return 'Shortlisted';
      case 'selected': return 'Selected 🎉';
      case 'rejected': return 'Not Selected';
      default: return status;
    }
  };

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">My Applications</h1>
          <p className="page-subtitle">
            Track the status of your job applications
          </p>
        </div>

        {myApplications.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3 className="empty-title">No applications yet</h3>
            <p className="empty-message">
              You haven't applied to any jobs yet. Browse available opportunities and start applying!
            </p>
            <Link to="/student/jobs" className="btn btn-primary mt-lg">
              Browse Jobs
            </Link>
          </div>
        ) : (
          <div className="applications-list">
            {myApplications.map(application => {
              const job = getJob(application.jobId);
              if (!job) return null;

              return (
                <div key={application.id} className="application-card">
                  <div className="application-header">
                    <div className="application-company">
                      <div className="company-logo">
                        {job.company.name.charAt(0)}
                      </div>
                      <div className="company-info">
                        <span className="company-name">{job.company.name}</span>
                        <h3 className="job-title">{job.role}</h3>
                        <div className="job-meta">
                          <span><FiMapPin size={14} /> {job.location}</span>
                          <span><FiDollarSign size={14} /> {job.ctc}</span>
                        </div>
                      </div>
                    </div>
                    <Link to={`/student/jobs/${job.id}`} className="btn btn-ghost btn-sm">
                      View Job <FiExternalLink size={14} />
                    </Link>
                  </div>

                  <div className="application-status-section">
                    <span className={`badge badge-${getStatusColor(application.status)}`} style={{ fontSize: '0.875rem', padding: '0.5rem 1rem' }}>
                      {getStatusText(application.status)}
                    </span>
                    <span className="applied-date">
                      <FiCalendar size={14} />
                      Applied on {new Date(application.appliedAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </span>
                  </div>

                  {/* Status Timeline */}
                  <div className="status-timeline">
                    {application.statusHistory.map((history, i) => (
                      <div key={i} className="timeline-item">
                        <div className="timeline-marker">
                          <div className={`timeline-dot ${i === application.statusHistory.length - 1 ? 'active' : 'completed'}`}></div>
                          {i < application.statusHistory.length - 1 && <div className="timeline-line"></div>}
                        </div>
                        <div className="timeline-content">
                          <div className="timeline-title">{getStatusText(history.status)}</div>
                          <div className="timeline-date">
                            {new Date(history.date).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </div>
                          {history.note && <div className="timeline-note">{history.note}</div>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <style>{`
        .applications-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-lg);
        }

        .application-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          padding: var(--space-lg);
        }

        .application-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: var(--space-lg);
        }

        .application-company {
          display: flex;
          gap: var(--space-md);
        }

        .company-logo {
          width: 50px;
          height: 50px;
          border-radius: var(--radius-md);
          background: linear-gradient(135deg, var(--primary), var(--accent));
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.25rem;
          font-weight: 700;
          color: white;
          flex-shrink: 0;
        }

        .company-name {
          font-size: 0.875rem;
          color: var(--text-secondary);
        }

        .job-title {
          font-size: 1.125rem;
          margin: var(--space-xs) 0;
        }

        .job-meta {
          display: flex;
          gap: var(--space-md);
          font-size: 0.875rem;
          color: var(--text-muted);
        }

        .job-meta span {
          display: flex;
          align-items: center;
          gap: var(--space-xs);
        }

        .application-status-section {
          display: flex;
          align-items: center;
          gap: var(--space-lg);
          padding: var(--space-md);
          background: var(--bg-glass);
          border-radius: var(--radius-md);
          margin-bottom: var(--space-lg);
        }

        .applied-date {
          display: flex;
          align-items: center;
          gap: var(--space-xs);
          font-size: 0.875rem;
          color: var(--text-muted);
        }

        .status-timeline {
          padding-left: var(--space-sm);
        }

        .timeline-note {
          font-size: 0.8125rem;
          color: var(--text-muted);
          margin-top: var(--space-xs);
          font-style: italic;
        }

        @media (max-width: 640px) {
          .application-header {
            flex-direction: column;
            gap: var(--space-md);
          }

          .application-status-section {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </div>
  );
}

export default MyApplications;
