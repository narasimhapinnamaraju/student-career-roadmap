/**
 * achievements.ts
 * 
 * WHAT THIS FILE DOES:
 * Evaluates achievement unlocks based on student progress, streak, completed tasks, and readiness score.
 * 
 * WHY IT IS NEEDED:
 * Gamifies student preparation to maintain daily motivation and track career milestones.
 */

import { AppState, Achievement } from '../types';
import { calculatePlacementReadiness } from './calculations';

export function evaluateAchievements(state: AppState): Achievement[] {
  const completedTasksCount = state.tasks.filter((t) => t.status === 'Completed').length;
  const currentStreak = state.streak.currentStreak;
  const readiness = calculatePlacementReadiness(state);

  const dsaRoadmap = state.roadmap.filter((r) => r.category.includes('Data Structures'));
  const dsaCompleted = dsaRoadmap.length > 0 && dsaRoadmap.every((r) => r.completed);

  const completedCategories = new Set(
    state.roadmap.filter((r) => r.completed).map((r) => r.category)
  );

  const allRoadmapCompleted = state.roadmap.length > 0 && state.roadmap.every((r) => r.completed);

  return state.achievements.map((ach) => {
    let unlocked = ach.unlocked;
    let progressPercent = ach.progressPercent;
    let unlockedAt = ach.unlockedAt;

    switch (ach.id) {
      case 'ach-1': // First Step: 1 task completed
        progressPercent = Math.min(100, (completedTasksCount / 1) * 100);
        if (completedTasksCount >= 1 && !unlocked) {
          unlocked = true;
          unlockedAt = new Date().toISOString().split('T')[0];
        }
        break;

      case 'ach-2': // Getting Started: 5 tasks completed
        progressPercent = Math.min(100, (completedTasksCount / 5) * 100);
        if (completedTasksCount >= 5 && !unlocked) {
          unlocked = true;
          unlockedAt = new Date().toISOString().split('T')[0];
        }
        break;

      case 'ach-3': // Consistency King: 7 day streak
        progressPercent = Math.min(100, Math.round((currentStreak / 7) * 100));
        if (currentStreak >= 7 && !unlocked) {
          unlocked = true;
          unlockedAt = new Date().toISOString().split('T')[0];
        }
        break;

      case 'ach-4': // DSA Master: all DSA roadmap items completed
        const dsaDoneCount = dsaRoadmap.filter((r) => r.completed).length;
        progressPercent = dsaRoadmap.length > 0 ? Math.round((dsaDoneCount / dsaRoadmap.length) * 100) : 0;
        if (dsaCompleted && !unlocked) {
          unlocked = true;
          unlockedAt = new Date().toISOString().split('T')[0];
        }
        break;

      case 'ach-5': // Roadmap Explorer: 5 categories completed
        progressPercent = Math.min(100, Math.round((completedCategories.size / 5) * 100));
        if (completedCategories.size >= 5 && !unlocked) {
          unlocked = true;
          unlockedAt = new Date().toISOString().split('T')[0];
        }
        break;

      case 'ach-6': // Interview Ready: 80+ readiness score
        progressPercent = Math.min(100, Math.round((readiness.score / 80) * 100));
        if (readiness.score >= 80 && !unlocked) {
          unlocked = true;
          unlockedAt = new Date().toISOString().split('T')[0];
        }
        break;

      case 'ach-7': // Goal Achieved: complete 100% of roadmap
        const totalRm = state.roadmap.length;
        const doneRm = state.roadmap.filter((r) => r.completed).length;
        progressPercent = totalRm > 0 ? Math.round((doneRm / totalRm) * 100) : 0;
        if (allRoadmapCompleted && !unlocked) {
          unlocked = true;
          unlockedAt = new Date().toISOString().split('T')[0];
        }
        break;

      default:
        break;
    }

    return {
      ...ach,
      unlocked,
      progressPercent,
      unlockedAt,
    };
  });
}
