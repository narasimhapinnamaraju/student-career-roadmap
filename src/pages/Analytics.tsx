/**
 * Analytics.tsx
 * 
 * WHAT THIS FILE DOES:
 * Renders visual charts and graphs using Recharts:
 * 1. Pie Chart: Category skill progress breakdown
 * 2. Bar Chart: Tasks completed vs pending
 * 3. Line Chart: Weekly preparation activity trend
 * 
 * WHY IT IS NEEDED:
 * Visual analytics allow students to spot preparation patterns and progress visually.
 */

import React from 'react';
import {
  BarChart3,
  PieChart as PieIcon,
  TrendingUp,
  CheckCircle2,
  Clock
} from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  LineChart,
  Line
} from 'recharts';

import { AppState } from '../types';
import { calculateOverallTaskProgress, calculatePlacementReadiness } from '../utils/calculations';

interface AnalyticsProps {
  state: AppState;
}

export const Analytics: React.FC<AnalyticsProps> = ({ state }) => {
  const readiness = calculatePlacementReadiness(state);
  const taskProgressPercent = calculateOverallTaskProgress(state.tasks);

  const completedCount = state.tasks.filter((t) => t.status === 'Completed').length;
  const pendingCount = state.tasks.filter((t) => t.status === 'Pending').length;
  const inProgressCount = state.tasks.filter((t) => t.status === 'In Progress').length;

  // Chart 1: Skill progress data
  const categoryData = state.skills.map((s) => ({
    name: s.category.length > 12 ? s.category.substring(0, 10) + '...' : s.category,
    fullName: s.category,
    progress: s.progress,
  }));

  // Chart 2: Task status bar chart data
  const taskStatusData = [
    { name: 'Completed', count: completedCount, fill: '#10b981' },
    { name: 'In Progress', count: inProgressCount, fill: '#f59e0b' },
    { name: 'Pending', count: pendingCount, fill: '#ef4444' },
  ];

  // Chart 3: Weekly activity dummy trend based on streak
  const weeklyData = [
    { day: 'Mon', tasksCompleted: 1, hoursSpent: 1.5 },
    { day: 'Tue', tasksCompleted: 2, hoursSpent: 2.5 },
    { day: 'Wed', tasksCompleted: 1, hoursSpent: 2.0 },
    { day: 'Thu', tasksCompleted: 3, hoursSpent: 3.5 },
    { day: 'Fri', tasksCompleted: 2, hoursSpent: 2.0 },
    { day: 'Sat', tasksCompleted: 4, hoursSpent: 4.0 },
    { day: 'Sun', tasksCompleted: 2, hoursSpent: 3.0 },
  ];

  const PIE_COLORS = [
    '#6366f1', '#3b82f6', '#06b6d4', '#10b981', '#f59e0b',
    '#ec4899', '#8b5cf6', '#14b8a6', '#f97316', '#64748b'
  ];

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-2 shadow-xs">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Progress Analytics</h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Visual graphs & completion trends for your placement preparation journey.
            </p>
          </div>
        </div>
      </div>

      {/* Metric Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
          <p className="text-xs text-slate-500 font-bold uppercase">Overall Completion Rate</p>
          <p className="text-3xl font-black text-blue-600 mt-1">{taskProgressPercent}%</p>
          <p className="text-xs text-slate-400 mt-2">{completedCount} of {state.tasks.length} tasks finished</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
          <p className="text-xs text-slate-500 font-bold uppercase">Readiness Index Score</p>
          <p className="text-3xl font-black text-amber-600 mt-1">{readiness.score} / 100</p>
          <p className="text-xs text-slate-400 mt-2">Level: {readiness.level}</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
          <p className="text-xs text-slate-500 font-bold uppercase">Active Streak</p>
          <p className="text-3xl font-black text-green-600 mt-1">{state.streak.currentStreak} Days</p>
          <p className="text-xs text-slate-400 mt-2">Longest Streak: {state.streak.longestStreak} Days</p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Category Skill Mastery Bar Chart */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs">
          <div className="flex items-center space-x-2">
            <BarChart3 className="w-4 h-4 text-blue-600" />
            <h3 className="text-base font-bold text-slate-900">Category Skill Progress (%)</h3>
          </div>

          <div className="h-64 sm:h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData} margin={{ top: 10, right: 10, left: -20, bottom: 25 }}>
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} interval={0} angle={-25} textAnchor="end" />
                <YAxis stroke="#64748b" fontSize={11} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', color: '#0f172a', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="progress" fill="#2563eb" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Task Status Doughnut/Pie Chart */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs">
          <div className="flex items-center space-x-2">
            <PieIcon className="w-4 h-4 text-green-600" />
            <h3 className="text-base font-bold text-slate-900">Task Status Distribution</h3>
          </div>

          <div className="h-64 sm:h-72 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={taskStatusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="count"
                  label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                >
                  {taskStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', color: '#0f172a', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Weekly Preparation Activity Trend Line Chart */}
        <div className="col-span-full bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-4 h-4 text-amber-600" />
            <h3 className="text-base font-bold text-slate-900">Weekly Preparation Activity Trend</h3>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyData}>
                <XAxis dataKey="day" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px', color: '#0f172a', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Legend />
                <Line type="monotone" dataKey="tasksCompleted" name="Tasks Completed" stroke="#16a34a" strokeWidth={3} dot={{ r: 5 }} />
                <Line type="monotone" dataKey="hoursSpent" name="Study Hours" stroke="#d97706" strokeWidth={2} strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
};
