import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { FiSearch, FiFilter, FiMapPin, FiDollarSign, FiCalendar, FiCheck, FiX, FiGrid, FiList } from 'react-icons/fi';

function JobListings() {
  const { user } = useAuth();
  const { getActiveJobs, getStudentApplications, checkEligibility } = useData();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBranch, setFilterBranch] = useState('all');
  const [filterEligibility, setFilterEligibility] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  
  const activeJobs = getActiveJobs();
  const myApplications = getStudentApplications(user?.id);

  const filteredJobs = useMemo(() => {
    return activeJobs.filter(job => {
      // Search filter
      const searchMatch = 
        job.company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.location.toLowerCase().includes(searchTerm.toLowerCase());
      
      if (!searchMatch) return false;

      // Branch filter
      if (filterBranch !== 'all' && !job.eligibility.allowedBranches.includes(filterBranch)) {
        return false;
      }

      // Eligibility filter
      const { eligible } = checkEligibility(user, job);
      if (filterEligibility === 'eligible' && !eligible) return false;
      if (filterEligibility === 'not-eligible' && eligible) return false;

      return true;
    });
  }, [activeJobs, searchTerm, filterBranch, filterEligibility, user, checkEligibility]);

  const branches = ['CSE', 'IT', 'ECE', 'EEE', 'MECH', 'CIVIL'];

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Job Opportunities</h1>
          <p className="page-subtitle">
            Browse and apply to placement opportunities from top companies
          </p>
        </div>

        {/* Filters */}
        <div className="filters-bar">
          <div className="search-box">
            <FiSearch className="search-icon" />
            <input
              type="text"
              className="form-input"
              placeholder="Search by company, role, or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="filter-group">
            <FiFilter size={18} />
            <select
              className="form-select"
              value={filterBranch}
              onChange={(e) => setFilterBranch(e.target.value)}
            >
              <option value="all">All Branches</option>
              {branches.map(b => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <select
              className="form-select"
              value={filterEligibility}
              onChange={(e) => setFilterEligibility(e.target.value)}
            >
              <option value="all">All Jobs</option>
              <option value="eligible">Eligible Only</option>
              <option value="not-eligible">Not Eligible</option>
            </select>
          </div>

          <div className="view-toggle">
            <button
              className={`btn btn-icon ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
            >
              <FiGrid size={18} />
            </button>
            <button
              className={`btn btn-icon ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
            >
              <FiList size={18} />
            </button>
          </div>
        </div>

        {/* Results Count */}
        <div className="results-info">
          <span className="text-secondary">
            Showing {filteredJobs.length} of {activeJobs.length} opportunities
          </span>
        </div>

        {/* Job Cards */}
        {filteredJobs.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3 className="empty-title">No jobs found</h3>
            <p className="empty-message">
              {searchTerm || filterBranch !== 'all' || filterEligibility !== 'all'
                ? 'Try adjusting your filters or search terms'
                : 'No active job postings at the moment. Check back later!'}
            </p>
          </div>
        ) : (
          <div className={viewMode === 'grid' ? 'jobs-grid' : 'jobs-list'}>
            {filteredJobs.map(job => {
              const { eligible, reasons } = checkEligibility(user, job);
              const hasApplied = myApplications.some(a => a.jobId === job.id);
              const deadline = new Date(job.deadline);
              const isExpired = deadline < new Date();

              return (
                <Link to={`/student/jobs/${job.id}`} key={job.id} className="job-card">
                  <div className="job-header">
                    <div className="job-logo">
                      {job.company.logo ? (
                        <img src={job.company.logo} alt={job.company.name} />
                      ) : (
                        job.company.name.charAt(0)
                      )}
                    </div>
                    <div className="job-info">
                      <div className="job-company">{job.company.name}</div>
                      <h3 className="job-title">{job.role}</h3>
                      <div className="job-meta">
                        <span className="job-meta-item">
                          <FiMapPin size={14} />
                          {job.location}
                        </span>
                        <span className="job-meta-item job-salary">
                          <FiDollarSign size={14} />
                          {job.ctc}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="job-criteria">
                    <span>CGPA ≥ {job.eligibility.minCGPA}</span>
                    <span>•</span>
                    <span>{job.eligibility.allowedBranches.join(', ')}</span>
                    <span>•</span>
                    <span>{job.eligibility.maxBacklogs === 0 ? 'No backlogs' : `≤${job.eligibility.maxBacklogs} backlogs`}</span>
                  </div>

                  <div className={`job-eligibility ${eligible ? 'eligible' : 'not-eligible'}`}>
                    {eligible ? (
                      <>
                        <FiCheck size={16} />
                        <span>You are eligible for this position</span>
                      </>
                    ) : (
                      <>
                        <FiX size={16} />
                        <span>{reasons[0]}</span>
                      </>
                    )}
                  </div>

                  <div className="job-footer">
                    <span className="job-deadline">
                      <FiCalendar size={14} />
                      {isExpired ? 'Expired' : `Deadline: ${deadline.toLocaleDateString()}`}
                    </span>
                    {hasApplied ? (
                      <span className="badge badge-success">Applied</span>
                    ) : eligible && !isExpired ? (
                      <span className="badge badge-primary">Apply Now</span>
                    ) : null}
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>

      <style>{`
        .filters-bar {
          display: flex;
          gap: var(--space-md);
          margin-bottom: var(--space-lg);
          flex-wrap: wrap;
        }

        .search-box {
          flex: 1;
          min-width: 250px;
          position: relative;
        }

        .search-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
        }

        .search-box .form-input {
          padding-left: 2.75rem;
        }

        .filter-group {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          color: var(--text-secondary);
        }

        .filter-group .form-select {
          min-width: 150px;
        }

        .view-toggle {
          display: flex;
          gap: var(--space-xs);
          background: var(--bg-card);
          padding: var(--space-xs);
          border-radius: var(--radius-md);
          border: 1px solid var(--border);
        }

        .view-toggle .btn-icon {
          color: var(--text-secondary);
          background: transparent;
          border: none;
        }

        .view-toggle .btn-icon.active {
          color: var(--primary-light);
          background: rgba(99, 102, 241, 0.15);
        }

        .results-info {
          margin-bottom: var(--space-lg);
        }

        .jobs-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: var(--space-lg);
        }

        .jobs-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
        }

        .jobs-list .job-card {
          flex-direction: row;
          align-items: center;
        }

        .job-criteria {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-sm);
          font-size: 0.8125rem;
          color: var(--text-muted);
          margin-bottom: var(--space-md);
        }

        .job-eligibility {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          font-size: 0.875rem;
        }

        .job-deadline {
          display: flex;
          align-items: center;
          gap: var(--space-xs);
          font-size: 0.8125rem;
          color: var(--text-muted);
        }

        @media (max-width: 768px) {
          .filters-bar {
            flex-direction: column;
          }

          .jobs-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

export default JobListings;
