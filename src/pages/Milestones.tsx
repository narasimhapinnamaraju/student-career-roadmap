/**
 * Milestones.tsx
 * 
 * WHAT THIS FILE DOES:
 * Displays sequential placement preparation milestones (Milestone 1: Programming Basics -> Milestone 6: Mock Interviews).
 */

import React from 'react';
import { Milestone as MilestoneIcon, CheckCircle2, Lock, ArrowRight } from 'lucide-react';
import { AppState } from '../types';
import { DEFAULT_MILESTONES } from '../data/defaultData';

interface MilestonesProps {
  state: AppState;
}

export const Milestones: React.FC<MilestonesProps> = ({ state }) => {
  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-2 shadow-xs">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center">
            <MilestoneIcon className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Sequential Placement Milestones</h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Track your journey through 6 core milestones from basic syntax to technical mock interviews.
            </p>
          </div>
        </div>
      </div>

      {/* Milestones List */}
      <div className="space-y-4">
        {DEFAULT_MILESTONES.map((m, idx) => {
          // Check skill progress
          const categorySkill = state.skills.find((s) =>
            s.category.toLowerCase().includes(m.requiredCategory.toLowerCase())
          );
          const currentProgress = categorySkill ? categorySkill.progress : 0;
          const isDone = currentProgress >= m.targetProgress;

          return (
            <div
              key={m.id}
              className={`p-6 rounded-2xl border transition-all shadow-xs ${
                isDone
                  ? 'bg-green-50/50 border-green-200'
                  : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                
                <div className="flex items-start space-x-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-extrabold ${
                    isDone
                      ? 'bg-green-600 text-white'
                      : 'bg-slate-100 text-slate-600 border border-slate-200'
                  }`}>
                    {isDone ? <CheckCircle2 className="w-5 h-5" /> : idx + 1}
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <h3 className="text-base font-bold text-slate-900">{m.title}</h3>
                      {isDone ? (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-100 text-green-800 border border-green-200">
                          Milestone Complete
                        </span>
                      ) : (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                          In Progress ({currentProgress}% / {m.targetProgress}%)
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-slate-500">{m.description}</p>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="w-full md:w-64 space-y-1.5">
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Target: {m.targetProgress}%</span>
                    <span className="font-bold text-slate-800">{currentProgress}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isDone ? 'bg-green-600' : 'bg-blue-600'
                      }`}
                      style={{ width: `${Math.min(100, (currentProgress / m.targetProgress) * 100)}%` }}
                    />
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
