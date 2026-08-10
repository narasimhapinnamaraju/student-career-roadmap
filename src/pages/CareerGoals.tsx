/**
 * CareerGoals.tsx
 * 
 * WHAT THIS FILE DOES:
 * Form to define and edit student placement goals (Target role, target companies, start date, target date, career objective).
 * 
 * WHY IT IS NEEDED:
 * Keeps students focused on specific job roles and company expectations.
 */

import React, { useState } from 'react';
import { Target, Building, Calendar, FileText, CheckCircle2 } from 'lucide-react';
import { CareerGoal } from '../types';

interface CareerGoalsProps {
  careerGoal: CareerGoal;
  onSave: (updatedGoal: CareerGoal) => void;
}

export const CareerGoals: React.FC<CareerGoalsProps> = ({ careerGoal, onSave }) => {
  const [formData, setFormData] = useState<CareerGoal>({
    ...careerGoal,
  });
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [companyInput, setCompanyInput] = useState('');

  const SUGGESTED_ROLES = [
    'Software Developer',
    'Full Stack Developer',
    'Data Analyst',
    'Data Scientist',
    'AI/ML Engineer',
    'Java Developer',
    'Python Developer',
    'Frontend Developer',
    'Backend Developer',
    'DevOps Engineer',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleAddCompany = () => {
    if (companyInput.trim()) {
      setFormData({
        ...formData,
        targetCompanies: [...formData.targetCompanies, companyInput.trim()],
      });
      setCompanyInput('');
    }
  };

  const handleRemoveCompany = (index: number) => {
    const updated = formData.targetCompanies.filter((_, i) => i !== index);
    setFormData({ ...formData, targetCompanies: updated });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-2 shadow-xs">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Career Goal Management</h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Define your primary placement target role, target companies, and preparation timeline.
            </p>
          </div>
        </div>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-xl bg-green-50 border border-green-200 text-green-700 text-sm font-semibold flex items-center space-x-2">
          <CheckCircle2 className="w-5 h-5" />
          <span>Career goals updated and saved to LocalStorage!</span>
        </div>
      )}

      {/* Goal Form */}
      <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
        
        {/* Role Selection */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            Target Job Role / Path
          </label>
          <select
            value={formData.targetPath}
            onChange={(e) => setFormData({ ...formData, targetPath: e.target.value, desiredRole: e.target.value })}
            className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
          >
            {SUGGESTED_ROLES.map((role) => (
              <option key={role} value={role}>{role}</option>
            ))}
          </select>
        </div>

        {/* Custom Role Title */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            Specific Job Title Details
          </label>
          <input
            type="text"
            value={formData.desiredRole}
            onChange={(e) => setFormData({ ...formData, desiredRole: e.target.value })}
            placeholder="e.g. SDE-1 (Full Stack & AI Focus)"
            className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
            required
          />
        </div>

        {/* Target Companies */}
        <div className="space-y-3">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center space-x-1">
            <Building className="w-4 h-4 text-blue-600" />
            <span>Target Companies</span>
          </label>

          <div className="flex gap-2">
            <input
              type="text"
              value={companyInput}
              onChange={(e) => setCompanyInput(e.target.value)}
              placeholder="Add company (e.g. Google, Amazon, TCS Digital)"
              className="flex-1 bg-white border border-slate-200 text-slate-900 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
            />
            <button
              type="button"
              onClick={handleAddCompany}
              className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-colors"
            >
              Add
            </button>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {formData.targetCompanies.map((comp, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-lg bg-blue-50 text-blue-700 border border-blue-200 text-xs font-medium flex items-center space-x-2"
              >
                <span>{comp}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveCompany(idx)}
                  className="text-blue-600 hover:text-rose-600 font-bold"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Dates */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center space-x-1">
              <Calendar className="w-4 h-4 text-blue-600" />
              <span>Preparation Start Date</span>
            </label>
            <input
              type="date"
              value={formData.startDate}
              onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
              className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center space-x-1">
              <Calendar className="w-4 h-4 text-amber-600" />
              <span>Target Completion Date</span>
            </label>
            <input
              type="date"
              value={formData.targetDate}
              onChange={(e) => setFormData({ ...formData, targetDate: e.target.value })}
              className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
              required
            />
          </div>
        </div>

        {/* Career Objective */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center space-x-1">
            <FileText className="w-4 h-4 text-blue-600" />
            <span>Career Objective</span>
          </label>
          <textarea
            rows={4}
            value={formData.objective}
            onChange={(e) => setFormData({ ...formData, objective: e.target.value })}
            placeholder="Write your career goal objective..."
            className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl p-4 text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
          />
        </div>

        {/* Save Button */}
        <button
          type="submit"
          className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-xs transition-all"
        >
          Save Career Goal
        </button>

      </form>

    </div>
  );
};
