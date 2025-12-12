import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { FiSave, FiEye, FiArrowLeft } from 'react-icons/fi';

function PostJob() {
  const { user } = useAuth();
  const { addJob } = useData();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    companyName: '',
    companyLogo: '',
    companyWebsite: '',
    role: '',
    location: '',
    ctc: '',
    jobDescription: '',
    minCGPA: 7.0,
    allowedBranches: [],
    maxBacklogs: 0,
    passoutYear: 2025,
    selectionProcess: '',
    interviewDates: '',
    bondDetails: '',
    specialRequirements: '',
    deadline: ''
  });

  const [showPreview, setShowPreview] = useState(false);
  const [saving, setSaving] = useState(false);

  const branches = ['CSE', 'IT', 'ECE', 'EEE', 'MECH', 'CIVIL', 'CHEM'];

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) : value
    }));
  };

  const handleBranchToggle = (branch) => {
    setFormData(prev => ({
      ...prev,
      allowedBranches: prev.allowedBranches.includes(branch)
        ? prev.allowedBranches.filter(b => b !== branch)
        : [...prev.allowedBranches, branch]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaving(true);

    const jobData = {
      postedBy: user.id,
      deadline: formData.deadline,
      company: {
        name: formData.companyName,
        logo: formData.companyLogo || null,
        website: formData.companyWebsite
      },
      role: formData.role,
      location: formData.location,
      ctc: formData.ctc,
      jobDescription: formData.jobDescription,
      eligibility: {
        minCGPA: formData.minCGPA,
        allowedBranches: formData.allowedBranches,
        maxBacklogs: formData.maxBacklogs,
        passoutYear: formData.passoutYear
      },
      selectionProcess: formData.selectionProcess,
      interviewDates: formData.interviewDates,
      bondDetails: formData.bondDetails,
      specialRequirements: formData.specialRequirements
    };

    setTimeout(() => {
      addJob(jobData);
      setSaving(false);
      navigate('/officer/jobs');
    }, 1000);
  };

  return (
    <div className="page">
      <div className="container">
        <button onClick={() => navigate(-1)} className="back-link">
          <FiArrowLeft size={18} />
          Back
        </button>

        <div className="page-header">
          <h1 className="page-title">Post New Job</h1>
          <p className="page-subtitle">
            Create a new placement opportunity for students
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="post-job-grid">
            {/* Company Information */}
            <div className="card">
              <h3 className="card-title mb-lg">Company Information</h3>

              <div className="form-group">
                <label className="form-label required">Company Name</label>
                <input
                  type="text"
                  name="companyName"
                  className="form-input"
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="e.g., Tech Corp India Pvt Ltd"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Company Logo URL</label>
                  <input
                    type="url"
                    name="companyLogo"
                    className="form-input"
                    value={formData.companyLogo}
                    onChange={handleChange}
                    placeholder="https://..."
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Website</label>
                  <input
                    type="url"
                    name="companyWebsite"
                    className="form-input"
                    value={formData.companyWebsite}
                    onChange={handleChange}
                    placeholder="https://company.com"
                  />
                </div>
              </div>
            </div>

            {/* Job Details */}
            <div className="card">
              <h3 className="card-title mb-lg">Job Details</h3>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label required">Job Role</label>
                  <input
                    type="text"
                    name="role"
                    className="form-input"
                    value={formData.role}
                    onChange={handleChange}
                    placeholder="e.g., Software Developer"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label required">Location</label>
                  <input
                    type="text"
                    name="location"
                    className="form-input"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="e.g., Bangalore / Remote"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label required">CTC / Salary Package</label>
                <input
                  type="text"
                  name="ctc"
                  className="form-input"
                  value={formData.ctc}
                  onChange={handleChange}
                  placeholder="e.g., ₹8-10 LPA"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label required">Job Description</label>
                <textarea
                  name="jobDescription"
                  className="form-textarea"
                  value={formData.jobDescription}
                  onChange={handleChange}
                  placeholder="Enter the complete job description as provided by the company..."
                  rows={8}
                  required
                />
              </div>
            </div>

            {/* Eligibility Criteria */}
            <div className="card">
              <h3 className="card-title mb-lg">Eligibility Criteria</h3>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label required">Minimum CGPA</label>
                  <input
                    type="number"
                    name="minCGPA"
                    className="form-input"
                    value={formData.minCGPA}
                    onChange={handleChange}
                    step="0.1"
                    min="0"
                    max="10"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label required">Max Backlogs Allowed</label>
                  <input
                    type="number"
                    name="maxBacklogs"
                    className="form-input"
                    value={formData.maxBacklogs}
                    onChange={handleChange}
                    min="0"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label required">Allowed Branches</label>
                <div className="branch-selector">
                  {branches.map(branch => (
                    <button
                      key={branch}
                      type="button"
                      className={`branch-btn ${formData.allowedBranches.includes(branch) ? 'active' : ''}`}
                      onClick={() => handleBranchToggle(branch)}
                    >
                      {branch}
                    </button>
                  ))}
                </div>
                {formData.allowedBranches.length === 0 && (
                  <span className="form-error">Select at least one branch</span>
                )}
              </div>

              <div className="form-group">
                <label className="form-label required">Passout Year</label>
                <select
                  name="passoutYear"
                  className="form-select"
                  value={formData.passoutYear}
                  onChange={handleChange}
                  required
                >
                  <option value={2024}>2024</option>
                  <option value={2025}>2025</option>
                  <option value={2026}>2026</option>
                </select>
              </div>
            </div>

            {/* Selection Process */}
            <div className="card">
              <h3 className="card-title mb-lg">Selection Process & Dates</h3>

              <div className="form-group">
                <label className="form-label required">Selection Process</label>
                <input
                  type="text"
                  name="selectionProcess"
                  className="form-input"
                  value={formData.selectionProcess}
                  onChange={handleChange}
                  placeholder="e.g., Online Test → Technical Interview → HR Interview"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label required">Application Deadline</label>
                  <input
                    type="datetime-local"
                    name="deadline"
                    className="form-input"
                    value={formData.deadline}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Interview Dates (Tentative)</label>
                  <input
                    type="text"
                    name="interviewDates"
                    className="form-input"
                    value={formData.interviewDates}
                    onChange={handleChange}
                    placeholder="e.g., Jan 15-17, 2025"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Bond Details</label>
                  <input
                    type="text"
                    name="bondDetails"
                    className="form-input"
                    value={formData.bondDetails}
                    onChange={handleChange}
                    placeholder="e.g., 2 years service agreement"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Special Requirements</label>
                  <input
                    type="text"
                    name="specialRequirements"
                    className="form-input"
                    value={formData.specialRequirements}
                    onChange={handleChange}
                    placeholder="e.g., Must be willing to relocate"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={() => setShowPreview(true)}>
              <FiEye size={18} />
              Preview
            </button>
            <button 
              type="submit" 
              className="btn btn-primary btn-lg"
              disabled={saving || formData.allowedBranches.length === 0}
            >
              {saving ? (
                <span className="spinner" style={{ width: '1.25rem', height: '1.25rem' }}></span>
              ) : (
                <>
                  <FiSave size={18} />
                  Publish Job
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      <style>{`
        .back-link {
          display: inline-flex;
          align-items: center;
          gap: var(--space-sm);
          color: var(--text-secondary);
          margin-bottom: var(--space-lg);
          background: none;
          border: none;
          cursor: pointer;
          font-size: 0.9375rem;
        }

        .back-link:hover {
          color: var(--text);
        }

        .post-job-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--space-lg);
          margin-bottom: var(--space-xl);
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-md);
        }

        .branch-selector {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-sm);
        }

        .branch-btn {
          padding: var(--space-sm) var(--space-md);
          background: var(--bg-glass);
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          color: var(--text-secondary);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .branch-btn:hover {
          border-color: var(--border-light);
        }

        .branch-btn.active {
          background: rgba(99, 102, 241, 0.15);
          border-color: var(--primary);
          color: var(--primary-light);
        }

        .form-actions {
          display: flex;
          justify-content: flex-end;
          gap: var(--space-md);
        }

        @media (max-width: 1024px) {
          .post-job-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          .form-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

export default PostJob;
