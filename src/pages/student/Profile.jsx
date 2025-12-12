import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { FiSave, FiUpload, FiCheck, FiX, FiPlus, FiTrash2 } from 'react-icons/fi';

function Profile() {
  const { user, updateProfile } = useAuth();
  const [formData, setFormData] = useState({
    fullName: user?.fullName || '',
    rollNumber: user?.rollNumber || '',
    phone: user?.phone || '',
    branch: user?.branch || '',
    year: user?.year || '',
    cgpa: user?.cgpa || '',
    tenthMarks: user?.tenthMarks || '',
    twelfthMarks: user?.twelfthMarks || '',
    hasBacklogs: user?.backlogs?.hasBacklogs || false,
    backlogCount: user?.backlogs?.count || 0,
    dob: user?.dob || '',
    skills: user?.skills || [],
    projects: user?.projects || [],
    internships: user?.internships || [],
    certifications: user?.certifications || [],
    github: user?.github || '',
    linkedin: user?.linkedin || '',
  });
  const [resumeFile, setResumeFile] = useState(null);
  const [newSkill, setNewSkill] = useState('');
  const [newProject, setNewProject] = useState('');
  const [newInternship, setNewInternship] = useState('');
  const [newCertification, setNewCertification] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleResumeChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf') {
      setResumeFile(file);
    } else {
      alert('Please upload a PDF file');
    }
  };

  const addToList = (listName, value, setter) => {
    if (value.trim()) {
      setFormData(prev => ({
        ...prev,
        [listName]: [...prev[listName], value.trim()]
      }));
      setter('');
    }
  };

  const removeFromList = (listName, index) => {
    setFormData(prev => ({
      ...prev,
      [listName]: prev[listName].filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    // Check if all required fields are filled
    const requiredFields = ['fullName', 'rollNumber', 'phone', 'branch', 'year', 'cgpa', 'tenthMarks', 'twelfthMarks', 'dob'];
    const isComplete = requiredFields.every(field => formData[field]);

    const updates = {
      ...formData,
      cgpa: parseFloat(formData.cgpa),
      tenthMarks: parseFloat(formData.tenthMarks),
      twelfthMarks: parseFloat(formData.twelfthMarks),
      backlogs: {
        hasBacklogs: formData.hasBacklogs,
        count: formData.hasBacklogs ? parseInt(formData.backlogCount) : 0
      },
      profileComplete: isComplete,
    };

    // Simulate save delay
    setTimeout(() => {
      updateProfile(updates);
      setSaving(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }, 500);
  };

  const branches = ['CSE', 'IT', 'ECE', 'EEE', 'MECH', 'CIVIL', 'CHEM'];
  const years = ['1st Year', '2nd Year', '3rd Year', '4th Year'];

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">My Profile</h1>
          <p className="page-subtitle">
            Keep your profile updated for the best placement opportunities
          </p>
        </div>

        {/* Verification Status */}
        <div className={`verification-banner ${user?.verified ? 'verified' : 'pending'}`}>
          {user?.verified ? (
            <>
              <FiCheck size={20} />
              <span>Your profile has been verified by the placement officer</span>
            </>
          ) : (
            <>
              <FiX size={20} />
              <span>Your profile is pending verification. Complete all required fields.</span>
            </>
          )}
        </div>

        <form onSubmit={handleSubmit}>
          <div className="profile-grid">
            {/* Personal Information */}
            <div className="card">
              <h3 className="card-title mb-lg">Personal Information</h3>
              
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label required">Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    className="form-input"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label required">Roll Number</label>
                  <input
                    type="text"
                    name="rollNumber"
                    className="form-input"
                    value={formData.rollNumber}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label required">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    className="form-input"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label required">Date of Birth</label>
                  <input
                    type="date"
                    name="dob"
                    className="form-input"
                    value={formData.dob}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">College Email</label>
                <input
                  type="email"
                  className="form-input"
                  value={user?.email || ''}
                  disabled
                  style={{ opacity: 0.7 }}
                />
                <span className="form-hint">Email cannot be changed</span>
              </div>
            </div>

            {/* Academic Information */}
            <div className="card">
              <h3 className="card-title mb-lg">Academic Information</h3>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label required">Branch/Department</label>
                  <select
                    name="branch"
                    className="form-select"
                    value={formData.branch}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Branch</option>
                    {branches.map(b => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label required">Current Year</label>
                  <select
                    name="year"
                    className="form-select"
                    value={formData.year}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Year</option>
                    {years.map(y => (
                      <option key={y} value={y}>{y}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label required">Current CGPA</label>
                  <input
                    type="number"
                    name="cgpa"
                    className="form-input"
                    value={formData.cgpa}
                    onChange={handleChange}
                    step="0.01"
                    min="0"
                    max="10"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label required">10th Marks (%)</label>
                  <input
                    type="number"
                    name="tenthMarks"
                    className="form-input"
                    value={formData.tenthMarks}
                    onChange={handleChange}
                    step="0.1"
                    min="0"
                    max="100"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label required">12th Marks (%)</label>
                  <input
                    type="number"
                    name="twelfthMarks"
                    className="form-input"
                    value={formData.twelfthMarks}
                    onChange={handleChange}
                    step="0.1"
                    min="0"
                    max="100"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Active Backlogs</label>
                  <div className="flex items-center gap-md mt-sm">
                    <label className="form-checkbox">
                      <input
                        type="checkbox"
                        name="hasBacklogs"
                        checked={formData.hasBacklogs}
                        onChange={handleChange}
                      />
                      <span>Yes, I have backlogs</span>
                    </label>
                    {formData.hasBacklogs && (
                      <input
                        type="number"
                        name="backlogCount"
                        className="form-input"
                        value={formData.backlogCount}
                        onChange={handleChange}
                        min="1"
                        style={{ width: '80px' }}
                        placeholder="Count"
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Resume Upload */}
            <div className="card">
              <h3 className="card-title mb-lg">Resume</h3>
              
              <div className="resume-upload">
                <input
                  type="file"
                  id="resume"
                  accept=".pdf"
                  onChange={handleResumeChange}
                  style={{ display: 'none' }}
                />
                <label htmlFor="resume" className="resume-upload-label">
                  <FiUpload size={24} />
                  <span>{resumeFile ? resumeFile.name : user?.resume?.name || 'Click to upload PDF'}</span>
                </label>
                <span className="form-hint">Upload your latest resume (PDF only, max 5MB)</span>
              </div>
            </div>

            {/* Skills */}
            <div className="card">
              <h3 className="card-title mb-lg">Skills</h3>
              
              <div className="tags-input">
                <div className="tags-list">
                  {formData.skills.map((skill, i) => (
                    <span key={i} className="tag">
                      {skill}
                      <button type="button" onClick={() => removeFromList('skills', i)}>
                        <FiX size={14} />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-sm">
                  <input
                    type="text"
                    className="form-input"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    placeholder="Add a skill"
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addToList('skills', newSkill, setNewSkill))}
                  />
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => addToList('skills', newSkill, setNewSkill)}
                  >
                    <FiPlus size={18} />
                  </button>
                </div>
              </div>
            </div>

            {/* Projects */}
            <div className="card">
              <h3 className="card-title mb-lg">Projects</h3>
              
              <div className="list-items">
                {formData.projects.map((project, i) => (
                  <div key={i} className="list-item">
                    <span>{project}</span>
                    <button type="button" onClick={() => removeFromList('projects', i)} className="btn btn-ghost btn-icon">
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-sm mt-md">
                <input
                  type="text"
                  className="form-input"
                  value={newProject}
                  onChange={(e) => setNewProject(e.target.value)}
                  placeholder="Add a project"
                />
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => addToList('projects', newProject, setNewProject)}
                >
                  <FiPlus size={18} />
                </button>
              </div>
            </div>

            {/* Internships */}
            <div className="card">
              <h3 className="card-title mb-lg">Internships</h3>
              
              <div className="list-items">
                {formData.internships.map((internship, i) => (
                  <div key={i} className="list-item">
                    <span>{internship}</span>
                    <button type="button" onClick={() => removeFromList('internships', i)} className="btn btn-ghost btn-icon">
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-sm mt-md">
                <input
                  type="text"
                  className="form-input"
                  value={newInternship}
                  onChange={(e) => setNewInternship(e.target.value)}
                  placeholder="Add an internship"
                />
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => addToList('internships', newInternship, setNewInternship)}
                >
                  <FiPlus size={18} />
                </button>
              </div>
            </div>

            {/* Certifications */}
            <div className="card">
              <h3 className="card-title mb-lg">Certifications</h3>
              
              <div className="list-items">
                {formData.certifications.map((cert, i) => (
                  <div key={i} className="list-item">
                    <span>{cert}</span>
                    <button type="button" onClick={() => removeFromList('certifications', i)} className="btn btn-ghost btn-icon">
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-sm mt-md">
                <input
                  type="text"
                  className="form-input"
                  value={newCertification}
                  onChange={(e) => setNewCertification(e.target.value)}
                  placeholder="Add a certification"
                />
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => addToList('certifications', newCertification, setNewCertification)}
                >
                  <FiPlus size={18} />
                </button>
              </div>
            </div>

            {/* Social Links */}
            <div className="card">
              <h3 className="card-title mb-lg">Social & Portfolio</h3>
              
              <div className="form-group">
                <label className="form-label">GitHub Profile</label>
                <input
                  type="url"
                  name="github"
                  className="form-input"
                  value={formData.github}
                  onChange={handleChange}
                  placeholder="https://github.com/username"
                />
              </div>

              <div className="form-group">
                <label className="form-label">LinkedIn Profile</label>
                <input
                  type="url"
                  name="linkedin"
                  className="form-input"
                  value={formData.linkedin}
                  onChange={handleChange}
                  placeholder="https://linkedin.com/in/username"
                />
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="save-bar">
            <div className="container flex justify-end gap-md">
              {saved && (
                <span className="text-success flex items-center gap-sm">
                  <FiCheck /> Profile saved successfully!
                </span>
              )}
              <button type="submit" className="btn btn-primary btn-lg" disabled={saving}>
                {saving ? (
                  <span className="spinner" style={{ width: '1.25rem', height: '1.25rem' }}></span>
                ) : (
                  <>
                    <FiSave size={18} />
                    Save Profile
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>

      <style>{`
        .verification-banner {
          display: flex;
          align-items: center;
          gap: var(--space-md);
          padding: var(--space-md) var(--space-lg);
          border-radius: var(--radius-md);
          margin-bottom: var(--space-xl);
          font-size: 0.9375rem;
        }

        .verification-banner.verified {
          background: var(--success-bg);
          color: var(--success);
        }

        .verification-banner.pending {
          background: var(--warning-bg);
          color: var(--warning);
        }

        .profile-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--space-lg);
          margin-bottom: 100px;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-md);
        }

        .resume-upload-label {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: var(--space-sm);
          padding: var(--space-xl);
          background: var(--bg-glass);
          border: 2px dashed var(--border);
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: all var(--transition-fast);
          color: var(--text-secondary);
        }

        .resume-upload-label:hover {
          border-color: var(--primary);
          color: var(--primary-light);
        }

        .tags-list {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-sm);
          margin-bottom: var(--space-md);
        }

        .tag {
          display: inline-flex;
          align-items: center;
          gap: var(--space-xs);
          padding: var(--space-xs) var(--space-sm);
          background: rgba(99, 102, 241, 0.15);
          color: var(--primary-light);
          border-radius: var(--radius-full);
          font-size: 0.875rem;
        }

        .tag button {
          background: none;
          border: none;
          color: inherit;
          cursor: pointer;
          display: flex;
          opacity: 0.7;
        }

        .tag button:hover {
          opacity: 1;
        }

        .list-items {
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
        }

        .list-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--space-sm) var(--space-md);
          background: var(--bg-glass);
          border-radius: var(--radius-sm);
        }

        .save-bar {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          padding: var(--space-md) 0;
          background: rgba(10, 10, 15, 0.95);
          backdrop-filter: blur(12px);
          border-top: 1px solid var(--border);
          z-index: 50;
        }

        @media (max-width: 768px) {
          .profile-grid {
            grid-template-columns: 1fr;
          }

          .form-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

export default Profile;
