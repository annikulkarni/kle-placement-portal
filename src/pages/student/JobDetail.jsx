import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import Modal from '../../components/Modal';
import { 
  FiArrowLeft, FiMapPin, FiDollarSign, FiCalendar, FiClock, 
  FiCheck, FiX, FiExternalLink, FiUser, FiBook, FiAward,
  FiBriefcase, FiFileText
} from 'react-icons/fi';

function JobDetail() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { getJob, applyToJob, getStudentApplications, checkEligibility } = useData();
  
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);

  const job = getJob(jobId);
  const myApplications = getStudentApplications(user?.id);
  const hasApplied = myApplications.some(a => a.jobId === jobId);

  if (!job) {
    return (
      <div className="page">
        <div className="container">
          <div className="empty-state">
            <h2>Job not found</h2>
            <p className="text-muted">This job posting may have been removed or doesn't exist.</p>
            <Link to="/student/jobs" className="btn btn-primary mt-lg">
              Browse All Jobs
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const { eligible, reasons } = checkEligibility(user, job);
  const deadline = new Date(job.deadline);
  const isExpired = deadline < new Date();

  const handleApply = () => {
    setApplying(true);
    setTimeout(() => {
      const result = applyToJob(user.id, job.id);
      setApplying(false);
      if (result.success) {
        setApplied(true);
        setTimeout(() => {
          setShowApplyModal(false);
          navigate('/student/applications');
        }, 1500);
      }
    }, 1000);
  };

  return (
    <div className="page">
      <div className="container">
        {/* Back Button */}
        <Link to="/student/jobs" className="back-link">
          <FiArrowLeft size={18} />
          Back to Jobs
        </Link>

        <div className="job-detail-grid">
          {/* Main Content */}
          <div className="job-main">
            {/* Header */}
            <div className="job-detail-header">
              <div className="job-logo-large">
                {job.company.logo ? (
                  <img src={job.company.logo} alt={job.company.name} />
                ) : (
                  job.company.name.charAt(0)
                )}
              </div>
              <div className="job-header-info">
                <div className="job-company-name">
                  {job.company.name}
                  {job.company.website && (
                    <a href={job.company.website} target="_blank" rel="noopener noreferrer" className="company-link">
                      <FiExternalLink size={14} />
                    </a>
                  )}
                </div>
                <h1 className="job-role">{job.role}</h1>
                <div className="job-detail-meta">
                  <span><FiMapPin size={16} /> {job.location}</span>
                  <span className="job-ctc"><FiDollarSign size={16} /> {job.ctc}</span>
                </div>
              </div>
            </div>

            {/* Job Description */}
            <div className="card">
              <h2 className="card-title mb-lg">
                <FiFileText size={20} />
                Job Description
              </h2>
              <div className="job-description">
                {job.jobDescription.split('\n').map((line, i) => (
                  <p key={i}>{line || <br />}</p>
                ))}
              </div>
            </div>

            {/* Selection Process */}
            <div className="card">
              <h2 className="card-title mb-lg">
                <FiBriefcase size={20} />
                Selection Process
              </h2>
              <div className="selection-process">
                {job.selectionProcess.split('→').map((step, i, arr) => (
                  <div key={i} className="process-step">
                    <div className="step-number">{i + 1}</div>
                    <div className="step-content">
                      <span>{step.trim()}</span>
                    </div>
                    {i < arr.length - 1 && <div className="step-arrow">→</div>}
                  </div>
                ))}
              </div>
            </div>

            {/* Additional Details */}
            {(job.bondDetails || job.specialRequirements) && (
              <div className="card">
                <h2 className="card-title mb-lg">Additional Information</h2>
                {job.bondDetails && (
                  <div className="info-item">
                    <strong>Bond Details:</strong> {job.bondDetails}
                  </div>
                )}
                {job.specialRequirements && (
                  <div className="info-item">
                    <strong>Special Requirements:</strong> {job.specialRequirements}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="job-sidebar">
            {/* Eligibility Card */}
            <div className={`eligibility-card ${eligible ? 'eligible' : 'not-eligible'}`}>
              <div className="eligibility-status">
                {eligible ? (
                  <>
                    <FiCheck size={24} />
                    <span>You are Eligible</span>
                  </>
                ) : (
                  <>
                    <FiX size={24} />
                    <span>Not Eligible</span>
                  </>
                )}
              </div>
              {!eligible && (
                <ul className="eligibility-reasons">
                  {reasons.map((reason, i) => (
                    <li key={i}>{reason}</li>
                  ))}
                </ul>
              )}
            </div>

            {/* Apply Button */}
            <div className="apply-section">
              {hasApplied ? (
                <div className="applied-status">
                  <FiCheck size={20} />
                  <span>You have already applied</span>
                </div>
              ) : isExpired ? (
                <div className="expired-status">
                  <FiClock size={20} />
                  <span>Application deadline has passed</span>
                </div>
              ) : eligible ? (
                <button className="btn btn-primary btn-lg w-full" onClick={() => setShowApplyModal(true)}>
                  Apply Now
                </button>
              ) : (
                <button className="btn btn-secondary btn-lg w-full" disabled>
                  Not Eligible to Apply
                </button>
              )}
            </div>

            {/* Eligibility Criteria */}
            <div className="card">
              <h3 className="card-title mb-md">
                <FiAward size={18} />
                Eligibility Criteria
              </h3>
              <div className="criteria-list">
                <div className="criteria-item">
                  <span className="criteria-label">Minimum CGPA</span>
                  <span className={`criteria-value ${user?.cgpa >= job.eligibility.minCGPA ? 'pass' : 'fail'}`}>
                    {job.eligibility.minCGPA}
                    {user?.cgpa >= job.eligibility.minCGPA ? <FiCheck size={14} /> : <FiX size={14} />}
                  </span>
                </div>
                <div className="criteria-item">
                  <span className="criteria-label">Allowed Branches</span>
                  <span className={`criteria-value ${job.eligibility.allowedBranches.includes(user?.branch) ? 'pass' : 'fail'}`}>
                    {job.eligibility.allowedBranches.join(', ')}
                  </span>
                </div>
                <div className="criteria-item">
                  <span className="criteria-label">Max Backlogs</span>
                  <span className={`criteria-value ${user?.backlogs?.count <= job.eligibility.maxBacklogs ? 'pass' : 'fail'}`}>
                    {job.eligibility.maxBacklogs === 0 ? 'None allowed' : `Up to ${job.eligibility.maxBacklogs}`}
                  </span>
                </div>
                <div className="criteria-item">
                  <span className="criteria-label">Passout Year</span>
                  <span className="criteria-value">{job.eligibility.passoutYear}</span>
                </div>
              </div>
            </div>

            {/* Important Dates */}
            <div className="card">
              <h3 className="card-title mb-md">
                <FiCalendar size={18} />
                Important Dates
              </h3>
              <div className="dates-list">
                <div className="date-item">
                  <span className="date-label">Application Deadline</span>
                  <span className={`date-value ${isExpired ? 'expired' : ''}`}>
                    {deadline.toLocaleDateString('en-IN', { 
                      day: 'numeric', 
                      month: 'short', 
                      year: 'numeric' 
                    })}
                  </span>
                </div>
                {job.interviewDates && (
                  <div className="date-item">
                    <span className="date-label">Interview Dates</span>
                    <span className="date-value">{job.interviewDates}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      <Modal
        isOpen={showApplyModal}
        onClose={() => !applying && setShowApplyModal(false)}
        title="Confirm Application"
        size="lg"
        footer={
          applied ? null : (
            <>
              <button className="btn btn-secondary" onClick={() => setShowApplyModal(false)} disabled={applying}>
                Cancel
              </button>
              <button className="btn btn-primary" onClick={handleApply} disabled={applying}>
                {applying ? <span className="spinner" style={{ width: '1.25rem', height: '1.25rem' }}></span> : 'Confirm & Apply'}
              </button>
            </>
          )
        }
      >
        {applied ? (
          <div className="apply-success">
            <div className="success-icon">
              <FiCheck size={48} />
            </div>
            <h3>Application Submitted!</h3>
            <p className="text-secondary">Redirecting to your applications...</p>
          </div>
        ) : (
          <>
            <p className="mb-lg text-secondary">
              The following information from your profile will be submitted with this application:
            </p>
            
            <div className="preview-section">
              <h4><FiUser size={16} /> Personal Information</h4>
              <div className="preview-grid">
                <div><strong>Name:</strong> {user?.fullName}</div>
                <div><strong>Roll No:</strong> {user?.rollNumber}</div>
                <div><strong>Email:</strong> {user?.email}</div>
                <div><strong>Phone:</strong> {user?.phone}</div>
              </div>
            </div>

            <div className="preview-section">
              <h4><FiBook size={16} /> Academic Information</h4>
              <div className="preview-grid">
                <div><strong>Branch:</strong> {user?.branch}</div>
                <div><strong>CGPA:</strong> {user?.cgpa}</div>
                <div><strong>10th:</strong> {user?.tenthMarks}%</div>
                <div><strong>12th:</strong> {user?.twelfthMarks}%</div>
              </div>
            </div>

            {user?.skills?.length > 0 && (
              <div className="preview-section">
                <h4><FiAward size={16} /> Skills</h4>
                <div className="preview-tags">
                  {user.skills.map((skill, i) => (
                    <span key={i} className="badge badge-primary">{skill}</span>
                  ))}
                </div>
              </div>
            )}

            <div className="preview-note">
              <strong>Note:</strong> Your resume will also be attached to this application.
            </div>
          </>
        )}
      </Modal>

      <style>{`
        .back-link {
          display: inline-flex;
          align-items: center;
          gap: var(--space-sm);
          color: var(--text-secondary);
          margin-bottom: var(--space-xl);
          transition: color var(--transition-fast);
        }

        .back-link:hover {
          color: var(--text);
        }

        .job-detail-grid {
          display: grid;
          grid-template-columns: 1fr 380px;
          gap: var(--space-xl);
        }

        .job-main {
          display: flex;
          flex-direction: column;
          gap: var(--space-lg);
        }

        .job-detail-header {
          display: flex;
          gap: var(--space-lg);
          padding: var(--space-xl);
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
        }

        .job-logo-large {
          width: 80px;
          height: 80px;
          border-radius: var(--radius-lg);
          background: linear-gradient(135deg, var(--primary), var(--accent));
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          font-weight: 700;
          color: white;
          flex-shrink: 0;
        }

        .job-header-info {
          flex: 1;
        }

        .job-company-name {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          color: var(--text-secondary);
          font-size: 0.9375rem;
          margin-bottom: var(--space-sm);
        }

        .company-link {
          color: var(--text-muted);
        }

        .company-link:hover {
          color: var(--primary-light);
        }

        .job-role {
          font-size: 1.75rem;
          margin-bottom: var(--space-md);
        }

        .job-detail-meta {
          display: flex;
          gap: var(--space-lg);
          color: var(--text-secondary);
        }

        .job-detail-meta span {
          display: flex;
          align-items: center;
          gap: var(--space-xs);
        }

        .job-ctc {
          color: var(--success);
          font-weight: 500;
        }

        .job-description {
          color: var(--text-secondary);
          line-height: 1.8;
        }

        .job-description p {
          margin-bottom: var(--space-sm);
        }

        .selection-process {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-md);
          align-items: center;
        }

        .process-step {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
        }

        .step-number {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: var(--primary);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.875rem;
          font-weight: 600;
        }

        .step-arrow {
          color: var(--text-muted);
          margin: 0 var(--space-sm);
        }

        .info-item {
          padding: var(--space-md);
          background: var(--bg-glass);
          border-radius: var(--radius-md);
          margin-bottom: var(--space-sm);
        }

        .job-sidebar {
          display: flex;
          flex-direction: column;
          gap: var(--space-lg);
        }

        .eligibility-card {
          padding: var(--space-lg);
          border-radius: var(--radius-lg);
          border: 1px solid;
        }

        .eligibility-card.eligible {
          background: var(--success-bg);
          border-color: var(--success);
        }

        .eligibility-card.not-eligible {
          background: var(--danger-bg);
          border-color: var(--danger);
        }

        .eligibility-status {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          font-size: 1.125rem;
          font-weight: 600;
        }

        .eligibility-card.eligible .eligibility-status {
          color: var(--success);
        }

        .eligibility-card.not-eligible .eligibility-status {
          color: var(--danger);
        }

        .eligibility-reasons {
          margin-top: var(--space-md);
          padding-left: var(--space-lg);
          color: var(--danger);
          font-size: 0.875rem;
        }

        .eligibility-reasons li {
          margin-bottom: var(--space-xs);
        }

        .apply-section {
          margin-bottom: var(--space-md);
        }

        .applied-status,
        .expired-status {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-sm);
          padding: var(--space-md);
          border-radius: var(--radius-md);
          font-weight: 500;
        }

        .applied-status {
          background: var(--success-bg);
          color: var(--success);
        }

        .expired-status {
          background: var(--danger-bg);
          color: var(--danger);
        }

        .criteria-list,
        .dates-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
        }

        .criteria-item,
        .date-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: var(--space-sm);
          background: var(--bg-glass);
          border-radius: var(--radius-sm);
        }

        .criteria-label,
        .date-label {
          font-size: 0.875rem;
          color: var(--text-secondary);
        }

        .criteria-value {
          display: flex;
          align-items: center;
          gap: var(--space-xs);
          font-size: 0.875rem;
          font-weight: 500;
        }

        .criteria-value.pass {
          color: var(--success);
        }

        .criteria-value.fail {
          color: var(--danger);
        }

        .date-value {
          font-weight: 500;
        }

        .date-value.expired {
          color: var(--danger);
        }

        .apply-success {
          text-align: center;
          padding: var(--space-xl);
        }

        .success-icon {
          width: 80px;
          height: 80px;
          margin: 0 auto var(--space-lg);
          border-radius: 50%;
          background: var(--success-bg);
          color: var(--success);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .preview-section {
          margin-bottom: var(--space-lg);
          padding: var(--space-md);
          background: var(--bg-glass);
          border-radius: var(--radius-md);
        }

        .preview-section h4 {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          font-size: 0.9375rem;
          margin-bottom: var(--space-md);
          color: var(--text-secondary);
        }

        .preview-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--space-sm);
          font-size: 0.875rem;
        }

        .preview-tags {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-xs);
        }

        .preview-note {
          padding: var(--space-md);
          background: var(--info-bg);
          border-radius: var(--radius-sm);
          font-size: 0.875rem;
          color: var(--info);
        }

        @media (max-width: 1024px) {
          .job-detail-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          .job-detail-header {
            flex-direction: column;
            align-items: center;
            text-align: center;
          }

          .job-detail-meta {
            justify-content: center;
            flex-wrap: wrap;
          }
        }
      `}</style>
    </div>
  );
}

export default JobDetail;
