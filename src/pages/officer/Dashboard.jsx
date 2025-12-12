import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { FiUsers, FiBriefcase, FiFileText, FiCheckCircle, FiPlusCircle, FiArrowRight, FiClock } from 'react-icons/fi';

function Dashboard() {
  const { user } = useAuth();
  const { getStats, jobs, applications, students } = useData();

  const stats = getStats();

  // Recent applications
  const recentApplications = [...applications]
    .sort((a, b) => new Date(b.appliedAt) - new Date(a.appliedAt))
    .slice(0, 5);

  // Get student and job info for applications
  const getApplicationInfo = (app) => {
    const student = students.find(s => s.id === app.studentId);
    const job = jobs.find(j => j.id === app.jobId);
    return { student, job };
  };

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">
            Welcome, <span className="text-gradient">{user?.fullName?.split(' ')[0]}</span>!
          </h1>
          <p className="page-subtitle">
            Manage placements, applications, and student profiles
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-4 mb-xl">
          <div className="stat-card">
            <div className="stat-icon primary">
              <FiUsers />
            </div>
            <div className="stat-content">
              <div className="stat-value">{stats.totalStudents}</div>
              <div className="stat-label">Total Students</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon success">
              <FiBriefcase />
            </div>
            <div className="stat-content">
              <div className="stat-value">{stats.activeJobs}</div>
              <div className="stat-label">Active Job Postings</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon warning">
              <FiFileText />
            </div>
            <div className="stat-content">
              <div className="stat-value">{stats.pendingApplications}</div>
              <div className="stat-label">Pending Applications</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon info">
              <FiCheckCircle />
            </div>
            <div className="stat-content">
              <div className="stat-value">{stats.selectedCount}</div>
              <div className="stat-label">Students Placed</div>
            </div>
          </div>
        </div>

        <div className="dashboard-grid">
          {/* Quick Actions */}
          <div className="card">
            <h3 className="card-title mb-lg">Quick Actions</h3>
            <div className="quick-actions">
              <Link to="/officer/post-job" className="quick-action-btn">
                <FiPlusCircle size={24} />
                <span>Post New Job</span>
              </Link>
              <Link to="/officer/applications" className="quick-action-btn">
                <FiFileText size={24} />
                <span>Review Applications</span>
              </Link>
              <Link to="/officer/students" className="quick-action-btn">
                <FiUsers size={24} />
                <span>Manage Students</span>
              </Link>
              <Link to="/officer/jobs" className="quick-action-btn">
                <FiBriefcase size={24} />
                <span>Manage Jobs</span>
              </Link>
            </div>
          </div>

          {/* Recent Applications */}
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Recent Applications</h3>
              <Link to="/officer/applications" className="btn btn-ghost btn-sm">
                View All <FiArrowRight size={14} />
              </Link>
            </div>
            <div className="card-body">
              {recentApplications.length === 0 ? (
                <p className="text-muted">No applications yet</p>
              ) : (
                <div className="recent-list">
                  {recentApplications.map(app => {
                    const { student, job } = getApplicationInfo(app);
                    if (!student || !job) return null;

                    return (
                      <div key={app.id} className="recent-item">
                        <div className="recent-avatar">
                          {student.fullName.charAt(0)}
                        </div>
                        <div className="recent-info">
                          <div className="recent-title">{student.fullName}</div>
                          <div className="recent-subtitle">
                            Applied to {job.role} at {job.company.name}
                          </div>
                        </div>
                        <div className="recent-meta">
                          <span className={`badge badge-${app.status === 'applied' ? 'info' : app.status === 'shortlisted' ? 'warning' : app.status === 'selected' ? 'success' : 'danger'}`}>
                            {app.status}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Placement Stats */}
          <div className="card">
            <h3 className="card-title mb-lg">Placement Overview</h3>
            <div className="placement-stats">
              <div className="placement-stat">
                <div className="placement-stat-bar">
                  <div 
                    className="placement-stat-fill" 
                    style={{ 
                      width: `${stats.totalStudents ? (stats.verifiedStudents / stats.totalStudents) * 100 : 0}%`,
                      background: 'var(--success)'
                    }}
                  ></div>
                </div>
                <div className="placement-stat-info">
                  <span>Verified Profiles</span>
                  <span>{stats.verifiedStudents}/{stats.totalStudents}</span>
                </div>
              </div>
              <div className="placement-stat">
                <div className="placement-stat-bar">
                  <div 
                    className="placement-stat-fill" 
                    style={{ 
                      width: `${stats.totalApplications ? (stats.shortlistedCount / stats.totalApplications) * 100 : 0}%`,
                      background: 'var(--warning)'
                    }}
                  ></div>
                </div>
                <div className="placement-stat-info">
                  <span>Shortlisted</span>
                  <span>{stats.shortlistedCount}/{stats.totalApplications}</span>
                </div>
              </div>
              <div className="placement-stat">
                <div className="placement-stat-bar">
                  <div 
                    className="placement-stat-fill" 
                    style={{ 
                      width: `${stats.totalApplications ? (stats.selectedCount / stats.totalApplications) * 100 : 0}%`,
                      background: 'var(--primary)'
                    }}
                  ></div>
                </div>
                <div className="placement-stat-info">
                  <span>Selected</span>
                  <span>{stats.selectedCount}/{stats.totalApplications}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Pending Tasks */}
          <div className="card">
            <h3 className="card-title mb-lg">
              <FiClock size={18} />
              Pending Tasks
            </h3>
            <div className="pending-tasks">
              {stats.pendingApplications > 0 && (
                <Link to="/officer/applications" className="pending-task">
                  <span className="task-count">{stats.pendingApplications}</span>
                  <span>applications to review</span>
                </Link>
              )}
              {stats.totalStudents - stats.verifiedStudents > 0 && (
                <Link to="/officer/students" className="pending-task">
                  <span className="task-count">{stats.totalStudents - stats.verifiedStudents}</span>
                  <span>profiles to verify</span>
                </Link>
              )}
              {stats.pendingApplications === 0 && stats.totalStudents === stats.verifiedStudents && (
                <p className="text-muted">All caught up! 🎉</p>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .dashboard-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--space-lg);
        }

        .quick-actions {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--space-md);
        }

        .quick-action-btn {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-sm);
          padding: var(--space-lg);
          background: var(--bg-glass);
          border-radius: var(--radius-md);
          color: var(--text-secondary);
          transition: all var(--transition-fast);
        }

        .quick-action-btn:hover {
          background: rgba(99, 102, 241, 0.1);
          color: var(--primary-light);
        }

        .recent-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
        }

        .recent-item {
          display: flex;
          align-items: center;
          gap: var(--space-md);
          padding: var(--space-sm);
          border-radius: var(--radius-sm);
          transition: background var(--transition-fast);
        }

        .recent-item:hover {
          background: var(--bg-glass);
        }

        .recent-avatar {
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

        .recent-info {
          flex: 1;
          min-width: 0;
        }

        .recent-title {
          font-weight: 500;
          font-size: 0.9375rem;
        }

        .recent-subtitle {
          font-size: 0.8125rem;
          color: var(--text-muted);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .placement-stats {
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
        }

        .placement-stat-bar {
          height: 8px;
          background: var(--bg-glass);
          border-radius: var(--radius-full);
          overflow: hidden;
        }

        .placement-stat-fill {
          height: 100%;
          border-radius: var(--radius-full);
          transition: width var(--transition-slow);
        }

        .placement-stat-info {
          display: flex;
          justify-content: space-between;
          font-size: 0.8125rem;
          color: var(--text-secondary);
          margin-top: var(--space-xs);
        }

        .pending-tasks {
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
        }

        .pending-task {
          display: flex;
          align-items: center;
          gap: var(--space-md);
          padding: var(--space-md);
          background: var(--warning-bg);
          border-radius: var(--radius-md);
          color: var(--warning);
          transition: opacity var(--transition-fast);
        }

        .pending-task:hover {
          opacity: 0.8;
        }

        .task-count {
          font-size: 1.25rem;
          font-weight: 700;
        }

        @media (max-width: 1024px) {
          .dashboard-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

export default Dashboard;
