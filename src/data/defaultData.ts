/**
 * defaultData.ts
 * 
 * WHAT THIS FILE DOES:
 * Contains starter demo data for first-time users (e.g., student profile "Narasimha", target goal "Software Developer", 
 * default 10-category roadmap items, sample tasks, initial skills, achievements, and milestones).
 * 
 * WHY IT IS NEEDED:
 * First-time visitors will see a fully functioning, realistic dashboard rather than an empty blank screen.
 * All this data can be edited, added to, or reset at any time via Settings!
 */

import { AppState, Milestone } from '../types';

export const CATEGORIES = [
  'Aptitude',
  'Programming',
  'Data Structures & Algorithms',
  'Core CS',
  'Web/Technical Skills',
  'Projects',
  'Communication',
  'Resume',
  'Interview Preparation',
  'Company Preparation'
] as const;

export const DEFAULT_MILESTONES: Milestone[] = [
  {
    id: 1,
    title: 'Milestone 1: Complete Programming Basics',
    description: 'Master core programming fundamentals in Java/Python/C++',
    requiredCategory: 'Programming',
    targetProgress: 75,
    completed: true,
  },
  {
    id: 2,
    title: 'Milestone 2: Complete DSA Fundamentals',
    description: 'Master Arrays, Linked Lists, Stacks, Queues & Trees',
    requiredCategory: 'Data Structures & Algorithms',
    targetProgress: 50,
    completed: true,
  },
  {
    id: 3,
    title: 'Milestone 3: Complete Core CS Concepts',
    description: 'Revise DBMS, OS, Computer Networks & SQL queries',
    requiredCategory: 'Core CS',
    targetProgress: 60,
    completed: false,
  },
  {
    id: 4,
    title: 'Milestone 4: Complete Web & Major Projects',
    description: 'Build a full-stack / web project with documentation & GitHub link',
    requiredCategory: 'Projects',
    targetProgress: 85,
    completed: true,
  },
  {
    id: 5,
    title: 'Milestone 5: Complete Resume & Profiles',
    description: 'Create an ATS-friendly resume and update LinkedIn/GitHub',
    requiredCategory: 'Resume',
    targetProgress: 90,
    completed: true,
  },
  {
    id: 6,
    title: 'Milestone 6: Complete Mock Interviews',
    description: 'Practice technical & HR mock interviews with real feedback',
    requiredCategory: 'Interview Preparation',
    targetProgress: 70,
    completed: false,
  },
];

export const INITIAL_APP_STATE: AppState = {
  hasSeenLanding: false,
  profile: {
    fullName: 'Narasimha',
    email: 'narasimha.p1521@gmail.com',
    collegeName: 'National Institute of Technology',
    branch: 'Computer Science & Engineering (AI)',
    year: '3rd Year',
    cgpa: '8.7',
    graduationYear: '2026',
    location: 'Hyderabad, India',
    profilePhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    careerGoal: 'Software Developer',
  },
  careerGoal: {
    targetPath: 'Software Developer',
    desiredRole: 'SDE-1 (Full Stack & AI Focus)',
    targetCompanies: ['Google', 'Amazon', 'Microsoft', 'TCS Digital', 'Infosys Power Programmer'],
    startDate: '2025-01-10',
    targetDate: '2026-06-30',
    objective: 'Secure a high-impact SDE role at a top product company by excelling in DSA, System Design, and Technical Interviews.',
  },
  skills: [
    { category: 'Aptitude', progress: 65, level: 'Intermediate' },
    { category: 'Programming', progress: 75, level: 'Advanced' },
    { category: 'Data Structures & Algorithms', progress: 50, level: 'Intermediate' },
    { category: 'Core CS', progress: 60, level: 'Intermediate' },
    { category: 'Web/Technical Skills', progress: 80, level: 'Advanced' },
    { category: 'Projects', progress: 85, level: 'Advanced' },
    { category: 'Communication', progress: 55, level: 'Intermediate' },
    { category: 'Resume', progress: 90, level: 'Interview Ready' },
    { category: 'Interview Preparation', progress: 40, level: 'Intermediate' },
    { category: 'Company Preparation', progress: 45, level: 'Intermediate' },
  ],
  roadmap: [
    // APTITUDE
    { id: 'rm-1', category: 'Aptitude', title: 'Number System & Percentages', completed: true, priority: 'High', targetDate: '2025-02-15' },
    { id: 'rm-2', category: 'Aptitude', title: 'Profit, Loss & Interest', completed: true, priority: 'Medium', targetDate: '2025-02-20' },
    { id: 'rm-3', category: 'Aptitude', title: 'Time, Speed & Distance', completed: false, priority: 'High', targetDate: '2025-03-01' },
    { id: 'rm-4', category: 'Aptitude', title: 'Permutation, Combination & Probability', completed: false, priority: 'High', targetDate: '2025-03-10' },
    { id: 'rm-5', category: 'Aptitude', title: 'Logical Reasoning & Verbal Ability', completed: true, priority: 'Medium', targetDate: '2025-02-28' },

    // PROGRAMMING
    { id: 'rm-6', category: 'Programming', title: 'Variables, Data Types & Conditions', completed: true, priority: 'High', targetDate: '2025-01-15' },
    { id: 'rm-7', category: 'Programming', title: 'Loops & Functions in Java/Python', completed: true, priority: 'High', targetDate: '2025-01-22' },
    { id: 'rm-8', category: 'Programming', title: 'Object Oriented Programming (OOP)', completed: true, priority: 'High', targetDate: '2025-02-05' },
    { id: 'rm-9', category: 'Programming', title: 'Exception Handling & Memory Management', completed: false, priority: 'Medium', targetDate: '2025-03-15' },

    // DSA
    { id: 'rm-10', category: 'Data Structures & Algorithms', title: 'Arrays & Strings (Two Pointers / Sliding Window)', completed: true, priority: 'High', targetDate: '2025-02-01' },
    { id: 'rm-11', category: 'Data Structures & Algorithms', title: 'Linked Lists & Stacks/Queues', completed: true, priority: 'High', targetDate: '2025-02-15' },
    { id: 'rm-12', category: 'Data Structures & Algorithms', title: 'Binary Trees & Binary Search Trees', completed: false, priority: 'High', targetDate: '2025-03-20' },
    { id: 'rm-13', category: 'Data Structures & Algorithms', title: 'Graph Traversal (BFS / DFS)', completed: false, priority: 'High', targetDate: '2025-04-01' },
    { id: 'rm-14', category: 'Data Structures & Algorithms', title: 'Dynamic Programming Patterns', completed: false, priority: 'High', targetDate: '2025-04-15' },

    // CORE CS
    { id: 'rm-15', category: 'Core CS', title: 'Database Management Systems (DBMS)', completed: true, priority: 'High', targetDate: '2025-02-10' },
    { id: 'rm-16', category: 'Core CS', title: 'SQL Queries & Normalization', completed: true, priority: 'High', targetDate: '2025-02-18' },
    { id: 'rm-17', category: 'Core CS', title: 'Operating Systems (Processes, Threads, Deadlocks)', completed: false, priority: 'High', targetDate: '2025-03-25' },
    { id: 'rm-18', category: 'Core CS', title: 'Computer Networks (TCP/IP, HTTP, DNS)', completed: false, priority: 'Medium', targetDate: '2025-04-05' },

    // WEB / TECHNICAL SKILLS
    { id: 'rm-19', category: 'Web/Technical Skills', title: 'HTML5, CSS3 & Responsive Design', completed: true, priority: 'Medium', targetDate: '2025-01-20' },
    { id: 'rm-20', category: 'Web/Technical Skills', title: 'JavaScript ES6+ & Async/Await', completed: true, priority: 'High', targetDate: '2025-02-01' },
    { id: 'rm-21', category: 'Web/Technical Skills', title: 'React.js State & Hooks Management', completed: true, priority: 'High', targetDate: '2025-02-20' },
    { id: 'rm-22', category: 'Web/Technical Skills', title: 'RESTful API Integration', completed: true, priority: 'Medium', targetDate: '2025-03-01' },

    // PROJECTS
    { id: 'rm-23', category: 'Projects', title: 'Mini Project: Portfolio Web App', completed: true, priority: 'Medium', targetDate: '2025-01-30' },
    { id: 'rm-24', category: 'Projects', title: 'Major Project: Full-Stack Placement Tracker App', completed: true, priority: 'High', targetDate: '2025-02-28' },
    { id: 'rm-25', category: 'Projects', title: 'GitHub Code Repositories & Clean Readme Documentation', completed: true, priority: 'High', targetDate: '2025-03-05' },

    // COMMUNICATION
    { id: 'rm-26', category: 'Communication', title: '30-Second Self Introduction Script', completed: true, priority: 'High', targetDate: '2025-02-05' },
    { id: 'rm-27', category: 'Communication', title: 'Group Discussion (GD) Practice', completed: false, priority: 'Medium', targetDate: '2025-03-18' },
    { id: 'rm-28', category: 'Communication', title: 'Answering Standard HR Behavioral Questions', completed: false, priority: 'High', targetDate: '2025-03-30' },

    // RESUME
    { id: 'rm-29', category: 'Resume', title: 'Single-page ATS Friendly Resume', completed: true, priority: 'High', targetDate: '2025-02-01' },
    { id: 'rm-30', category: 'Resume', title: 'LinkedIn Profile Optimization & Headline', completed: true, priority: 'High', targetDate: '2025-02-10' },

    // INTERVIEW PREPARATION
    { id: 'rm-31', category: 'Interview Preparation', title: 'Technical Mock Interview Practice', completed: false, priority: 'High', targetDate: '2025-04-10' },
    { id: 'rm-32', category: 'Interview Preparation', title: 'Top 50 Frequently Asked Coding Questions', completed: false, priority: 'High', targetDate: '2025-04-20' },

    // COMPANY PREPARATION
    { id: 'rm-33', category: 'Company Preparation', title: 'Target Product Company Pattern Analysis', completed: false, priority: 'Medium', targetDate: '2025-05-01' },
    { id: 'rm-34', category: 'Company Preparation', title: 'Previous Year Placement Test Papers', completed: false, priority: 'High', targetDate: '2025-05-15' },
  ],
  tasks: [
    {
      id: 'task-1',
      name: 'Solve 5 LeetCode Array Problems',
      description: 'Focus on Two-Pointers technique (e.g. Container With Most Water, 3Sum)',
      category: 'Data Structures & Algorithms',
      priority: 'High',
      status: 'In Progress',
      dueDate: '2026-08-15',
      createdDate: '2026-08-08',
    },
    {
      id: 'task-2',
      name: 'Revise Operating Systems Memory Management',
      description: 'Study Paging, Segmentation, and Virtual Memory page replacement algorithms.',
      category: 'Core CS',
      priority: 'Medium',
      status: 'Pending',
      dueDate: '2026-08-18',
      createdDate: '2026-08-09',
    },
    {
      id: 'task-3',
      name: 'Practice Self-Introduction in Front of Mirror',
      description: 'Record 1-minute pitch covering Branch, Projects, and SDE Aspirations.',
      category: 'Communication',
      priority: 'High',
      status: 'Completed',
      dueDate: '2026-08-09',
      createdDate: '2026-08-05',
      completedDate: '2026-08-09',
    },
    {
      id: 'task-4',
      name: 'Update Placement Tracker Project on GitHub',
      description: 'Add clear setup instructions and screenshots to README.md.',
      category: 'Projects',
      priority: 'High',
      status: 'Completed',
      dueDate: '2026-08-10',
      createdDate: '2026-08-06',
      completedDate: '2026-08-10',
    },
    {
      id: 'task-5',
      name: 'Complete Aptitude Speed Math Practice Set',
      description: 'Solve 20 questions on Percentages and Profit & Loss in 30 minutes.',
      category: 'Aptitude',
      priority: 'Medium',
      status: 'Pending',
      dueDate: '2026-08-20',
      createdDate: '2026-08-10',
    },
  ],
  streak: {
    currentStreak: 4,
    longestStreak: 7,
    lastActiveDate: '2026-08-10',
    activeDates: ['2026-08-07', '2026-08-08', '2026-08-09', '2026-08-10'],
  },
  activityHistory: [
    {
      id: 'act-1',
      date: '2026-08-10',
      action: 'Completed task: Update Placement Tracker Project on GitHub',
      category: 'Projects',
      type: 'task',
    },
    {
      id: 'act-2',
      date: '2026-08-09',
      action: 'Completed task: Practice Self-Introduction in Front of Mirror',
      category: 'Communication',
      type: 'task',
    },
    {
      id: 'act-3',
      date: '2026-08-08',
      action: 'Marked Roadmap item complete: Linked Lists & Stacks/Queues',
      category: 'Data Structures & Algorithms',
      type: 'roadmap',
    },
    {
      id: 'act-4',
      date: '2026-08-07',
      action: 'Updated Career Goal: Target companies set to Google, Amazon, Microsoft',
      category: 'Career Goal',
      type: 'goal',
    },
  ],
  achievements: [
    {
      id: 'ach-1',
      title: 'First Step',
      description: 'Complete your first placement preparation task.',
      iconName: 'Footprints',
      unlocked: true,
      unlockedAt: '2026-08-05',
      progressPercent: 100,
    },
    {
      id: 'ach-2',
      title: 'Getting Started',
      description: 'Complete at least 5 preparation tasks.',
      iconName: 'CheckCircle2',
      unlocked: false,
      progressPercent: 40, // 2 completed out of 5
    },
    {
      id: 'ach-3',
      title: 'Consistency King',
      description: 'Maintain a 7-day preparation streak.',
      iconName: 'Flame',
      unlocked: false,
      progressPercent: 57, // 4 out of 7 days
    },
    {
      id: 'ach-4',
      title: 'DSA Master',
      description: 'Complete all Data Structures & Algorithms roadmap items.',
      iconName: 'Code',
      unlocked: false,
      progressPercent: 40,
    },
    {
      id: 'ach-5',
      title: 'Roadmap Explorer',
      description: 'Complete topics in at least 5 different categories.',
      iconName: 'MapPin',
      unlocked: true,
      unlockedAt: '2026-08-08',
      progressPercent: 100,
    },
    {
      id: 'ach-6',
      title: 'Interview Ready',
      description: 'Reach an overall Placement Readiness Score of 80+.',
      iconName: 'Award',
      unlocked: false,
      progressPercent: 78,
    },
    {
      id: 'ach-7',
      title: 'Goal Achieved',
      description: 'Complete 100% of your career roadmap tasks.',
      iconName: 'Trophy',
      unlocked: false,
      progressPercent: 62,
    },
  ],
};
