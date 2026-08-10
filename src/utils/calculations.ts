/**
 * calculations.ts
 * 
 * WHAT THIS FILE DOES:
 * Contains mathematical calculation functions for:
 * 1. Skill level determination (Beginner, Intermediate, Advanced, Interview Ready)
 * 2. Category progress calculation
 * 3. Overall preparation percentage
 * 4. Placement Readiness Score (weighted formula based on requirements section 11)
 * 5. Streak calculation (consecutive days of completed tasks)
 * 
 * WHY IT IS NEEDED:
 * Keeps mathematical business logic separated from UI components, making the app easy to test and understand.
 */

import { AppState, Skill, Task, RoadmapItem, StreakInfo } from '../types';

/**
 * Determines skill level label based on percentage.
 * LOGIC EXPLANATION FOR BEGINNERS:
 * - 0% to 39%   = Beginner (Just started learning fundamental concepts)
 * - 40% to 69%  = Intermediate (Understands core ideas, needs more practice)
 * - 70% to 89%  = Advanced (Strong topic command, ready for problem-solving)
 * - 90% to 100% = Interview Ready (Mastered the skill for technical rounds)
 */
export function getSkillLevelFromPercentage(percent: number): Skill['level'] {
  if (percent >= 90) return 'Interview Ready';
  if (percent >= 70) return 'Advanced';
  if (percent >= 40) return 'Intermediate';
  return 'Beginner';
}

/**
 * Calculates progress percentage for a specific category based on completed tasks & roadmap items.
 */
export function calculateCategoryProgress(
  category: string,
  tasks: Task[],
  roadmap: RoadmapItem[],
  skills: Skill[]
): number {
  // Find manually configured skill percentage if any
  const skill = skills.find((s) => s.category.toLowerCase() === category.toLowerCase());

  // Count roadmap items in this category
  const categoryRoadmap = roadmap.filter((r) => r.category.toLowerCase() === category.toLowerCase());
  const completedRoadmap = categoryRoadmap.filter((r) => r.completed);

  // Count tasks in this category
  const categoryTasks = tasks.filter((t) => t.category.toLowerCase() === category.toLowerCase());
  const completedTasks = categoryTasks.filter((t) => t.status === 'Completed');

  const totalItems = categoryRoadmap.length + categoryTasks.length;
  if (totalItems === 0) {
    return skill ? skill.progress : 0;
  }

  const completedCount = completedRoadmap.length + completedTasks.length;
  const calculatedPercent = Math.round((completedCount / totalItems) * 100);

  // If user explicitly set skill progress, take average or maximum
  if (skill) {
    return Math.round((calculatedPercent + skill.progress) / 2);
  }
  return calculatedPercent;
}

/**
 * Calculates Placement Readiness Score (0 to 100) using exact category weightings:
 * - Aptitude: 15%
 * - Programming: 15%
 * - DSA: 20%
 * - Core CS: 10%
 * - Projects: 15%
 * - Communication: 10%
 * - Resume: 5%
 * - Interview Preparation: 10%
 * Total = 100%
 */
export function calculatePlacementReadiness(state: AppState): {
  score: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Interview Ready';
  categoryScores: Record<string, number>;
} {
  const getProgressFor = (catName: string): number => {
    // Find skill progress
    const sk = state.skills.find(
      (s) => s.category.toLowerCase().includes(catName.toLowerCase()) || catName.toLowerCase().includes(s.category.toLowerCase())
    );
    return sk ? sk.progress : 0;
  };

  const scores = {
    Aptitude: getProgressFor('Aptitude'),
    Programming: getProgressFor('Programming'),
    DSA: getProgressFor('Data Structures') || getProgressFor('DSA'),
    CoreCS: getProgressFor('Core CS'),
    Projects: getProgressFor('Projects'),
    Communication: getProgressFor('Communication'),
    Resume: getProgressFor('Resume'),
    InterviewPrep: getProgressFor('Interview'),
  };

  // Weighted calculation formula
  const weightedScore = Math.round(
    scores.Aptitude * 0.15 +
    scores.Programming * 0.15 +
    scores.DSA * 0.20 +
    scores.CoreCS * 0.10 +
    scores.Projects * 0.15 +
    scores.Communication * 0.10 +
    scores.Resume * 0.05 +
    scores.InterviewPrep * 0.10
  );

  let level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Interview Ready' = 'Beginner';
  if (weightedScore >= 80) level = 'Interview Ready';
  else if (weightedScore >= 60) level = 'Advanced';
  else if (weightedScore >= 40) level = 'Intermediate';

  return {
    score: Math.min(100, Math.max(0, weightedScore)),
    level,
    categoryScores: scores,
  };
}

/**
 * Calculates overall task completion percentage: (Completed Tasks / Total Tasks) * 100
 */
export function calculateOverallTaskProgress(tasks: Task[]): number {
  if (tasks.length === 0) return 0;
  const completed = tasks.filter((t) => t.status === 'Completed').length;
  return Math.round((completed / tasks.length) * 100);
}

/**
 * Updates user streak when a task is completed today.
 */
export function updateStreakOnActivity(streak: StreakInfo, dateStr: string = new Date().toISOString().split('T')[0]): StreakInfo {
  const activeDates = new Set(streak.activeDates);
  activeDates.add(dateStr);

  const sortedDates = Array.from(activeDates).sort();
  
  // Calculate current streak backwards from today
  let currentStreak = 0;
  let checkDate = new Date(dateStr);

  while (true) {
    const formatted = checkDate.toISOString().split('T')[0];
    if (activeDates.has(formatted)) {
      currentStreak++;
      // Move 1 day back
      checkDate.setDate(checkDate.getDate() - 1);
    } else {
      break;
    }
  }

  const longestStreak = Math.max(streak.longestStreak, currentStreak);

  return {
    currentStreak,
    longestStreak,
    lastActiveDate: dateStr,
    activeDates: sortedDates,
  };
}
