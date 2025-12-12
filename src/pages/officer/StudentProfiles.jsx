import { useState, useMemo } from 'react';
import { useData } from '../../context/DataContext';
import Modal from '../../components/Modal';
import { FiSearch, FiFilter, FiCheck, FiX, FiUser, FiMail, FiPhone, FiBook } from 'react-icons/fi';

function StudentProfiles() {
  const { students, verifyStudent, getStudentApplications, applications } = useData();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBranch, setFilterBranch] = useState('all');
  const [filterVerified, setFilterVerified] = useState('all');
  const [selectedStudent, setSelectedStudent] = useState(null);

  const filteredStudents = useMemo(() => {
    return students.filter(student => {
      // Search
      const searchMatch = 
        student.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.email.toLowerCase().includes(searchTerm.toLowerCase());
      
      if (!searchMatch) return false;

      // Branch filter
      if (filterBranch !== 'all' && student.branch !== filterBranch) return false;

      // Verified filter
      if (filterVerified === 'verified' && !student.verified) return false;
      if (filterVerified === 'pending' && student.verified) return false;

      return true;
    });
  }, [students, searchTerm, filterBranch, filterVerified]);

  const getStudentStats = (studentId) => {
    const apps = applications.filter(a => a.studentId === studentId);
    return {
      applied: apps.length,
      shortlisted: apps.filter(a => a.status === 'shortlisted').length,
      selected: apps.filter(a => a.status === 'selected').length
    };
  };

  const branches = ['CSE', 'IT', 'ECE', 'EEE', 'MECH', 'CIVIL'];

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Student Profiles</h1>
          <p className="page-subtitle">
            View and verify student profiles
          </p>
        </div>

        {/* Filters */}
        <div className="filters-bar">
          <div className="search-box">
            <FiSearch className="search-icon" />
            <input
              type="text"
              className="form-input"
              placeholder="Search by name, roll number, or email..."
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
              value={filterVerified}
              onChange={(e) => setFilterVerified(e.target.value)}
            >
              <option value="all">All Students</option>
              <option value="verified">Verified</option>
              <option value="pending">Pending Verification</option>
            </select>
          </div>
        </div>

        {/* Results */}
        <div className="results-info mb-md">
          <span className="text-secondary">
            {filteredStudents.length} student(s) found
          </span>
        </div>

        {/* Students Grid */}
        {filteredStudents.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">👥</div>
            <h3 className="empty-title">No students found</h3>
            <p className="empty-message">
              Try adjusting your filters
            </p>
          </div>
        ) : (
          <div className="students-grid">
            {filteredStudents.map(student => {
              const stats = getStudentStats(student.id);
              
              return (
                <div key={student.id} className="student-card" onClick={() => setSelectedStudent(student)}>
                  <div className="student-card-header">
                    <div className="student-avatar">
                      {student.fullName.charAt(0)}
                    </div>
                    <div className="student-info">
                      <h3>{student.fullName}</h3>
                      <p>{student.rollNumber}</p>
                    </div>
                    <div className={`verification-badge ${student.verified ? 'verified' : 'pending'}`}>
                      {student.verified ? <FiCheck size={14} /> : <FiX size={14} />}
                      {student.verified ? 'Verified' : 'Pending'}
                    </div>
                  </div>

                  <div className="student-details">
                    <div className="detail-row">
                      <span>Branch</span>
                      <span>{student.branch}</span>
                    </div>
                    <div className="detail-row">
                      <span>CGPA</span>
                      <span className={student.cgpa >= 7.5 ? 'text-success' : ''}>{student.cgpa}</span>
                    </div>
                    <div className="detail-row">
                      <span>Backlogs</span>
                      <span className={student.backlogs?.count > 0 ? 'text-danger' : ''}>
                        {student.backlogs?.count || 0}
                      </span>
                    </div>
                  </div>

                  <div className="student-stats">
                    <div className="stat">
                      <span className="stat-value">{stats.applied}</span>
                      <span className="stat-label">Applied</span>
                    </div>
                    <div className="stat">
                      <span className="stat-value">{stats.shortlisted}</span>
                      <span className="stat-label">Shortlisted</span>
                    </div>
                    <div className="stat">
                      <span className="stat-value">{stats.selected}</span>
                      <span className="stat-label">Selected</span>
                    </div>
                  </div>

                  <div className="student-card-footer">
                    <span className={`profile-status ${student.profileComplete ? 'complete' : 'incomplete'}`}>
                      {student.profileComplete ? '✓ Profile Complete' : '○ Profile Incomplete'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Student Detail Modal */}
      <Modal
        isOpen={!!selectedStudent}
        onClose={() => setSelectedStudent(null)}
        title="Student Profile"
        size="lg"
      >
        {selectedStudent && (
          <div className="student-detail">
            <div className="student-detail-header">
              <div className="student-avatar-lg">
                {selectedStudent.fullName.charAt(0)}
              </div>
              <div>
                <h3>{selectedStudent.fullName}</h3>
                <p className="text-secondary">{selectedStudent.rollNumber} • {selectedStudent.branch}</p>
                <div className={`verification-badge ${selectedStudent.verified ? 'verified' : 'pending'}`} style={{ marginTop: 'var(--space-sm)' }}>
                  {selectedStudent.verified ? <FiCheck size={14} /> : <FiX size={14} />}
                  {selectedStudent.verified ? 'Verified' : 'Pending Verification'}
                </div>
              </div>
            </div>

            <div className="detail-sections">
              <div className="detail-section">
                <h4><FiUser size={16} /> Contact</h4>
                <div className="detail-grid">
                  <div><FiMail size={14} /> {selectedStudent.email}</div>
                  <div><FiPhone size={14} /> {selectedStudent.phone}</div>
                </div>
              </div>

              <div className="detail-section">
                <h4><FiBook size={16} /> Academics</h4>
                <div className="detail-grid">
                  <div><strong>CGPA:</strong> {selectedStudent.cgpa}</div>
                  <div><strong>Year:</strong> {selectedStudent.year}</div>
                  <div><strong>10th:</strong> {selectedStudent.tenthMarks}%</div>
                  <div><strong>12th:</strong> {selectedStudent.twelfthMarks}%</div>
                  <div><strong>Backlogs:</strong> {selectedStudent.backlogs?.count || 0}</div>
                  <div><strong>DOB:</strong> {selectedStudent.dob}</div>
                </div>
              </div>

              {selectedStudent.skills?.length > 0 && (
                <div className="detail-section">
                  <h4>Skills</h4>
                  <div className="tags">
                    {selectedStudent.skills.map((skill, i) => (
                      <span key={i} className="badge badge-primary">{skill}</span>
                    ))}
                  </div>
                </div>
              )}

              {selectedStudent.projects?.length > 0 && (
                <div className="detail-section">
                  <h4>Projects</h4>
                  <ul className="detail-list">
                    {selectedStudent.projects.map((project, i) => (
                      <li key={i}>{project}</li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedStudent.internships?.length > 0 && (
                <div className="detail-section">
                  <h4>Internships</h4>
                  <ul className="detail-list">
                    {selectedStudent.internships.map((internship, i) => (
                      <li key={i}>{internship}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="verification-action">
              {selectedStudent.verified ? (
                <button 
                  className="btn btn-secondary"
                  onClick={() => {
                    verifyStudent(selectedStudent.id, false);
                    setSelectedStudent({ ...selectedStudent, verified: false });
                  }}
                >
                  <FiX size={16} />
                  Remove Verification
                </button>
              ) : (
                <button 
                  className="btn btn-success"
                  onClick={() => {
                    verifyStudent(selectedStudent.id, true);
                    setSelectedStudent({ ...selectedStudent, verified: true });
                  }}
                >
                  <FiCheck size={16} />
                  Verify Profile
                </button>
              )}
            </div>
          </div>
        )}
      </Modal>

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

        .students-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: var(--space-lg);
        }

        .student-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          padding: var(--space-lg);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .student-card:hover {
          border-color: var(--border-light);
          background: var(--bg-card-hover);
        }

        .student-card-header {
          display: flex;
          align-items: flex-start;
          gap: var(--space-md);
          margin-bottom: var(--space-md);
        }

        .student-avatar {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--primary), var(--accent));
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          color: white;
          font-size: 1.25rem;
          flex-shrink: 0;
        }

        .student-info {
          flex: 1;
        }

        .student-info h3 {
          font-size: 1rem;
          margin-bottom: var(--space-xs);
        }

        .student-info p {
          font-size: 0.875rem;
          color: var(--text-muted);
        }

        .verification-badge {
          display: inline-flex;
          align-items: center;
          gap: var(--space-xs);
          padding: var(--space-xs) var(--space-sm);
          border-radius: var(--radius-full);
          font-size: 0.75rem;
          font-weight: 500;
        }

        .verification-badge.verified {
          background: var(--success-bg);
          color: var(--success);
        }

        .verification-badge.pending {
          background: var(--warning-bg);
          color: var(--warning);
        }

        .student-details {
          display: flex;
          flex-direction: column;
          gap: var(--space-xs);
          padding: var(--space-md);
          background: var(--bg-glass);
          border-radius: var(--radius-md);
          margin-bottom: var(--space-md);
        }

        .detail-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.875rem;
        }

        .detail-row span:first-child {
          color: var(--text-muted);
        }

        .student-stats {
          display: flex;
          gap: var(--space-md);
          margin-bottom: var(--space-md);
        }

        .stat {
          flex: 1;
          text-align: center;
          padding: var(--space-sm);
          background: var(--bg-glass);
          border-radius: var(--radius-sm);
        }

        .stat-value {
          display: block;
          font-size: 1.25rem;
          font-weight: 600;
        }

        .stat-label {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .profile-status {
          font-size: 0.8125rem;
        }

        .profile-status.complete {
          color: var(--success);
        }

        .profile-status.incomplete {
          color: var(--text-muted);
        }

        .student-avatar-lg {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--primary), var(--accent));
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          color: white;
          font-size: 1.75rem;
        }

        .student-detail-header {
          display: flex;
          align-items: center;
          gap: var(--space-lg);
          margin-bottom: var(--space-xl);
        }

        .detail-sections {
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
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

        .tags {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-xs);
        }

        .detail-list {
          margin: 0;
          padding-left: var(--space-lg);
          font-size: 0.875rem;
        }

        .detail-list li {
          margin-bottom: var(--space-xs);
        }

        .verification-action {
          margin-top: var(--space-xl);
          padding-top: var(--space-lg);
          border-top: 1px solid var(--border);
          display: flex;
          justify-content: flex-end;
        }
      `}</style>
    </div>
  );
}

export default StudentProfiles;
