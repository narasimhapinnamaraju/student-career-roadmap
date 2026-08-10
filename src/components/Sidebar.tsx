/**
 * Sidebar.tsx
 * 
 * WHAT THIS FILE DOES:
 * Renders the primary navigation sidebar listing all main pages/sections of the application.
 * Supports both desktop persistent view and mobile drawer toggle view.
 * 
 * WHY IT IS NEEDED:
 * Allows students to navigate easily between Dashboard, Career Goals, Roadmap, Tasks, Skills, Analytics, 
 * Readiness Score, Achievements, History, Milestones, Profile, and Settings.
 */

import React from 'react';
import {
  LayoutDashboard,
  Target,
  Map,
  CheckSquare,
  Award,
  BarChart3,
  ShieldCheck,
  Trophy,
  History,
  User,
  Settings,
  Home,
  Milestone,
  X,
  Sparkles
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onNavigate: (tab: string) => void;
  isOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onNavigate,
  isOpen,
  onCloseMobile,
}) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: 'Main' },
    { id: 'goals', label: 'Career Goals', icon: Target },
    { id: 'roadmap', label: 'Career Roadmap', icon: Map, badge: '10 Cats' },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare },
    { id: 'skills', label: 'Skills', icon: Award },
    { id: 'analytics', label: 'Progress Analytics', icon: BarChart3 },
    { id: 'readiness', label: 'Placement Readiness', icon: ShieldCheck, badge: 'Score' },
    { id: 'achievements', label: 'Achievements', icon: Trophy },
    { id: 'history', label: 'Prep History', icon: History },
    { id: 'milestones', label: 'Milestones', icon: Milestone },
    { id: 'profile', label: 'User Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'landing', label: 'Landing Page', icon: Home },
  ];

  const handleSelect = (id: string) => {
    onNavigate(id);
    onCloseMobile();
  };

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 md:hidden transition-opacity"
          onClick={onCloseMobile}
        />
      )}

      {/* Navigation Container */}
      <aside
        className={`fixed md:sticky top-16 left-0 z-40 w-64 bg-[#0f172a] border-r border-slate-800 text-slate-300 h-[calc(100vh-4rem)] flex flex-col justify-between transition-transform duration-300 ease-in-out shrink-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Top Header in Mobile View */}
        <div className="flex items-center justify-between p-4 border-b border-slate-800 md:hidden">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded bg-blue-600 flex items-center justify-center text-white font-bold text-xs">P</div>
            <span className="font-semibold text-white">Menu Navigation</span>
          </div>
          <button
            onClick={onCloseMobile}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Items List */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-1 custom-scrollbar">
          <div className="px-3 py-2 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            Placement Hub
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg font-medium text-sm transition-all ${
                  isActive
                    ? 'bg-slate-800 text-white font-semibold shadow-xs'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>

                {item.badge && (
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-md ${
                      isActive
                        ? 'bg-blue-900/60 text-blue-200 border border-blue-400/30'
                        : 'bg-slate-800 text-slate-400 border border-slate-700'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Footer / Tip Banner */}
        <div className="p-3 border-t border-slate-800 bg-slate-900/60">
          <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/50 text-xs text-slate-400 space-y-1">
            <div className="font-semibold text-slate-200 flex items-center space-x-1">
              <span>💡 Student Study Tip</span>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-400">
              Completing at least 1 task daily builds your streak and improves your readiness score!
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};
