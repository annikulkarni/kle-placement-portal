import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

// Demo users for testing
const DEMO_USERS = {
  students: [
    {
      id: 'STU001',
      email: 'john.doe@college.edu',
      password: 'student123',
      role: 'student',
      fullName: 'John Doe',
      rollNumber: '21CS001',
      phone: '9876543210',
      branch: 'CSE',
      year: '4th Year',
      cgpa: 8.5,
      tenthMarks: 92,
      twelfthMarks: 88,
      backlogs: { hasBacklogs: false, count: 0 },
      dob: '2001-05-15',
      resume: null,
      skills: ['JavaScript', 'React', 'Python', 'SQL'],
      projects: ['E-commerce Website', 'ML Image Classifier'],
      internships: ['Web Dev Intern at TechCorp'],
      certifications: ['AWS Cloud Practitioner'],
      github: 'github.com/johndoe',
      linkedin: 'linkedin.com/in/johndoe',
      profileComplete: true,
      verified: true,
      placed: false
    },
    {
      id: 'STU002',
      email: 'jane.smith@college.edu',
      password: 'student123',
      role: 'student',
      fullName: 'Jane Smith',
      rollNumber: '21EC002',
      phone: '9876543211',
      branch: 'ECE',
      year: '4th Year',
      cgpa: 7.8,
      tenthMarks: 85,
      twelfthMarks: 82,
      backlogs: { hasBacklogs: false, count: 0 },
      dob: '2001-08-22',
      resume: null,
      skills: ['Embedded Systems', 'VLSI', 'Python'],
      projects: ['IoT Home Automation'],
      internships: [],
      certifications: [],
      github: '',
      linkedin: '',
      profileComplete: true,
      verified: true,
      placed: false
    },
    {
      id: 'STU003',
      email: 'alex.kumar@college.edu',
      password: 'student123',
      role: 'student',
      fullName: 'Alex Kumar',
      rollNumber: '21IT003',
      phone: '9876543212',
      branch: 'IT',
      year: '4th Year',
      cgpa: 6.5,
      tenthMarks: 78,
      twelfthMarks: 75,
      backlogs: { hasBacklogs: true, count: 1 },
      dob: '2001-03-10',
      resume: null,
      skills: ['Java', 'Spring Boot'],
      projects: [],
      internships: [],
      certifications: [],
      github: '',
      linkedin: '',
      profileComplete: false,
      verified: false,
      placed: false
    }
  ],
  officers: [
    {
      id: 'OFF001',
      email: 'placement@college.edu',
      password: 'officer123',
      role: 'officer',
      fullName: 'Dr. Placement Officer',
      department: 'Training & Placement Cell'
    }
  ]
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for saved session
    const savedUser = localStorage.getItem('placement_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password, role) => {
    const users = role === 'student' ? DEMO_USERS.students : DEMO_USERS.officers;
    const foundUser = users.find(u => u.email === email && u.password === password);
    
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('placement_user', JSON.stringify(foundUser));
      return { success: true };
    }
    return { success: false, error: 'Invalid email or password' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('placement_user');
  };

  const updateProfile = (updates) => {
    if (!user || user.role !== 'student') return;
    
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    localStorage.setItem('placement_user', JSON.stringify(updatedUser));
    
    // Also update in the demo users (for persistence across logins in this session)
    const studentIndex = DEMO_USERS.students.findIndex(s => s.id === user.id);
    if (studentIndex !== -1) {
      DEMO_USERS.students[studentIndex] = updatedUser;
    }
  };

  const isAuthenticated = !!user;
  const isStudent = user?.role === 'student';
  const isOfficer = user?.role === 'officer';

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      login,
      logout,
      updateProfile,
      isAuthenticated,
      isStudent,
      isOfficer,
      demoCredentials: {
        student: { email: 'john.doe@college.edu', password: 'student123' },
        officer: { email: 'placement@college.edu', password: 'officer123' }
      }
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export { DEMO_USERS };
