import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { FiBriefcase, FiFileText, FiCheckCircle, FiClock, FiArrowRight, FiBell } from 'react-icons/fi';

function Dashboard() {
  const { user } = useAuth();
  const { getActiveJobs, getStudentApplications, announcements, checkEligibility } = useData();

  const activeJobs = getActiveJobs();
  const myApplications = getStudentApplications(user?.id);
  
  const appliedCount = myApplications.length;
  const shortlistedCount = myApplications.filter(a => a.status === 'shortlisted').length;
  const selectedCount = myApplications.filter(a => a.status === 'selected').length;

  // Get eligible jobs count
  const eligibleJobs = activeJobs.filter(job => {
    const { eligible } = checkEligibility(user, job);
    return eligible;
  });

  // Calculate profile completion
  const calculateProfileCompletion = () => {
    if (!user) return 0;
    const requiredFields = ['fullName', 'rollNumber', 'phone', 'branch', 'year', 'cgpa', 'tenthMarks', 'twelfthMarks', 'dob'];
    const optionalFields = ['skills', 'projects', 'internships', 'certifications', 'github', 'linkedin'];
    
    let score = 0;
    let total = requiredFields.length + optionalFields.length;
    
    requiredFields.forEach(field => {
      if (user[field]) score += 1;
    });
    
    optionalFields.forEach(field => {
      if (user[field] && (Array.isArray(user[field]) ? user[field].length > 0 : user[field])) {
        score += 1;
      }
    });
    
    return Math.round((score / total) * 100);
  };

  const profileCompletion = calculateProfileCompletion();

  return (
    <div className="page">
      <div className="container">
        {/* Welcome Section */}
        <div className="page-header">
          <h1 className="page-title">
            Welcome back, <span className="text-gradient">{user?.fullName?.split(' ')[0]}</span>!
          </h1>
          <p className="page-subtitle">
            Here's what's happening with your placement journey
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-4 mb-xl">
          <div className="stat-card">
            <div className="stat-icon primary">
              <FiBriefcase />
            </div>
            <div className="stat-content">
              <div className="stat-value">{eligibleJobs.length}</div>
              <div className="stat-label">Jobs You're Eligible For</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon info">
              <FiFileText />
            </div>
            <div className="stat-content">
              <div className="stat-value">{appliedCount}</div>
              <div className="stat-label">Applications Submitted</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon warning">
              <FiClock />
            </div>
            <div className="stat-content">
              <div className="stat-value">{shortlistedCount}</div>
              <div className="stat-label">Shortlisted</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon success">
              <FiCheckCircle />
            </div>
            <div className="stat-content">
              <div className="stat-value">{selectedCount}</div>
              <div className="stat-label">Offers Received</div>
            </div>
          </div>
        </div>

        <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', gap: 'var(--space-xl)' }}>
          {/* Left Column */}
          <div>
            {/* Profile Completion */}
            {profileCompletion < 100 && (
              <div className="profile-progress mb-xl">
                <div className="progress-header">
                  <span className="text-secondary">Profile Completion</span>
                  <span className="text-gradient" style={{ fontWeight: 600 }}>{profileCompletion}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${profileCompletion}%` }}></div>
                </div>
                <p className="mt-md text-muted" style={{ fontSize: '0.875rem' }}>
                  Complete your profile to apply for more opportunities.{' '}
                  <Link to="/student/profile" style={{ color: 'var(--primary-light)' }}>
                    Complete now →
                  </Link>
                </p>
              </div>
            )}

            {/* Latest Jobs */}
            <div className="card">
              <div className="card-header">
                <h3 className="card-title">Latest Opportunities</h3>
                <Link to="/student/jobs" className="btn btn-ghost btn-sm">
                  View All <FiArrowRight size={14} />
                </Link>
              </div>
              <div className="card-body">
                {activeJobs.length === 0 ? (
                  <div className="empty-state" style={{ padding: 'var(--space-xl)' }}>
                    <p className="text-muted">No active job postings yet</p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-md">
                    {activeJobs.slice(0, 3).map(job => {
                      const { eligible } = checkEligibility(user, job);
                      const hasApplied = myApplications.some(a => a.jobId === job.id);
                      
                      return (
                        <Link 
                          key={job.id} 
                          to={`/student/jobs/${job.id}`}
                          className="job-preview"
                        >
                          <div className="job-preview-info">
                            <div className="job-preview-company">{job.company.name}</div>
                            <div className="job-preview-role">{job.role}</div>
                            <div className="job-preview-meta">
                              <span>{job.location}</span>
                              <span>•</span>
                              <span className="job-salary">{job.ctc}</span>
                            </div>
                          </div>
                          <div className="job-preview-status">
                            {hasApplied ? (
                              <span className="badge badge-success">Applied</span>
                            ) : eligible ? (
                              <span className="badge badge-primary">Eligible</span>
                            ) : (
                              <span className="badge badge-danger">Not Eligible</span>
                            )}
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Announcements */}
          <div>
            <div className="card">
              <div className="card-header">
                <h3 className="card-title flex items-center gap-sm">
                  <FiBell size={18} />
                  Announcements
                </h3>
              </div>
              <div className="card-body">
                {announcements.length === 0 ? (
                  <p className="text-muted">No announcements</p>
                ) : (
                  <div className="flex flex-col gap-md">
                    {announcements.slice(0, 5).map(ann => (
                      <div key={ann.id} className="announcement-item">
                        <h4 style={{ fontSize: '0.9375rem', marginBottom: 'var(--space-xs)' }}>
                          {ann.title}
                        </h4>
                        <p className="text-secondary" style={{ fontSize: '0.875rem' }}>
                          {ann.content}
                        </p>
                        <span className="text-muted" style={{ fontSize: '0.75rem' }}>
                          {new Date(ann.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="card mt-lg">
              <div className="card-header">
                <h3 className="card-title">Quick Actions</h3>
              </div>
              <div className="card-body">
                <div className="flex flex-col gap-sm">
                  <Link to="/student/jobs" className="btn btn-secondary">
                    <FiBriefcase size={18} />
                    Browse Jobs
                  </Link>
                  <Link to="/student/applications" className="btn btn-secondary">
                    <FiFileText size={18} />
                    My Applications
                  </Link>
                  <Link to="/student/profile" className="btn btn-secondary">
                    <FiCheckCircle size={18} />
                    Update Profile
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .job-preview {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--space-md);
          background: var(--bg-glass);
          border-radius: var(--radius-md);
          transition: all var(--transition-fast);
        }

        .job-preview:hover {
          background: var(--bg-card-hover);
        }

        .job-preview-company {
          font-size: 0.8125rem;
          color: var(--text-muted);
        }

        .job-preview-role {
          font-weight: 500;
          margin: var(--space-xs) 0;
        }

        .job-preview-meta {
          display: flex;
          gap: var(--space-sm);
          font-size: 0.8125rem;
          color: var(--text-secondary);
        }

        .announcement-item {
          padding-bottom: var(--space-md);
          border-bottom: 1px solid var(--border);
        }

        .announcement-item:last-child {
          padding-bottom: 0;
          border-bottom: none;
        }

        @media (max-width: 1024px) {
          .grid[style*="2fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}

export default Dashboard;
