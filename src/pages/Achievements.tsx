/**
 * Achievements.tsx
 * 
 * WHAT THIS FILE DOES:
 * Displays all career achievement badges with unlocked/locked states, progress percentage towards unlock, 
 * and unlock dates.
 */

import React from 'react';
import { Trophy } from 'lucide-react';
import { AppState } from '../types';
import { evaluateAchievements } from '../utils/achievements';
import { AchievementCard } from '../components/AchievementCard';

interface AchievementsProps {
  state: AppState;
}

export const Achievements: React.FC<AchievementsProps> = ({ state }) => {
  const achievements = evaluateAchievements(state);
  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Career Achievement Badges</h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Unlock milestone badges as you complete placement preparation tasks and streaks.
            </p>
          </div>
        </div>

        <div className="px-4 py-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs sm:text-sm font-bold flex items-center space-x-2">
          <Trophy className="w-4 h-4 text-amber-600" />
          <span>{unlockedCount} of {achievements.length} Unlocked</span>
        </div>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {achievements.map((ach) => (
          <AchievementCard key={ach.id} achievement={ach} />
        ))}
      </div>

    </div>
  );
};
