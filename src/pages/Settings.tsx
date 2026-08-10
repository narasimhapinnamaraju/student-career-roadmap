/**
 * Settings.tsx
 * 
 * WHAT THIS FILE DOES:
 * Allows students to:
 * - Reset back to initial demo data (Narasimha sample profile)
 * - Clear all LocalStorage data
 * - Export placement progress report in JSON or CSV format
 * - Import a JSON backup file
 */

import React, { useRef, useState } from 'react';
import { Settings as SettingsIcon, Download, RefreshCw, Trash2, Upload, CheckCircle2, ShieldCheck } from 'lucide-react';
import { AppState } from '../types';
import { exportDataAsJSON, exportTasksAsCSV } from '../utils/localStorage';

interface SettingsProps {
  state: AppState;
  onResetDemoData: () => void;
  onClearData: () => void;
  onImportJSON: (importedState: AppState) => void;
}

export const Settings: React.FC<SettingsProps> = ({
  state,
  onResetDemoData,
  onClearData,
  onImportJSON,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const showNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 3500);
  };

  const handleExportJSON = () => {
    exportDataAsJSON(state);
    showNotice('Exported progress report as JSON file!');
  };

  const handleExportCSV = () => {
    exportTasksAsCSV(state);
    showNotice('Exported task spreadsheet as CSV file!');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (parsed.profile && parsed.tasks) {
          onImportJSON(parsed as AppState);
          showNotice('Successfully imported data from JSON backup!');
        } else {
          alert('Invalid backup file structure.');
        }
      } catch (err) {
        alert('Error parsing JSON backup file.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-2 shadow-xs">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center">
            <SettingsIcon className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">System Settings & Data Management</h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Export reports, backup data, or restore sample demo dataset.
            </p>
          </div>
        </div>
      </div>

      {notice && (
        <div className="p-4 rounded-xl bg-green-50 border border-green-200 text-green-800 text-sm font-semibold flex items-center space-x-2">
          <CheckCircle2 className="w-5 h-5 text-green-600" />
          <span>{notice}</span>
        </div>
      )}

      {/* Export Section */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xs">
        <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
          <Download className="w-5 h-5 text-blue-600" />
          <span>Export Preparation Data</span>
        </h3>
        <p className="text-xs text-slate-500">
          Download your profile, career goals, roadmap, task history, and readiness score to your computer.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 pt-2">
          <button
            onClick={handleExportJSON}
            className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow-xs transition-all flex items-center justify-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Export Complete JSON Report</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 font-bold text-xs sm:text-sm transition-all flex items-center justify-center space-x-2"
          >
            <Download className="w-4 h-4 text-green-600" />
            <span>Export Tasks Spreadsheet (CSV)</span>
          </button>
        </div>
      </div>

      {/* Backup & Restore */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xs">
        <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
          <Upload className="w-5 h-5 text-sky-600" />
          <span>Import / Backup Data</span>
        </h3>
        <p className="text-xs text-slate-500">
          Restore data from a previously saved JSON backup file.
        </p>

        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept=".json"
          className="hidden"
        />

        <button
          onClick={() => fileInputRef.current?.click()}
          className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 font-bold text-xs sm:text-sm transition-all flex items-center space-x-2"
        >
          <Upload className="w-4 h-4 text-sky-600" />
          <span>Select JSON Backup File</span>
        </button>
      </div>

      {/* Demo Reset & Danger Zone */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xs">
        <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
          <RefreshCw className="w-5 h-5 text-amber-600" />
          <span>Reset Sample Demo Data</span>
        </h3>
        <p className="text-xs text-slate-500">
          Re-populate sample realistic dataset ("Narasimha" profile, sample tasks, roadmap items, and initial readiness score).
        </p>

        <div className="flex flex-col sm:flex-row gap-4 pt-2">
          <button
            onClick={() => {
              if (confirm('Reset to demo dataset? All current custom changes will be overwritten.')) {
                onResetDemoData();
                showNotice('Reset back to sample demo data!');
              }
            }}
            className="px-5 py-3 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-bold text-xs sm:text-sm transition-all flex items-center space-x-2"
          >
            <RefreshCw className="w-4 h-4 text-amber-600" />
            <span>Reset to Demo Data</span>
          </button>

          <button
            onClick={() => {
              if (confirm('Are you sure you want to clear ALL LocalStorage data?')) {
                onClearData();
                showNotice('Cleared all LocalStorage data.');
              }
            }}
            className="px-5 py-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 font-bold text-xs sm:text-sm transition-all flex items-center space-x-2"
          >
            <Trash2 className="w-4 h-4 text-rose-600" />
            <span>Clear All Data</span>
          </button>
        </div>
      </div>

    </div>
  );
};
