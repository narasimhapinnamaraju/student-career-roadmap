/**
 * Dashboard.tsx
 * 
 * WHAT THIS FILE DOES:
 * Renders the primary student dashboard containing:
 * - Welcome banner with student name & career goal
 * - Placement Readiness Score gauge & level tag
 * - Current & longest preparation streak indicators
 * - Task stats (Completed vs Pending)
 * - Skill gap identification alert banner (Weakest areas <50%)
 * - Dynamic personalized recommendations list
 * - Category-wise progress summary
 * - Recent activity log timeline
 * 
 * WHY IT IS NEEDED:
 * Acts as the centralized control center for students to review their placement readiness at a single glance.
 */

import React from 'react';
import {
  Rocket,
  Flame,
  CheckCircle2,
  Clock,
  Target,
  ShieldCheck,
  AlertTriangle,
  Lightbulb,
  ArrowRight,
  TrendingUp,
  PlusCircle,
  MapPin,
  Trophy
} from 'lucide-react';

import { AppState, Task } from '../types';
import { ProgressCard } from '../components/ProgressCard';
import { calculatePlacementReadiness, calculateOverallTaskProgress } from '../utils/calculations';
import { identifySkillGaps, generateRecommendations } from '../utils/recommendations';

interface DashboardProps {
  state: AppState;
  onNavigate: (tab: string) => void;
  onOpenAddTaskModal: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  state,
  onNavigate,
  onOpenAddTaskModal,
}) => {
  const readiness = calculatePlacementReadiness(state);
  const overallTaskProgress = calculateOverallTaskProgress(state.tasks);
  const skillGaps = identifySkillGaps(state);
  const recommendations = generateRecommendations(state);

  const completedTasksCount = state.tasks.filter((t) => t.status === 'Completed').length;
  const pendingTasksCount = state.tasks.filter((t) => t.status === 'Pending').length;

  const readinessBadgeColor =
    readiness.level === 'Interview Ready' ? 'emerald' : readiness.level === 'Advanced' ? 'indigo' : 'amber';

  return (
    <div className="space-y-8">
      
      {/* Top Welcome & Career Goal Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs relative overflow-hidden">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                Placement Dashboard
              </span>
              <span className="text-xs text-slate-500 font-medium">• {state.profile.collegeName || 'Student'}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
              Welcome back, {state.profile.fullName || 'Student'}! 👋
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 flex items-center gap-2 flex-wrap pt-1">
              <span className="font-semibold text-slate-800 flex items-center space-x-1">
                <Target className="w-4 h-4 text-blue-600" />
                <span>Career Goal:</span>
              </span>
              <span className="px-2.5 py-0.5 rounded-lg bg-blue-50 text-blue-700 border border-blue-200 font-semibold">
                {state.careerGoal.targetPath || 'Software Developer'}
              </span>
              <span className="text-slate-500">({state.careerGoal.desiredRole})</span>
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex items-center space-x-3 w-full sm:w-auto">
            <button
              onClick={onOpenAddTaskModal}
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow-xs transition-all flex items-center justify-center space-x-2"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Add New Task</span>
            </button>
            <button
              onClick={() => onNavigate('roadmap')}
              className="w-full sm:w-auto px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs sm:text-sm border border-slate-200 transition-all flex items-center justify-center space-x-1.5"
            >
              <MapPin className="w-4 h-4 text-blue-600" />
              <span>Roadmap</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Placement Readiness Score */}
        <ProgressCard
          title="Placement Readiness"
          value={`${readiness.score} / 100`}
          subtitle={`Status: ${readiness.level}`}
          progressPercent={readiness.score}
          icon={ShieldCheck}
          badgeText={readiness.level}
          badgeColor={readinessBadgeColor}
          onClick={() => onNavigate('readiness')}
        />

        {/* Current Active Streak */}
        <ProgressCard
          title="Active Daily Streak"
          value={`${state.streak.currentStreak} Days`}
          subtitle={`Best: ${state.streak.longestStreak} Days`}
          icon={Flame}
          badgeText="Streak Active"
          badgeColor="amber"
          onClick={() => onNavigate('history')}
        />

        {/* Overall Task Completion */}
        <ProgressCard
          title="Tasks Completed"
          value={`${completedTasksCount} / ${state.tasks.length}`}
          subtitle={`${pendingTasksCount} Tasks Pending`}
          progressPercent={overallTaskProgress}
          icon={CheckCircle2}
          badgeText={`${overallTaskProgress}% Done`}
          badgeColor="emerald"
          onClick={() => onNavigate('tasks')}
        />

        {/* Achievements Unlocked */}
        <ProgressCard
          title="Achievements Unlocked"
          value={`${state.achievements.filter((a) => a.unlocked).length} / ${state.achievements.length}`}
          subtitle="Career Badges"
          icon={Trophy}
          badgeText="Badges"
          badgeColor="sky"
          onClick={() => onNavigate('achievements')}
        />
      </div>

      {/* Weak Areas / Skill Gap Alert Banner (Dark Contrast Card matching design HTML) */}
      {skillGaps.length > 0 && (
        <div className="p-5 rounded-xl bg-[#0f172a] text-white border border-slate-800 shadow-lg space-y-3">
          <div className="flex items-center space-x-2 text-amber-400">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <h3 className="font-bold text-base text-white">Skill Gap Analysis & Weak Areas</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            {skillGaps.slice(0, 2).map((gap) => (
              <div key={gap.category} className="p-3.5 rounded-lg bg-slate-800/90 border border-slate-700 space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-amber-300">{gap.category} ({gap.progress}%)</span>
                  <span className="text-[10px] font-semibold text-rose-300 bg-rose-500/20 px-2 py-0.5 rounded border border-rose-500/30">
                    Needs Focus
                  </span>
                </div>
                <p className="text-xs text-slate-300">{gap.message}</p>
                <p className="text-[11px] text-slate-400 italic font-medium">💡 Suggestion: {gap.suggestedAction}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Two Column Layout: Recommendations & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Dynamic Personalized Recommendations (2 Columns) */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 space-y-5 shadow-xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-200">
                <Lightbulb className="w-4 h-4" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Personalized Study Recommendations</h3>
            </div>
            <span className="text-xs text-slate-500 font-medium">Rule-based recommendations</span>
          </div>

          <div className="space-y-3">
            {recommendations.map((rec) => (
              <div
                key={rec.id}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-300 transition-all flex items-start justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold text-blue-700 px-2 py-0.5 rounded bg-blue-50 border border-blue-200">
                      {rec.category}
                    </span>
                    <h4 className="font-semibold text-sm text-slate-900">{rec.title}</h4>
                  </div>
                  <p className="text-xs text-slate-600">{rec.description}</p>
                </div>

                <button
                  onClick={() => {
                    if (rec.actionType === 'roadmap') onNavigate('roadmap');
                    else if (rec.actionType === 'task') onNavigate('tasks');
                    else onNavigate('skills');
                  }}
                  className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-blue-600 text-xs font-semibold shrink-0 border border-slate-200 flex items-center space-x-1 shadow-2xs"
                >
                  <span>Go</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Category Skill Progress Overview (1 Column) */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5 shadow-xs">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900">Skill Progress Summary</h3>
            <button
              onClick={() => onNavigate('skills')}
              className="text-xs text-blue-600 hover:underline font-semibold"
            >
              View All
            </button>
          </div>

          <div className="space-y-4">
            {state.skills.slice(0, 6).map((sk) => (
              <div key={sk.category} className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-medium text-slate-700">{sk.category}</span>
                  <span className="font-bold text-slate-900">{sk.progress}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-600 rounded-full transition-all duration-300"
                    style={{ width: `${sk.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Target Companies & Disclaimer Note */}
      <div className="p-5 rounded-xl bg-white border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600 shadow-xs">
        <div>
          <span className="font-bold text-slate-900">Target Companies: </span>
          <span>{state.careerGoal.targetCompanies.join(', ') || 'Google, Amazon, TCS'}</span>
        </div>
        <p className="text-[11px] text-slate-500 italic text-center sm:text-right">
          *Note: Readiness Score is an estimated self-tracking metric, not a guarantee of selection.
        </p>
      </div>

    </div>
  );
};
