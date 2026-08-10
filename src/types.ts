/**
 * types.ts
 * 
 * WHAT THIS FILE DOES:
 * This file defines the TypeScript Interfaces (data blueprints) for our entire application.
 * 
 * WHY IT IS NEEDED:
 * TypeScript uses interfaces to ensure data has the correct structure (e.g. every task has an id, title, status).
 * This prevents bugs like trying to read a property that doesn't exist.
 */

// 1. User Profile Interface
export interface UserProfile {
  fullName: string;
  email: string;
  collegeName: string;
  branch: string;
  year: string; // e.g. "3rd Year"
  cgpa: string;
  graduationYear: string;
  location: string;
  profilePhoto: string; // URL or base64 or avatar string
  careerGoal: string; // e.g. "Software Developer"
}

// 2. Career Goal Details Interface
export interface CareerGoal {
  targetPath: string; // e.g. "Software Developer", "Full Stack Developer"
  desiredRole: string;
  targetCompanies: string[]; // e.g. ["Google", "Amazon", "TCS", "Infosys"]
  startDate: string;
  targetDate: string;
  objective: string;
}

// 3. Roadmap Item / Topic Interface
export interface RoadmapItem {
  id: string;
  category: string; // e.g. "Aptitude", "DSA", "Programming"
  title: string;
  description?: string;
  completed: boolean;
  priority: 'Low' | 'Medium' | 'High';
  targetDate?: string;
}

// 4. Task Management Interface
export interface Task {
  id: string;
  name: string;
  description: string;
  category: string;
  priority: 'Low' | 'Medium' | 'High';
  status: 'Pending' | 'In Progress' | 'Completed';
  dueDate: string;
  createdDate: string;
  completedDate?: string; // set when marked as Completed
}

// 5. Skill Category Progress Interface
export interface Skill {
  category: string; // "Aptitude", "Programming", "DSA", "Core CS", etc.
  progress: number; // 0 to 100 percentage
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Interview Ready';
  notes?: string;
}

// 6. Achievement Badge Interface
export interface Achievement {
  id: string;
  title: string;
  description: string;
  iconName: string; // icon identifier from lucide-react
  unlocked: boolean;
  unlockedAt?: string;
  progressPercent: number; // 0-100 towards completion
}

// 7. Activity History Item Interface
export interface ActivityLog {
  id: string;
  date: string; // ISO date string YYYY-MM-DD
  action: string; // e.g. "Completed task: Array Binary Search"
  category: string;
  type: 'task' | 'roadmap' | 'skill' | 'goal';
}

// 8. Streak Information Interface
export interface StreakInfo {
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string;
  activeDates: string[]; // List of YYYY-MM-DD strings where user completed at least 1 task
}

// 9. Milestone Interface
export interface Milestone {
  id: number;
  title: string;
  description: string;
  requiredCategory: string;
  targetProgress: number; // required % in category
  completed: boolean;
}

// 10. Complete Application State (Stored together in LocalStorage)
export interface AppState {
  profile: UserProfile;
  careerGoal: CareerGoal;
  roadmap: RoadmapItem[];
  tasks: Task[];
  skills: Skill[];
  streak: StreakInfo;
  activityHistory: ActivityLog[];
  achievements: Achievement[];
  hasSeenLanding: boolean;
}
