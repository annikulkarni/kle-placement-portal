import { createContext, useContext, useState, useEffect } from 'react';
import { DEMO_USERS } from './AuthContext';

const DataContext = createContext(null);

// Seed data for jobs
const INITIAL_JOBS = [
  {
    id: 'JOB001',
    postedBy: 'OFF001',
    postedAt: '2025-12-01T10:00:00',
    deadline: '2025-12-20T23:59:59',
    company: {
      name: 'Tech Corp India Pvt Ltd',
      logo: null,
      website: 'https://techcorp.com'
    },
    role: 'Software Developer',
    location: 'Bangalore',
    ctc: '₹8-10 LPA',
    jobDescription: `We are looking for passionate Software Developers to join our team.

Responsibilities:
• Design, develop and maintain web applications
• Write clean, maintainable code following best practices
• Collaborate with cross-functional teams
• Participate in code reviews and technical discussions
• Debug and resolve technical issues

Requirements:
• Strong problem-solving skills
• Proficiency in at least one programming language
• Understanding of data structures and algorithms
• Good communication skills`,
    eligibility: {
      minCGPA: 7.0,
      allowedBranches: ['CSE', 'IT', 'ECE'],
      maxBacklogs: 0,
      passoutYear: 2025
    },
    selectionProcess: 'Online Test → Technical Interview → HR Interview',
    interviewDates: 'Jan 15-17, 2025',
    bondDetails: 'None',
    specialRequirements: 'Must be willing to relocate',
    status: 'active',
    applicantCount: 0
  },
  {
    id: 'JOB002',
    postedBy: 'OFF001',
    postedAt: '2025-12-05T14:30:00',
    deadline: '2025-12-25T23:59:59',
    company: {
      name: 'InnovateTech Solutions',
      logo: null,
      website: 'https://innovatetech.io'
    },
    role: 'Full Stack Developer',
    location: 'Hyderabad / Remote',
    ctc: '₹12-15 LPA',
    jobDescription: `Join our dynamic team as a Full Stack Developer!

What you'll do:
• Build scalable web applications using React and Node.js
• Design and implement RESTful APIs
• Work with databases (SQL and NoSQL)
• Deploy applications on cloud platforms
• Mentor junior developers

What we're looking for:
• Experience with React, Node.js, and related technologies
• Understanding of CI/CD pipelines
• Strong analytical and problem-solving skills
• Excellent written and verbal communication`,
    eligibility: {
      minCGPA: 7.5,
      allowedBranches: ['CSE', 'IT'],
      maxBacklogs: 0,
      passoutYear: 2025
    },
    selectionProcess: 'Coding Challenge → Technical Round 1 → Technical Round 2 → HR',
    interviewDates: 'Jan 20-22, 2025',
    bondDetails: '2 years service agreement',
    specialRequirements: 'Strong portfolio/GitHub profile preferred',
    status: 'active',
    applicantCount: 0
  },
  {
    id: 'JOB003',
    postedBy: 'OFF001',
    postedAt: '2025-12-08T09:00:00',
    deadline: '2025-12-30T23:59:59',
    company: {
      name: 'DataDriven Analytics',
      logo: null,
      website: 'https://datadriven.co'
    },
    role: 'Data Analyst',
    location: 'Mumbai',
    ctc: '₹6-8 LPA',
    jobDescription: `Exciting opportunity for aspiring Data Analysts!

Role Overview:
• Analyze large datasets to extract meaningful insights
• Create dashboards and reports using visualization tools
• Support business decisions with data-driven recommendations
• Collaborate with stakeholders to understand requirements

Requirements:
• Strong foundation in statistics and mathematics
• Proficiency in Excel, SQL, and Python
• Knowledge of visualization tools (Tableau/Power BI)
• Good analytical thinking`,
    eligibility: {
      minCGPA: 6.5,
      allowedBranches: ['CSE', 'IT', 'ECE', 'EEE', 'MECH'],
      maxBacklogs: 1,
      passoutYear: 2025
    },
    selectionProcess: 'Aptitude Test → Case Study → Interview',
    interviewDates: 'Feb 1-3, 2025',
    bondDetails: 'None',
    specialRequirements: '',
    status: 'active',
    applicantCount: 0
  }
];

const INITIAL_APPLICATIONS = [];
const INITIAL_ANNOUNCEMENTS = [
  {
    id: 'ANN001',
    title: 'Welcome to Placement Season 2025!',
    content: 'The placement season has officially begun. Please ensure your profiles are complete and updated.',
    createdAt: '2025-12-01T08:00:00',
    createdBy: 'OFF001'
  }
];

export function DataProvider({ children }) {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load data from localStorage or use initial data
  useEffect(() => {
    const savedJobs = localStorage.getItem('placement_jobs');
    const savedApplications = localStorage.getItem('placement_applications');
    const savedAnnouncements = localStorage.getItem('placement_announcements');
    const savedStudents = localStorage.getItem('placement_students');

    setJobs(savedJobs ? JSON.parse(savedJobs) : INITIAL_JOBS);
    setApplications(savedApplications ? JSON.parse(savedApplications) : INITIAL_APPLICATIONS);
    setAnnouncements(savedAnnouncements ? JSON.parse(savedAnnouncements) : INITIAL_ANNOUNCEMENTS);
    setStudents(savedStudents ? JSON.parse(savedStudents) : DEMO_USERS.students);
    
    setLoading(false);
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('placement_jobs', JSON.stringify(jobs));
    }
  }, [jobs, loading]);

  useEffect(() => {
    if (!loading) {
      localStorage.setItem('placement_applications', JSON.stringify(applications));
    }
  }, [applications, loading]);

  useEffect(() => {
    if (!loading) {
      localStorage.setItem('placement_announcements', JSON.stringify(announcements));
    }
  }, [announcements, loading]);

  useEffect(() => {
    if (!loading) {
      localStorage.setItem('placement_students', JSON.stringify(students));
    }
  }, [students, loading]);

  // Job Operations
  const addJob = (jobData) => {
    const newJob = {
      ...jobData,
      id: `JOB${String(jobs.length + 1).padStart(3, '0')}`,
      postedAt: new Date().toISOString(),
      applicantCount: 0,
      status: 'active'
    };
    setJobs(prev => [newJob, ...prev]);
    return newJob;
  };

  const updateJob = (jobId, updates) => {
    setJobs(prev => prev.map(job => 
      job.id === jobId ? { ...job, ...updates } : job
    ));
  };

  const deleteJob = (jobId) => {
    setJobs(prev => prev.filter(job => job.id !== jobId));
    setApplications(prev => prev.filter(app => app.jobId !== jobId));
  };

  const getJob = (jobId) => jobs.find(job => job.id === jobId);

  const getActiveJobs = () => jobs.filter(job => job.status === 'active');

  // Application Operations
  const applyToJob = (studentId, jobId) => {
    // Check if already applied
    const existing = applications.find(
      app => app.studentId === studentId && app.jobId === jobId
    );
    if (existing) {
      return { success: false, error: 'Already applied to this job' };
    }

    const newApplication = {
      id: `APP${String(applications.length + 1).padStart(3, '0')}`,
      studentId,
      jobId,
      appliedAt: new Date().toISOString(),
      status: 'applied',
      statusHistory: [
        { status: 'applied', date: new Date().toISOString(), note: 'Application submitted' }
      ],
      officerNotes: ''
    };

    setApplications(prev => [...prev, newApplication]);
    
    // Update job applicant count
    setJobs(prev => prev.map(job => 
      job.id === jobId 
        ? { ...job, applicantCount: job.applicantCount + 1 }
        : job
    ));

    return { success: true, application: newApplication };
  };

  const updateApplicationStatus = (applicationId, newStatus, note = '') => {
    setApplications(prev => prev.map(app => {
      if (app.id === applicationId) {
        return {
          ...app,
          status: newStatus,
          statusHistory: [
            ...app.statusHistory,
            { status: newStatus, date: new Date().toISOString(), note }
          ]
        };
      }
      return app;
    }));
  };

  const getStudentApplications = (studentId) => 
    applications.filter(app => app.studentId === studentId);

  const getJobApplications = (jobId) => 
    applications.filter(app => app.jobId === jobId);

  // Announcement Operations
  const addAnnouncement = (title, content, createdBy) => {
    const newAnnouncement = {
      id: `ANN${String(announcements.length + 1).padStart(3, '0')}`,
      title,
      content,
      createdAt: new Date().toISOString(),
      createdBy
    };
    setAnnouncements(prev => [newAnnouncement, ...prev]);
    return newAnnouncement;
  };

  // Student Operations
  const getStudent = (studentId) => students.find(s => s.id === studentId);

  const updateStudent = (studentId, updates) => {
    setStudents(prev => prev.map(student =>
      student.id === studentId ? { ...student, ...updates } : student
    ));
  };

  const verifyStudent = (studentId, verified) => {
    updateStudent(studentId, { verified });
  };

  // Eligibility Check
  const checkEligibility = (student, job) => {
    const reasons = [];
    let eligible = true;

    if (!student.profileComplete) {
      eligible = false;
      reasons.push('Profile is incomplete');
    }

    if (!student.verified) {
      eligible = false;
      reasons.push('Profile not verified by placement officer');
    }

    if (student.cgpa < job.eligibility.minCGPA) {
      eligible = false;
      reasons.push(`CGPA ${student.cgpa} is below minimum ${job.eligibility.minCGPA}`);
    }

    if (!job.eligibility.allowedBranches.includes(student.branch)) {
      eligible = false;
      reasons.push(`Branch ${student.branch} is not eligible`);
    }

    if (student.backlogs.count > job.eligibility.maxBacklogs) {
      eligible = false;
      reasons.push(`${student.backlogs.count} backlogs exceed maximum allowed ${job.eligibility.maxBacklogs}`);
    }

    return { eligible, reasons };
  };

  // Stats
  const getStats = () => ({
    totalStudents: students.length,
    verifiedStudents: students.filter(s => s.verified).length,
    placedStudents: students.filter(s => s.placed).length,
    activeJobs: jobs.filter(j => j.status === 'active').length,
    totalApplications: applications.length,
    pendingApplications: applications.filter(a => a.status === 'applied').length,
    shortlistedCount: applications.filter(a => a.status === 'shortlisted').length,
    selectedCount: applications.filter(a => a.status === 'selected').length
  });

  return (
    <DataContext.Provider value={{
      // Data
      jobs,
      applications,
      announcements,
      students,
      loading,
      
      // Job Operations
      addJob,
      updateJob,
      deleteJob,
      getJob,
      getActiveJobs,
      
      // Application Operations
      applyToJob,
      updateApplicationStatus,
      getStudentApplications,
      getJobApplications,
      
      // Announcement Operations
      addAnnouncement,
      
      // Student Operations
      getStudent,
      updateStudent,
      verifyStudent,
      
      // Utilities
      checkEligibility,
      getStats
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
