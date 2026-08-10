/**
 * Landing.tsx
 * 
 * WHAT THIS FILE DOES:
 * Renders an attractive landing page introducing the Student Career Roadmap & Placement Readiness System.
 * Features:
 * - Hero banner with "Start Your Career Journey" CTA button
 * - Core features breakdown (10-Category Roadmap, Readiness Score, Skill Gap Analysis)
 * - "How It Works" 4-step process
 * - Key Student Benefits
 * - Direct transition into the student dashboard!
 */

import React from 'react';
import {
  Rocket,
  Target,
  CheckCircle2,
  ShieldCheck,
  Flame,
  Award,
  Zap,
  ArrowRight,
  BookOpen,
  BarChart3,
  Users
} from 'lucide-react';

interface LandingProps {
  onStartJourney: () => void;
}

export const Landing: React.FC<LandingProps> = ({ onStartJourney }) => {
  return (
    <div className="space-y-16 py-6 sm:py-10">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 lg:p-16 text-center shadow-xs">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-50/50 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs sm:text-sm font-semibold">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Built for CSE & Tech Students Placement Prep</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Master Your Placement Prep with <br className="hidden sm:inline" />
            <span className="text-blue-600">
              Structured Roadmaps & Readiness Analytics
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Stop guessing your interview readiness. Track your Aptitude, DSA, Core CS, Web Projects, Communication, and Resume progress in one centralized dashboard.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onStartJourney}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-blue-600 text-white font-bold text-base shadow-sm hover:bg-blue-700 active:scale-95 transition-all flex items-center justify-center space-x-2"
            >
              <Rocket className="w-5 h-5" />
              <span>Start Your Career Journey</span>
              <ArrowRight className="w-5 h-5 ml-1" />
            </button>
          </div>

          {/* Quick Stats Pill */}
          <div className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto text-left">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <p className="text-2xl font-black text-blue-600">10</p>
              <p className="text-xs text-slate-600 font-semibold">Preparation Categories</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <p className="text-2xl font-black text-amber-600">0-100</p>
              <p className="text-xs text-slate-600 font-semibold">Readiness Index</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <p className="text-2xl font-black text-green-600">100%</p>
              <p className="text-xs text-slate-600 font-semibold">Offline LocalStorage</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <p className="text-2xl font-black text-sky-600">100%</p>
              <p className="text-xs text-slate-600 font-semibold">Free & Open Source</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Core System Features</h2>
          <p className="text-sm text-slate-500 max-w-xl mx-auto">
            Everything you need to stay consistent, organize tasks, and clear technical interview rounds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white border border-slate-200 rounded-2xl space-y-3 shadow-xs hover:border-blue-300 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Target Career Path</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Define your job goals (e.g. Software Developer, Data Analyst, Full Stack SDE) along with target companies and deadlines.
            </p>
          </div>

          <div className="p-6 bg-white border border-slate-200 rounded-2xl space-y-3 shadow-xs hover:border-blue-300 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Placement Readiness Score</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Calculate an overall readiness score out of 100 based on weighted performance across Aptitude, DSA, Core CS, and Interview Prep.
            </p>
          </div>

          <div className="p-6 bg-white border border-slate-200 rounded-2xl space-y-3 shadow-xs hover:border-blue-300 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-green-50 text-green-700 border border-green-200 flex items-center justify-center">
              <BarChart3 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Skill Gap Identification</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Automatically flag weak preparation areas (&lt;50%) and receive actionable daily study recommendations.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-white border border-slate-200 rounded-2xl p-8 space-y-8 shadow-xs">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">How It Works in 4 Simple Steps</h2>
          <p className="text-sm text-slate-500">A clear, actionable roadmap for placement success.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <span className="text-xs font-bold text-blue-700 bg-blue-100 px-2.5 py-1 rounded-full border border-blue-200">Step 1</span>
            <h4 className="font-bold text-slate-900 text-base">Set Career Goal</h4>
            <p className="text-xs text-slate-600">Select your target role (Software Developer, Data Analyst) and target companies.</p>
          </div>

          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <span className="text-xs font-bold text-blue-700 bg-blue-100 px-2.5 py-1 rounded-full border border-blue-200">Step 2</span>
            <h4 className="font-bold text-slate-900 text-base">Follow Roadmap</h4>
            <p className="text-xs text-slate-600">Complete topics across 10 standard categories from Aptitude to Mock Interviews.</p>
          </div>

          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <span className="text-xs font-bold text-blue-700 bg-blue-100 px-2.5 py-1 rounded-full border border-blue-200">Step 3</span>
            <h4 className="font-bold text-slate-900 text-base">Log Daily Tasks</h4>
            <p className="text-xs text-slate-600">Create daily study tasks, mark them complete, and build your consistency streak.</p>
          </div>

          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <span className="text-xs font-bold text-blue-700 bg-blue-100 px-2.5 py-1 rounded-full border border-blue-200">Step 4</span>
            <h4 className="font-bold text-slate-900 text-base">Track Readiness</h4>
            <p className="text-xs text-slate-600">Monitor readiness analytics and unlock achievement badges as you reach 80+ score.</p>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="text-center p-8 bg-blue-50 border border-blue-200 rounded-2xl space-y-4 shadow-xs">
        <h3 className="text-2xl font-bold text-slate-900">Ready to Boost Your Placement Preparation?</h3>
        <p className="text-sm text-slate-600 max-w-lg mx-auto">
          No sign-up or credit card required. All data is saved directly in your browser.
        </p>
        <button
          onClick={onStartJourney}
          className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-xs transition-all inline-flex items-center space-x-2"
        >
          <Rocket className="w-4 h-4" />
          <span>Launch Student Dashboard</span>
        </button>
      </section>

    </div>
  );
};

function Sparkles(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg fill="currentColor" viewBox="0 0 20 20" {...props}>
      <path d="M10 2a1 1 0 011 1v1.323l1.954-1.954a1 1 0 111.414 1.414L12.414 5.73 13.737 7.05a1 1 0 01-1.414 1.414L11 7.15V8.5a1 1 0 11-2 0V7.148l-1.323 1.323a1 1 0 01-1.414-1.414L7.586 5.73 5.632 3.778a1 1 0 111.414-1.414L9 4.323V3a1 1 0 011-1z" />
    </svg>
  );
}
