/**
 * Skills.tsx
 * 
 * WHAT THIS FILE DOES:
 * Skill tracking page where students can view and adjust their mastery percentages for each category.
 * Level Logic:
 * - 0% to 39%   = Beginner
 * - 40% to 69%  = Intermediate
 * - 70% to 89%  = Advanced
 * - 90% to 100% = Interview Ready
 */

import React from 'react';
import { Award, Info, Sparkles } from 'lucide-react';
import { Skill } from '../types';
import { SkillCard } from '../components/SkillCard';

interface SkillsProps {
  skills: Skill[];
  onUpdateSkillProgress: (category: string, newProgress: number) => void;
}

export const Skills: React.FC<SkillsProps> = ({ skills, onUpdateSkillProgress }) => {
  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-2 shadow-xs">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Skill Mastery Tracking</h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Update your confidence level for each core placement skill category.
            </p>
          </div>
        </div>
      </div>

      {/* Logic Explanation Box for Beginners */}
      <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-3 shadow-xs">
        <div className="flex items-center space-x-2 text-blue-600">
          <Info className="w-5 h-5 shrink-0" />
          <h3 className="font-bold text-sm text-slate-900">Understanding Skill Mastery Levels</h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
            <p className="font-bold text-slate-800">Beginner (0-39%)</p>
            <p className="text-[11px] text-slate-500 mt-0.5">Basic awareness of fundamental theory.</p>
          </div>

          <div className="p-3 rounded-xl bg-sky-50 border border-sky-200">
            <p className="font-bold text-sky-800">Intermediate (40-69%)</p>
            <p className="text-[11px] text-sky-700/80 mt-0.5">Understands core concepts, solving standard questions.</p>
          </div>

          <div className="p-3 rounded-xl bg-blue-50 border border-blue-200">
            <p className="font-bold text-blue-800">Advanced (70-89%)</p>
            <p className="text-[11px] text-blue-700/80 mt-0.5">Strong problem-solving ability in coding rounds.</p>
          </div>

          <div className="p-3 rounded-xl bg-green-50 border border-green-200">
            <p className="font-bold text-green-800">Interview Ready (90-100%)</p>
            <p className="text-[11px] text-green-700/80 mt-0.5">Mastered all topics for live technical interviews.</p>
          </div>
        </div>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {skills.map((skill) => (
          <SkillCard
            key={skill.category}
            skill={skill}
            onUpdateProgress={onUpdateSkillProgress}
          />
        ))}
      </div>

    </div>
  );
};
