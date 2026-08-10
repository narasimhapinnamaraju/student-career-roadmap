/**
 * localStorage.ts
 * 
 * WHAT THIS FILE DOES:
 * Provides safe helper functions to read, write, update, and reset application data in the browser's LocalStorage.
 * 
 * WHY IT IS NEEDED:
 * According to requirement #22, all student data must persist locally without requiring a backend server.
 * When the browser refreshes or closes, the data remains safely saved.
 */

import { AppState } from '../types';
import { INITIAL_APP_STATE } from '../data/defaultData';

const LOCAL_STORAGE_KEY = 'placement_readiness_tracker_v1';

/**
 * Loads application state from LocalStorage.
 * If data is missing or corrupted, returns default initial demo state safely.
 */
export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) {
      // First time user: save initial demo data and return
      saveState(INITIAL_APP_STATE);
      return INITIAL_APP_STATE;
    }
    const parsed = JSON.parse(raw) as AppState;
    // Verify required fields exist
    if (!parsed.profile || !parsed.tasks || !parsed.skills) {
      return INITIAL_APP_STATE;
    }
    return parsed;
  } catch (error) {
    console.error('Error reading LocalStorage, falling back to default data:', error);
    return INITIAL_APP_STATE;
  }
}

/**
 * Saves entire AppState object into LocalStorage using JSON.stringify().
 */
export function saveState(state: AppState): boolean {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch (error) {
    console.error('Failed to save to LocalStorage:', error);
    return false;
  }
}

/**
 * Resets application data back to default initial demo data.
 */
export function resetToDefaultData(): AppState {
  saveState(INITIAL_APP_STATE);
  return INITIAL_APP_STATE;
}

/**
 * Clears all LocalStorage data.
 */
export function clearAllData(): void {
  localStorage.removeItem(LOCAL_STORAGE_KEY);
}

/**
 * Exports current AppState as a downloadable JSON file.
 */
export function exportDataAsJSON(state: AppState): void {
  const jsonString = JSON.stringify(state, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `Placement_Readiness_Report_${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Exports tasks as a downloadable CSV spreadsheet.
 */
export function exportTasksAsCSV(state: AppState): void {
  const headers = ['Task Name', 'Category', 'Priority', 'Status', 'Due Date', 'Created Date', 'Completed Date'];
  const rows = state.tasks.map(t => [
    `"${t.name.replace(/"/g, '""')}"`,
    `"${t.category}"`,
    `"${t.priority}"`,
    `"${t.status}"`,
    `"${t.dueDate}"`,
    `"${t.createdDate}"`,
    `"${t.completedDate || ''}"`
  ]);

  const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `Placement_Tasks_${new Date().toISOString().split('T')[0]}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
