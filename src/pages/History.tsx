/**
 * History.tsx
 * 
 * WHAT THIS FILE DOES:
 * Displays a chronological history timeline of student activities (completed tasks, roadmap items, skill updates, and career goal updates).
 */

import React from 'react';
import { History as HistoryIcon, Calendar, CheckCircle2, Award, Target, Filter } from 'lucide-react';
import { AppState } from '../types';

interface HistoryProps {
  state: AppState;
}

export const History: React.FC<HistoryProps> = ({ state }) => {
  const [filterType, setFilterType] = React.useState<string>('All');

  const historyLogs = state.activityHistory.filter((item) => {
    if (filterType === 'All') return true;
    return item.type === filterType;
  });

  const typeIcons = {
    task: <CheckCircle2 className="w-4 h-4 text-green-600" />,
    roadmap: <Award className="w-4 h-4 text-blue-600" />,
    skill: <Award className="w-4 h-4 text-sky-600" />,
    goal: <Target className="w-4 h-4 text-amber-600" />,
  };

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center">
            <HistoryIcon className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Preparation Activity History</h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Audit log of completed tasks, milestones, and preparation history over time.
            </p>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex items-center space-x-1 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs">
          {['All', 'task', 'roadmap', 'goal'].map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-3 py-1.5 rounded-lg capitalize font-semibold transition-all ${
                filterType === type
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Activity Log Timeline */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
        {historyLogs.length === 0 ? (
          <div className="p-8 text-center text-slate-500 space-y-1">
            <p className="text-sm font-semibold text-slate-800">No activity logs found for this filter.</p>
            <p className="text-xs text-slate-400">Completing tasks or roadmap items automatically records history entries.</p>
          </div>
        ) : (
          <div className="relative pl-6 border-l-2 border-slate-200 space-y-6">
            {historyLogs.map((log) => (
              <div key={log.id} className="relative group">
                {/* Bullet node */}
                <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-white border-2 border-blue-600 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-slate-300 transition-all space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-2">
                      {typeIcons[log.type]}
                      <span className="font-bold text-slate-900 capitalize">{log.type} Activity</span>
                      <span className="text-slate-400">•</span>
                      <span className="text-blue-700 font-bold">{log.category}</span>
                    </div>

                    <span className="flex items-center space-x-1 text-slate-500 text-[11px]">
                      <Calendar className="w-3 h-3 text-slate-400" />
                      <span>{log.date}</span>
                    </span>
                  </div>

                  <p className="text-sm font-medium text-slate-700">{log.action}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
