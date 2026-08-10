/**
 * ProgressCard.tsx
 * 
 * WHAT THIS FILE DOES:
 * Displays a single stat metric (e.g. Overall Progress, Readiness Score, Active Streak, Tasks Completed) 
 * inside a modern visual card with progress bar and color accents.
 */

import React from 'react';
import { LucideIcon } from 'lucide-react';

interface ProgressCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  progressPercent?: number;
  icon: LucideIcon;
  badgeText?: string;
  badgeColor?: 'indigo' | 'amber' | 'emerald' | 'rose' | 'sky';
  onClick?: () => void;
}

export const ProgressCard: React.FC<ProgressCardProps> = ({
  title,
  value,
  subtitle,
  progressPercent,
  icon: Icon,
  badgeText,
  badgeColor = 'indigo',
  onClick,
}) => {
  const colorMap = {
    indigo: {
      bg: 'bg-blue-50',
      text: 'text-blue-700',
      border: 'border-blue-200',
      bar: 'bg-blue-600',
    },
    amber: {
      bg: 'bg-amber-50',
      text: 'text-amber-700',
      border: 'border-amber-200',
      bar: 'bg-amber-500',
    },
    emerald: {
      bg: 'bg-green-50',
      text: 'text-green-700',
      border: 'border-green-200',
      bar: 'bg-green-600',
    },
    rose: {
      bg: 'bg-rose-50',
      text: 'text-rose-700',
      border: 'border-rose-200',
      bar: 'bg-rose-500',
    },
    sky: {
      bg: 'bg-sky-50',
      text: 'text-sky-700',
      border: 'border-sky-200',
      bar: 'bg-sky-500',
    },
  };

  const colors = colorMap[badgeColor];

  return (
    <div
      onClick={onClick}
      className={`bg-white border border-slate-200 rounded-xl p-5 shadow-xs transition-all duration-200 hover:border-slate-300 hover:shadow-sm ${
        onClick ? 'cursor-pointer hover:-translate-y-0.5' : ''
      }`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{title}</p>
          <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1.5">{value}</p>
        </div>

        <div className={`p-2.5 rounded-xl ${colors.bg} ${colors.text} ${colors.border} border`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>

      {progressPercent !== undefined && (
        <div className="mt-4 space-y-1.5">
          <div className="flex justify-between text-xs text-slate-500">
            <span>Progress Rate</span>
            <span className="font-semibold text-slate-800">{progressPercent}%</span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div
              className={`h-full ${colors.bar} transition-all duration-500 rounded-full`}
              style={{ width: `${Math.min(100, Math.max(0, progressPercent))}%` }}
            />
          </div>
        </div>
      )}

      {(subtitle || badgeText) && (
        <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
          {subtitle && <span className="text-slate-500 font-medium">{subtitle}</span>}
          {badgeText && (
            <span className={`px-2 py-0.5 rounded-full font-semibold text-[11px] ${colors.bg} ${colors.text} ${colors.border} border`}>
              {badgeText}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
