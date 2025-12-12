import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  FiHome, FiUser, FiBriefcase, FiFileText, FiLogOut, 
  FiUsers, FiPlusCircle, FiList, FiClipboard 
} from 'react-icons/fi';

function Navbar() {
  const { user, logout, isStudent, isOfficer } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const studentLinks = [
    { to: '/student', icon: FiHome, label: 'Dashboard' },
    { to: '/student/jobs', icon: FiBriefcase, label: 'Jobs' },
    { to: '/student/applications', icon: FiFileText, label: 'Applications' },
    { to: '/student/profile', icon: FiUser, label: 'Profile' },
  ];

  const officerLinks = [
    { to: '/officer', icon: FiHome, label: 'Dashboard' },
    { to: '/officer/post-job', icon: FiPlusCircle, label: 'Post Job' },
    { to: '/officer/jobs', icon: FiList, label: 'Manage Jobs' },
    { to: '/officer/applications', icon: FiClipboard, label: 'Applications' },
    { to: '/officer/students', icon: FiUsers, label: 'Students' },
  ];

  const links = isStudent ? studentLinks : officerLinks;

  const getInitials = (name) => {
    if (!name) return '?';
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  return (
    <nav className="navbar">
      <div className="container navbar-content">
        <Link to={isStudent ? '/student' : '/officer'} className="navbar-brand">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
          <span className="text-gradient">PlaceMe</span>
        </Link>

        <ul className="navbar-nav">
          {links.map(link => (
            <li key={link.to}>
              <Link 
                to={link.to} 
                className={`nav-link ${location.pathname === link.to ? 'active' : ''}`}
              >
                <link.icon size={18} />
                <span>{link.label}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="navbar-user">
          <div className="user-avatar">
            {getInitials(user?.fullName)}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{user?.fullName}</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'capitalize' }}>
              {user?.role}
            </span>
          </div>
          <button onClick={handleLogout} className="btn btn-ghost btn-icon" title="Logout">
            <FiLogOut size={18} />
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
