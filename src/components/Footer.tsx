/**
 * Footer.tsx
 * 
 * WHAT THIS FILE DOES:
 * Renders the page footer with quick navigation links, technology stack information, and copyright.
 */

import React from 'react';
import { Rocket, Heart } from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-white border-t border-slate-200 text-slate-500 py-8 px-4 sm:px-6 lg:px-8 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
        
        {/* Brand info */}
        <div className="flex items-center space-x-2.5">
          <div className="w-7 h-7 rounded bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
            P
          </div>
          <div>
            <span className="font-bold text-slate-900">Student Career Roadmap System</span>
            <p className="text-xs text-slate-500">Built for CSE & Engineering Students Placement Prep</p>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-slate-600 font-medium">
          <button onClick={() => onNavigate('dashboard')} className="hover:text-blue-600 transition-colors">
            Dashboard
          </button>
          <button onClick={() => onNavigate('roadmap')} className="hover:text-blue-600 transition-colors">
            Roadmap
          </button>
          <button onClick={() => onNavigate('tasks')} className="hover:text-blue-600 transition-colors">
            Tasks
          </button>
          <button onClick={() => onNavigate('readiness')} className="hover:text-blue-600 transition-colors">
            Readiness Score
          </button>
          <button onClick={() => onNavigate('settings')} className="hover:text-blue-600 transition-colors">
            Settings
          </button>
        </div>

        {/* LocalStorage note */}
        <div className="text-xs text-slate-500 text-center md:text-right">
          <span className="font-medium">Stored in Browser LocalStorage • No Server Required</span>
          <div className="flex items-center justify-center md:justify-end space-x-1 mt-0.5 text-[11px]">
            <span>Crafted with</span>
            <Heart className="w-3 h-3 text-rose-500 fill-rose-500 inline" />
            <span>for placement aspirants</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
