/**
 * AchievementCard.tsx
 * 
 * WHAT THIS FILE DOES:
 * Displays an achievement badge card with locked/unlocked visual states, 
 * icon, criteria progress bar, and unlock date.
 */

import React from 'react';
import { Trophy, Award, Footprints, CheckCircle2, Flame, Code, MapPin, Lock } from 'lucide-react';
import { Achievement } from '../types';

interface AchievementCardProps {
  achievement: Achievement;
}

export const AchievementCard: React.FC<AchievementCardProps> = ({ achievement }) => {
  const iconMap: Record<string, React.ReactNode> = {
    Footprints: <Footprints className="w-6 h-6" />,
    CheckCircle2: <CheckCircle2 className="w-6 h-6" />,
    Flame: <Flame className="w-6 h-6" />,
    Code: <Code className="w-6 h-6" />,
    MapPin: <MapPin className="w-6 h-6" />,
    Award: <Award className="w-6 h-6" />,
    Trophy: <Trophy className="w-6 h-6" />,
  };

  const isUnlocked = achievement.unlocked;

  return (
    <div className={`p-5 rounded-xl border transition-all ${
      isUnlocked
        ? 'bg-white border-blue-200 shadow-sm'
        : 'bg-slate-50 border-slate-200 opacity-70'
    }`}>
      <div className="flex items-start space-x-4">
        {/* Badge Icon Frame */}
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-xs ${
          isUnlocked
            ? 'bg-amber-100 text-amber-700 border border-amber-200'
            : 'bg-slate-100 text-slate-400 border border-slate-200'
        }`}>
          {isUnlocked ? iconMap[achievement.iconName] || <Trophy className="w-6 h-6" /> : <Lock className="w-5 h-5" />}
        </div>

        {/* Content */}
        <div className="flex-1 space-y-1">
          <div className="flex items-center justify-between">
            <h4 className={`text-base font-bold ${isUnlocked ? 'text-slate-900' : 'text-slate-500'}`}>
              {achievement.title}
            </h4>
            {isUnlocked ? (
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-green-50 text-green-700 border border-green-200">
                Unlocked
              </span>
            ) : (
              <span className="text-[11px] font-medium text-slate-400">Locked</span>
            )}
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">{achievement.description}</p>

          {/* Progress bar towards unlock */}
          <div className="pt-2 space-y-1">
            <div className="flex justify-between text-[11px] text-slate-500">
              <span>Goal Requirement</span>
              <span className="font-semibold text-slate-700">{achievement.progressPercent}%</span>
            </div>
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  isUnlocked ? 'bg-amber-500' : 'bg-slate-300'
                }`}
                style={{ width: `${Math.min(100, Math.max(0, achievement.progressPercent))}%` }}
              />
            </div>
          </div>

          {isUnlocked && achievement.unlockedAt && (
            <p className="text-[10px] text-blue-600 pt-1 font-semibold">
              Unlocked on: {achievement.unlockedAt}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
