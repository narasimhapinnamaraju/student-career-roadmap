/**
 * recommendations.ts
 * 
 * WHAT THIS FILE DOES:
 * Dynamically generates personalized study recommendations and skill gap identification using rule-based JavaScript logic.
 * 
 * WHY IT IS NEEDED:
 * Helps students instantly spot their weakest preparation areas and gives actionable daily advice.
 * Note for beginner students: This engine uses JavaScript conditional rules (if/else checks) on LocalStorage data.
 */

import { AppState } from '../types';
import { calculatePlacementReadiness } from './calculations';

export interface SkillGap {
  category: string;
  progress: number;
  message: string;
  priority: 'High' | 'Medium' | 'Low';
  suggestedAction: string;
}

export interface Recommendation {
  id: string;
  title: string;
  category: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  actionType: 'task' | 'roadmap' | 'practice';
}

/**
 * Identifies weak skill categories (< 60% progress) and formats gap analysis.
 */
export function identifySkillGaps(state: AppState): SkillGap[] {
  const gaps: SkillGap[] = [];

  state.skills.forEach((skill) => {
    if (skill.progress < 50) {
      let message = `${skill.category} is currently one of your weakest preparation areas (${skill.progress}%).`;
      let suggestedAction = `Focus on completing basic topics in ${skill.category}.`;

      if (skill.category.includes('DSA')) {
        message = `Your DSA score is ${skill.progress}%. Technical interviewers test DSA heavily.`;
        suggestedAction = 'Practice 2 problems daily on Arrays, Linked Lists, and Binary Trees.';
      } else if (skill.category.includes('Aptitude')) {
        message = `Aptitude is at ${skill.progress}%. Aptitude rounds eliminate up to 60% of candidates in initial company filters.`;
        suggestedAction = 'Solve 10 practice questions on Percentages, Ratio, and Time & Work.';
      } else if (skill.category.includes('Communication')) {
        message = `Communication readiness is at ${skill.progress}%. Soft skills determine HR & Managerial round success.`;
        suggestedAction = 'Practice your 1-minute self-introduction and standard behavioral HR questions.';
      } else if (skill.category.includes('Core CS')) {
        message = `Core CS is at ${skill.progress}%. Expect direct theoretical questions in DBMS, OS, and SQL.`;
        suggestedAction = 'Revise DBMS Normalization, SQL JOIN queries, and OS Process Scheduling.';
      } else if (skill.category.includes('Interview')) {
        message = `Interview preparation is at ${skill.progress}%. Practice under real mock conditions.`;
        suggestedAction = 'Schedule a peer mock technical interview or record your answers to common SDE questions.';
      }

      gaps.push({
        category: skill.category,
        progress: skill.progress,
        message,
        priority: skill.progress < 40 ? 'High' : 'Medium',
        suggestedAction,
      });
    }
  });

  // Sort gaps by lowest progress first
  return gaps.sort((a, b) => a.progress - b.progress);
}

/**
 * Generates dynamic recommendations based on state data.
 */
export function generateRecommendations(state: AppState): Recommendation[] {
  const recommendations: Recommendation[] = [];
  const readinessInfo = calculatePlacementReadiness(state);

  // 1. Overall Readiness Rule
  if (readinessInfo.score >= 80) {
    recommendations.push({
      id: 'rec-readiness-high',
      title: 'Interview Ready Status Achieved!',
      category: 'Overall',
      description: 'Your overall score is 80+. Focus on company-specific previous placement papers and timed coding rounds.',
      priority: 'Low',
      actionType: 'practice',
    });
  } else if (readinessInfo.score < 50) {
    recommendations.push({
      id: 'rec-readiness-low',
      title: 'Accelerate Core Preparation',
      category: 'Overall',
      description: `Your placement readiness score is ${readinessInfo.score}/100. Complete at least 2 roadmap tasks daily to reach intermediate readiness.`,
      priority: 'High',
      actionType: 'roadmap',
    });
  }

  // 2. Specific Category Rules
  const dsaSkill = state.skills.find((s) => s.category.includes('DSA'));
  if (dsaSkill && dsaSkill.progress < 60) {
    recommendations.push({
      id: 'rec-dsa',
      title: 'Daily DSA Practice (30 Mins)',
      category: 'Data Structures & Algorithms',
      description: 'Solve 2 problems on Arrays/Strings using Two-Pointers or Sliding Window.',
      priority: 'High',
      actionType: 'task',
    });
  }

  const aptitudeSkill = state.skills.find((s) => s.category.includes('Aptitude'));
  if (aptitudeSkill && aptitudeSkill.progress < 60) {
    recommendations.push({
      id: 'rec-apti',
      title: 'Quantitative Speed Test',
      category: 'Aptitude',
      description: 'Complete 10 aptitude questions on Time & Work / Percentages to boost speed.',
      priority: 'Medium',
      actionType: 'task',
    });
  }

  const projectSkill = state.skills.find((s) => s.category.includes('Projects'));
  if (projectSkill && projectSkill.progress < 70) {
    recommendations.push({
      id: 'rec-proj',
      title: 'Document Your Major Project',
      category: 'Projects',
      description: 'Create a clear README on GitHub explaining architecture, features, and live demo link.',
      priority: 'High',
      actionType: 'task',
    });
  }

  const resumeSkill = state.skills.find((s) => s.category.includes('Resume'));
  if (resumeSkill && resumeSkill.progress < 80) {
    recommendations.push({
      id: 'rec-resume',
      title: 'Optimize Resume for ATS Filters',
      category: 'Resume',
      description: 'Add measurable impact numbers (e.g. "Improved response time by 20%") and clear tech stack tags.',
      priority: 'Medium',
      actionType: 'task',
    });
  }

  // 3. Pending Tasks Rule
  const pendingTasks = state.tasks.filter((t) => t.status === 'Pending');
  if (pendingTasks.length > 0) {
    recommendations.push({
      id: 'rec-pending',
      title: `Clear Pending Tasks (${pendingTasks.length} waiting)`,
      category: 'Tasks',
      description: `You have ${pendingTasks.length} pending tasks. Finish "${pendingTasks[0].name}" first.`,
      priority: 'High',
      actionType: 'task',
    });
  }

  return recommendations;
}
