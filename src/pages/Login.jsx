import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiMail, FiLock, FiUser, FiUserCheck } from 'react-icons/fi';

function Login() {
  const [role, setRole] = useState('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login, demoCredentials } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = login(email, password, role);
    
    setTimeout(() => {
      setLoading(false);
      if (result.success) {
        navigate(role === 'student' ? '/student' : '/officer');
      } else {
        setError(result.error);
      }
    }, 500);
  };

  const fillDemoCredentials = () => {
    const creds = role === 'student' ? demoCredentials.student : demoCredentials.officer;
    setEmail(creds.email);
    setPassword(creds.password);
  };

  return (
    <div className="login-page">
      <div className="login-container">
        {/* Left Side - Branding */}
        <div className="login-hero">
          <div className="login-hero-content">
            <div className="login-logo">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
            </div>
            <h1 className="text-gradient">PlaceMe</h1>
            <p>Your gateway to campus placements</p>
            
            <div className="login-features">
              <div className="feature-item">
                <span className="feature-icon">🎯</span>
                <span>Browse top company opportunities</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">📝</span>
                <span>One-click applications</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">📊</span>
                <span>Track your progress</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="login-form-section">
          <div className="login-form-container">
            <h2>Welcome Back</h2>
            <p className="text-secondary mb-lg">Sign in to continue to your dashboard</p>

            {/* Role Selector */}
            <div className="role-selector">
              <button 
                type="button"
                className={`role-btn ${role === 'student' ? 'active' : ''}`}
                onClick={() => { setRole('student'); setError(''); }}
              >
                <FiUser size={20} />
                <span>Student</span>
              </button>
              <button 
                type="button"
                className={`role-btn ${role === 'officer' ? 'active' : ''}`}
                onClick={() => { setRole('officer'); setError(''); }}
              >
                <FiUserCheck size={20} />
                <span>Placement Officer</span>
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div className="input-with-icon">
                  <FiMail className="input-icon" />
                  <input
                    type="email"
                    className="form-input"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <div className="input-with-icon">
                  <FiLock className="input-icon" />
                  <input
                    type="password"
                    className="form-input"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              {error && (
                <div className="form-error mb-md" style={{ textAlign: 'center' }}>
                  {error}
                </div>
              )}

              <button 
                type="submit" 
                className="btn btn-primary w-full"
                disabled={loading}
              >
                {loading ? <span className="spinner" style={{ width: '1.25rem', height: '1.25rem' }}></span> : 'Sign In'}
              </button>
            </form>

            {/* Demo Credentials */}
            <div className="demo-credentials">
              <p className="text-muted text-center mb-sm">Demo Mode</p>
              <button 
                type="button" 
                className="btn btn-secondary w-full"
                onClick={fillDemoCredentials}
              >
                Fill Demo Credentials
              </button>
              <div className="demo-hint">
                <p><strong>{role === 'student' ? 'Student' : 'Officer'}:</strong></p>
                <code>
                  {role === 'student' ? demoCredentials.student.email : demoCredentials.officer.email}
                </code>
                <code>
                  {role === 'student' ? demoCredentials.student.password : demoCredentials.officer.password}
                </code>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .login-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: var(--space-lg);
        }

        .login-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          max-width: 1000px;
          width: 100%;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius-xl);
          overflow: hidden;
          box-shadow: var(--shadow-lg);
        }

        .login-hero {
          background: linear-gradient(135deg, rgba(139, 21, 56, 0.1), rgba(212, 168, 75, 0.05));
          padding: var(--space-2xl);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .login-hero-content {
          text-align: center;
        }

        .login-logo {
          width: 80px;
          height: 80px;
          margin: 0 auto var(--space-lg);
          background: linear-gradient(135deg, var(--primary), var(--accent));
          border-radius: var(--radius-lg);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .login-logo svg {
          width: 48px;
          height: 48px;
        }

        .login-hero h1 {
          font-size: 2.5rem;
          margin-bottom: var(--space-sm);
        }

        .login-hero p {
          color: var(--text-secondary);
          margin-bottom: var(--space-xl);
        }

        .login-features {
          text-align: left;
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
        }

        .feature-item {
          display: flex;
          align-items: center;
          gap: var(--space-md);
          color: var(--text-secondary);
          font-size: 0.9375rem;
        }

        .feature-icon {
          font-size: 1.25rem;
        }

        .login-form-section {
          padding: var(--space-2xl);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .login-form-container {
          width: 100%;
          max-width: 360px;
        }

        .login-form-container h2 {
          font-size: 1.75rem;
          margin-bottom: var(--space-xs);
        }

        .role-selector {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-sm);
          margin-bottom: var(--space-xl);
        }

        .role-btn {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-sm);
          padding: var(--space-md);
          background: var(--bg-glass);
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          color: var(--text-secondary);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .role-btn:hover {
          border-color: var(--border-light);
          color: var(--text);
        }

        .role-btn.active {
          background: rgba(139, 21, 56, 0.1);
          border-color: var(--primary);
          color: var(--primary-light);
        }

        .input-with-icon {
          position: relative;
        }

        .input-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
        }

        .input-with-icon .form-input {
          padding-left: 2.75rem;
        }

        .demo-credentials {
          margin-top: var(--space-xl);
          padding-top: var(--space-lg);
          border-top: 1px solid var(--border);
        }

        .demo-hint {
          margin-top: var(--space-md);
          text-align: center;
          font-size: 0.8125rem;
          color: var(--text-muted);
        }

        .demo-hint code {
          display: block;
          background: var(--bg-glass);
          padding: var(--space-xs) var(--space-sm);
          border-radius: var(--radius-sm);
          margin-top: var(--space-xs);
          color: var(--text-secondary);
        }

        @media (max-width: 768px) {
          .login-container {
            grid-template-columns: 1fr;
          }

          .login-hero {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}

export default Login;
