/**
 * Readiness.tsx
 * 
 * WHAT THIS FILE DOES:
 * Placement Readiness Score calculator page (0 to 100) based on weighted formula across 8 core categories.
 * Category Weightings:
 * - Aptitude: 15%
 * - Programming: 15%
 * - DSA: 20%
 * - Core CS: 10%
 * - Projects: 15%
 * - Communication: 10%
 * - Resume: 5%
 * - Interview Preparation: 10%
 */

import React from 'react';
import { ShieldCheck, Info, CheckCircle2, AlertCircle } from 'lucide-react';
import { AppState } from '../types';
import { calculatePlacementReadiness } from '../utils/calculations';

interface ReadinessProps {
  state: AppState;
}

export const Readiness: React.FC<ReadinessProps> = ({ state }) => {
  const readiness = calculatePlacementReadiness(state);

  const weightTable = [
    { name: 'Data Structures & Algorithms (DSA)', weight: '20%', score: readiness.categoryScores.DSA || 0, weightedContribution: ((readiness.categoryScores.DSA || 0) * 0.20).toFixed(1) },
    { name: 'Aptitude & Quantitative', weight: '15%', score: readiness.categoryScores.Aptitude || 0, weightedContribution: ((readiness.categoryScores.Aptitude || 0) * 0.15).toFixed(1) },
    { name: 'Programming Languages', weight: '15%', score: readiness.categoryScores.Programming || 0, weightedContribution: ((readiness.categoryScores.Programming || 0) * 0.15).toFixed(1) },
    { name: 'Projects & Portfolio', weight: '15%', score: readiness.categoryScores.Projects || 0, weightedContribution: ((readiness.categoryScores.Projects || 0) * 0.15).toFixed(1) },
    { name: 'Core CS (DBMS, OS, Networks)', weight: '10%', score: readiness.categoryScores.CoreCS || 0, weightedContribution: ((readiness.categoryScores.CoreCS || 0) * 0.10).toFixed(1) },
    { name: 'Communication & GD', weight: '10%', score: readiness.categoryScores.Communication || 0, weightedContribution: ((readiness.categoryScores.Communication || 0) * 0.10).toFixed(1) },
    { name: 'Interview Preparation', weight: '10%', score: readiness.categoryScores.InterviewPrep || 0, weightedContribution: ((readiness.categoryScores.InterviewPrep || 0) * 0.10).toFixed(1) },
    { name: 'Resume & LinkedIn', weight: '5%', score: readiness.categoryScores.Resume || 0, weightedContribution: ((readiness.categoryScores.Resume || 0) * 0.05).toFixed(1) },
  ];

  const levelBadgeColors = {
    'Beginner': 'bg-slate-100 text-slate-700 border-slate-200',
    'Intermediate': 'bg-amber-50 text-amber-800 border-amber-200',
    'Advanced': 'bg-blue-50 text-blue-800 border-blue-200',
    'Interview Ready': 'bg-green-50 text-green-800 border-green-200',
  };

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-2 shadow-xs">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Placement Readiness Score Calculator</h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Multi-factor mathematical evaluation of your overall placement preparedness.
            </p>
          </div>
        </div>
      </div>

      {/* Main Hero Gauge Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-6 shadow-xs">
        <div className="max-w-md mx-auto space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-700">Overall Readiness Index</p>
          
          <div className="relative w-48 h-48 mx-auto flex items-center justify-center rounded-full bg-slate-50 border-4 border-blue-100 shadow-inner">
            <div className="space-y-1">
              <span className="text-5xl font-black text-blue-600">
                {readiness.score}
              </span>
              <p className="text-xs text-slate-500 font-bold uppercase">out of 100</p>
            </div>
          </div>

          <div className="pt-2">
            <span className={`px-4 py-1.5 rounded-full font-bold text-sm border inline-block ${levelBadgeColors[readiness.level]}`}>
              Status Level: {readiness.level}
            </span>
          </div>

          <p className="text-xs text-slate-600">
            Target Job Role: <span className="font-semibold text-blue-700">{state.careerGoal.targetPath}</span>
          </p>
        </div>
      </div>

      {/* Weighting Breakdown Table */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Category Weighting Algorithm Breakdown</h3>
            <p className="text-xs text-slate-500">How your score is calculated across different placement areas</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 text-slate-600 uppercase tracking-wider text-[11px] border-b border-slate-200">
              <tr>
                <th className="p-3.5 rounded-l-xl">Category Area</th>
                <th className="p-3.5">Weight %</th>
                <th className="p-3.5">Your Mastery</th>
                <th className="p-3.5 rounded-r-xl">Weighted Score Contribution</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {weightTable.map((row) => (
                <tr key={row.name} className="hover:bg-slate-50/80">
                  <td className="p-3.5 font-bold text-slate-900">{row.name}</td>
                  <td className="p-3.5 font-bold text-blue-600">{row.weight}</td>
                  <td className="p-3.5">
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div className="bg-blue-600 h-full rounded-full" style={{ width: `${row.score}%` }} />
                      </div>
                      <span className="font-bold text-slate-800">{row.score}%</span>
                    </div>
                  </td>
                  <td className="p-3.5 font-extrabold text-amber-700">+{row.weightedContribution} pts</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Official Disclaimer Note */}
      <div className="p-5 rounded-xl bg-white border border-slate-200 flex items-start space-x-3 text-xs text-slate-600 shadow-xs">
        <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-bold text-slate-900">Important Student Disclaimer</p>
          <p className="text-slate-600 leading-relaxed">
            This Placement Readiness Score is an application-generated self-assessment metric calculated from your completed topics, skills, and tasks. It serves as a guide for self-evaluation and consistent preparation, not a guarantee of actual job placement or company selection.
          </p>
        </div>
      </div>

    </div>
  );
};
