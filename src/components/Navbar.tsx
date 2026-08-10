/**
 * Navbar.tsx
 * 
 * WHAT THIS FILE DOES:
 * Renders the top navigation header bar containing:
 * - App logo & name ("Placement Readiness Tracker")
 * - Current preparation streak badge (e.g. "🔥 4 Day Streak")
 * - Mobile sidebar menu toggle button
 * - Quick user profile shortcut
 * 
 * WHY IT IS NEEDED:
 * Provides consistent top-level navigation, streak status visibility, and responsive controls on all device screens.
 */

import React from 'react';
import { Menu, Flame, User, Rocket, RefreshCw } from 'lucide-react';
import { UserProfile, StreakInfo } from '../types';

interface NavbarProps {
  profile: UserProfile;
  streak: StreakInfo;
  activeTab: string;
  onNavigate: (tab: string) => void;
  onToggleSidebar: () => void;
  onResetData: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  profile,
  streak,
  activeTab,
  onNavigate,
  onToggleSidebar,
  onResetData,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200 text-slate-800 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Left Side: Mobile Menu Button & Brand Logo */}
        <div className="flex items-center space-x-3">
          <button
            onClick={onToggleSidebar}
            className="md:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            title="Toggle Sidebar"
          >
            <Menu className="w-6 h-6" />
          </button>

          <button
            onClick={() => onNavigate('dashboard')}
            className="flex items-center space-x-2.5 text-left group focus:outline-none"
          >
            <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-xs group-hover:bg-blue-700 transition-colors">
              P
            </div>
            <div>
              <span className="font-bold text-base sm:text-lg tracking-tight text-slate-900">
                PrepTracker
              </span>
              <span className="hidden sm:inline-block ml-2 text-xs font-semibold px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200">
                CSE Placement Prep
              </span>
            </div>
          </button>
        </div>

        {/* Right Side: Streak Badge, Quick Navigation, User Profile */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          {/* Daily Streak Indicator */}
          <div
            onClick={() => onNavigate('dashboard')}
            className="cursor-pointer flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100 transition-all text-xs sm:text-sm font-semibold"
            title={`Current Streak: ${streak.currentStreak} Days! (Longest: ${streak.longestStreak} Days)`}
          >
            <Flame className="w-4 h-4 text-amber-500 fill-amber-500 animate-pulse" />
            <span>{streak.currentStreak} Day Streak</span>
          </div>

          {/* Quick Demo Reset Shortcut */}
          <button
            onClick={onResetData}
            className="hidden lg:flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
            title="Reset to Demo Data"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Demo Data</span>
          </button>

          {/* Profile Badge Button */}
          <button
            onClick={() => onNavigate('profile')}
            className={`flex items-center space-x-2 px-2.5 py-1.5 rounded-xl transition-all border ${
              activeTab === 'profile'
                ? 'bg-blue-50 border-blue-200 text-blue-700 font-semibold'
                : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200 hover:text-slate-900'
            }`}
          >
            <div className="w-7 h-7 rounded-full bg-blue-100 border border-blue-300 overflow-hidden flex items-center justify-center shrink-0">
              {profile.profilePhoto ? (
                <img src={profile.profilePhoto} alt={profile.fullName} className="w-full h-full object-cover" />
              ) : (
                <User className="w-4 h-4 text-blue-600" />
              )}
            </div>
            <span className="hidden md:inline text-xs sm:text-sm font-medium max-w-[120px] truncate">
              {profile.fullName || 'Student Profile'}
            </span>
          </button>
        </div>

      </div>
    </header>
  );
};
