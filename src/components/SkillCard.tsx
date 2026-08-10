/**
 * SkillCard.tsx
 * 
 * WHAT THIS FILE DOES:
 * Displays a skill category card with interactive progress slider and level badge 
 * (Beginner: 0-39%, Intermediate: 40-69%, Advanced: 70-89%, Interview Ready: 90-100%).
 */

import React from 'react';
import { Award, Zap } from 'lucide-react';
import { Skill } from '../types';
import { getSkillLevelFromPercentage } from '../utils/calculations';

interface SkillCardProps {
  skill: Skill;
  onUpdateProgress: (category: string, newProgress: number) => void;
}

export const SkillCard: React.FC<SkillCardProps> = ({ skill, onUpdateProgress }) => {
  const currentLevel = getSkillLevelFromPercentage(skill.progress);

  const levelBadgeColors = {
    'Beginner': 'bg-slate-100 text-slate-700 border-slate-200',
    'Intermediate': 'bg-sky-50 text-sky-700 border-sky-200',
    'Advanced': 'bg-blue-50 text-blue-700 border-blue-200',
    'Interview Ready': 'bg-green-50 text-green-700 border-green-200',
  };

  return (
    <div className="p-5 bg-white border border-slate-200 rounded-xl space-y-3 shadow-xs hover:border-slate-300 transition-all">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center">
            <Award className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900">{skill.category}</h4>
            <p className="text-xs text-slate-500 font-medium">Current Mastery Level</p>
          </div>
        </div>

        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${levelBadgeColors[currentLevel]}`}>
          {currentLevel}
        </span>
      </div>

      {/* Progress slider & percentage */}
      <div className="space-y-2 pt-1">
        <div className="flex justify-between items-center text-xs">
          <span className="text-slate-500 font-medium">Preparation Mastery</span>
          <span className="font-extrabold text-blue-600 text-sm">{skill.progress}%</span>
        </div>

        <input
          type="range"
          min="0"
          max="100"
          value={skill.progress}
          onChange={(e) => onUpdateProgress(skill.category, parseInt(e.target.value, 10))}
          className="w-full accent-blue-600 bg-slate-100 rounded-lg cursor-pointer h-2"
        />

        {/* Quick buttons */}
        <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
          <span>0%</span>
          <div className="flex space-x-1">
            {[25, 50, 75, 100].map((val) => (
              <button
                key={val}
                onClick={() => onUpdateProgress(skill.category, val)}
                className={`px-1.5 py-0.5 rounded transition-colors ${
                  skill.progress === val
                    ? 'bg-blue-600 text-white font-bold'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {val}%
              </button>
            ))}
          </div>
          <span>100%</span>
        </div>
      </div>
    </div>
  );
};
