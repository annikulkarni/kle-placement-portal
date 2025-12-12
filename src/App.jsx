import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';

// Pages
import Login from './pages/Login';
import StudentDashboard from './pages/student/Dashboard';
import StudentProfile from './pages/student/Profile';
import JobListings from './pages/student/JobListings';
import JobDetail from './pages/student/JobDetail';
import MyApplications from './pages/student/MyApplications';
import OfficerDashboard from './pages/officer/Dashboard';
import PostJob from './pages/officer/PostJob';
import ManageJobs from './pages/officer/ManageJobs';
import Applications from './pages/officer/Applications';
import StudentProfiles from './pages/officer/StudentProfiles';

// Components
import Navbar from './components/Navbar';
import Toast from './components/Toast';

// Protected Route Component
function ProtectedRoute({ children, allowedRole }) {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center" style={{ minHeight: '100vh' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRole && user?.role !== allowedRole) {
    return <Navigate to={user?.role === 'student' ? '/student' : '/officer'} replace />;
  }

  return children;
}

// Layout with Navbar
function AppLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}

function AppRoutes() {
  const { isAuthenticated, user } = useAuth();

  return (
    <Routes>
      {/* Public Route */}
      <Route 
        path="/login" 
        element={
          isAuthenticated 
            ? <Navigate to={user?.role === 'student' ? '/student' : '/officer'} replace />
            : <Login />
        } 
      />

      {/* Student Routes */}
      <Route path="/student" element={
        <ProtectedRoute allowedRole="student">
          <AppLayout>
            <StudentDashboard />
          </AppLayout>
        </ProtectedRoute>
      } />
      <Route path="/student/profile" element={
        <ProtectedRoute allowedRole="student">
          <AppLayout>
            <StudentProfile />
          </AppLayout>
        </ProtectedRoute>
      } />
      <Route path="/student/jobs" element={
        <ProtectedRoute allowedRole="student">
          <AppLayout>
            <JobListings />
          </AppLayout>
        </ProtectedRoute>
      } />
      <Route path="/student/jobs/:jobId" element={
        <ProtectedRoute allowedRole="student">
          <AppLayout>
            <JobDetail />
          </AppLayout>
        </ProtectedRoute>
      } />
      <Route path="/student/applications" element={
        <ProtectedRoute allowedRole="student">
          <AppLayout>
            <MyApplications />
          </AppLayout>
        </ProtectedRoute>
      } />

      {/* Officer Routes */}
      <Route path="/officer" element={
        <ProtectedRoute allowedRole="officer">
          <AppLayout>
            <OfficerDashboard />
          </AppLayout>
        </ProtectedRoute>
      } />
      <Route path="/officer/post-job" element={
        <ProtectedRoute allowedRole="officer">
          <AppLayout>
            <PostJob />
          </AppLayout>
        </ProtectedRoute>
      } />
      <Route path="/officer/jobs" element={
        <ProtectedRoute allowedRole="officer">
          <AppLayout>
            <ManageJobs />
          </AppLayout>
        </ProtectedRoute>
      } />
      <Route path="/officer/applications" element={
        <ProtectedRoute allowedRole="officer">
          <AppLayout>
            <Applications />
          </AppLayout>
        </ProtectedRoute>
      } />
      <Route path="/officer/students" element={
        <ProtectedRoute allowedRole="officer">
          <AppLayout>
            <StudentProfiles />
          </AppLayout>
        </ProtectedRoute>
      } />

      {/* Default Redirect */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <DataProvider>
          <AppRoutes />
          <Toast />
        </DataProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
