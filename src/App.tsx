/**
 * App.tsx
 * 
 * WHAT THIS FILE DOES:
 * Main Application Component:
 * 1. Initializes state from LocalStorage using loadState()
 * 2. Manages tab navigation (Dashboard, Goals, Roadmap, Tasks, Skills, Analytics, Readiness, Achievements, History, Milestones, Profile, Settings)
 * 3. Handles state updates (adding/editing tasks, marking completion, updating skills, calculating streaks)
 * 4. Automatically saves updated state to LocalStorage after every change!
 */

import React, { useState, useEffect } from 'react';
import { AppState, Task, RoadmapItem, UserProfile, CareerGoal } from './types';
import { loadState, saveState, resetToDefaultData, clearAllData } from './utils/localStorage';
import { updateStreakOnActivity } from './utils/calculations';
import { evaluateAchievements } from './utils/achievements';

// Components & Layout
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { Footer } from './components/Footer';

// Pages
import { Landing } from './pages/Landing';
import { Dashboard } from './pages/Dashboard';
import { CareerGoals } from './pages/CareerGoals';
import { Roadmap } from './pages/Roadmap';
import { Tasks } from './pages/Tasks';
import { Skills } from './pages/Skills';
import { Analytics } from './pages/Analytics';
import { Readiness } from './pages/Readiness';
import { Achievements } from './pages/Achievements';
import { History } from './pages/History';
import { Milestones } from './pages/Milestones';
import { Profile } from './pages/Profile';
import { Settings } from './pages/Settings';

export default function App() {
  // Load initial state from LocalStorage
  const [state, setState] = useState<AppState>(() => loadState());
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [isAddTaskModalOpen, setIsAddTaskModalOpen] = useState<boolean>(false);

  // Synchronize state changes to LocalStorage
  const updateAndSaveState = (newState: AppState) => {
    // Re-evaluate achievements whenever state updates
    const updatedAchievements = evaluateAchievements(newState);
    const finalState = { ...newState, achievements: updatedAchievements };

    setState(finalState);
    saveState(finalState);
  };

  // 1. Task Operations
  const handleAddTask = (taskData: Omit<Task, 'id' | 'createdDate'>) => {
    const today = new Date().toISOString().split('T')[0];
    const newTask: Task = {
      ...taskData,
      id: `task-${Date.now()}`,
      createdDate: today,
      completedDate: taskData.status === 'Completed' ? today : undefined,
    };

    let updatedStreak = state.streak;
    let updatedHistory = state.activityHistory;

    if (newTask.status === 'Completed') {
      updatedStreak = updateStreakOnActivity(state.streak, today);
      updatedHistory = [
        {
          id: `act-${Date.now()}`,
          date: today,
          action: `Completed task: ${newTask.name}`,
          category: newTask.category,
          type: 'task',
        },
        ...state.activityHistory,
      ];
    }

    updateAndSaveState({
      ...state,
      tasks: [newTask, ...state.tasks],
      streak: updatedStreak,
      activityHistory: updatedHistory,
    });
  };

  const handleEditTask = (updatedTask: Task) => {
    const updatedTasks = state.tasks.map((t) => (t.id === updatedTask.id ? updatedTask : t));
    updateAndSaveState({ ...state, tasks: updatedTasks });
  };

  const handleDeleteTask = (taskId: string) => {
    const updatedTasks = state.tasks.filter((t) => t.id !== taskId);
    updateAndSaveState({ ...state, tasks: updatedTasks });
  };

  const handleTaskStatusChange = (taskId: string, newStatus: Task['status']) => {
    const today = new Date().toISOString().split('T')[0];
    let streak = state.streak;
    let history = state.activityHistory;
    let taskName = '';

    const updatedTasks = state.tasks.map((t) => {
      if (t.id === taskId) {
        taskName = t.name;
        const isNowCompleted = newStatus === 'Completed';
        return {
          ...t,
          status: newStatus,
          completedDate: isNowCompleted ? today : undefined,
        };
      }
      return t;
    });

    if (newStatus === 'Completed') {
      streak = updateStreakOnActivity(state.streak, today);
      history = [
        {
          id: `act-${Date.now()}`,
          date: today,
          action: `Completed task: ${taskName}`,
          category: 'Tasks',
          type: 'task',
        },
        ...state.activityHistory,
      ];
    }

    updateAndSaveState({
      ...state,
      tasks: updatedTasks,
      streak,
      activityHistory: history,
    });
  };

  // 2. Roadmap Operations
  const handleToggleRoadmapItem = (itemId: string) => {
    const today = new Date().toISOString().split('T')[0];
    let streak = state.streak;
    let history = state.activityHistory;

    const updatedRoadmap = state.roadmap.map((item) => {
      if (item.id === itemId) {
        const nextCompleted = !item.completed;
        if (nextCompleted) {
          streak = updateStreakOnActivity(state.streak, today);
          history = [
            {
              id: `act-${Date.now()}`,
              date: today,
              action: `Completed topic: ${item.title}`,
              category: item.category,
              type: 'roadmap',
            },
            ...state.activityHistory,
          ];
        }
        return { ...item, completed: nextCompleted };
      }
      return item;
    });

    updateAndSaveState({
      ...state,
      roadmap: updatedRoadmap,
      streak,
      activityHistory: history,
    });
  };

  const handleAddRoadmapItem = (newItemData: Omit<RoadmapItem, 'id'>) => {
    const newItem: RoadmapItem = {
      ...newItemData,
      id: `rm-${Date.now()}`,
    };
    updateAndSaveState({
      ...state,
      roadmap: [newItem, ...state.roadmap],
    });
  };

  const handleDeleteRoadmapItem = (itemId: string) => {
    const updatedRoadmap = state.roadmap.filter((item) => item.id !== itemId);
    updateAndSaveState({ ...state, roadmap: updatedRoadmap });
  };

  const handleEditRoadmapItem = (updatedItem: RoadmapItem) => {
    const updatedRoadmap = state.roadmap.map((r) => (r.id === updatedItem.id ? updatedItem : r));
    updateAndSaveState({ ...state, roadmap: updatedRoadmap });
  };

  // 3. Skill Progress
  const handleUpdateSkillProgress = (category: string, newProgress: number) => {
    const updatedSkills = state.skills.map((s) => {
      if (s.category === category) {
        return { ...s, progress: newProgress };
      }
      return s;
    });

    updateAndSaveState({ ...state, skills: updatedSkills });
  };

  // 4. Profile & Goals
  const handleSaveProfile = (updatedProfile: UserProfile) => {
    updateAndSaveState({ ...state, profile: updatedProfile });
  };

  const handleSaveCareerGoal = (updatedGoal: CareerGoal) => {
    const today = new Date().toISOString().split('T')[0];
    const history = [
      {
        id: `act-${Date.now()}`,
        date: today,
        action: `Updated Target Career Goal to: ${updatedGoal.targetPath}`,
        category: 'Career Goals',
        type: 'goal' as const,
      },
      ...state.activityHistory,
    ];

    updateAndSaveState({
      ...state,
      careerGoal: updatedGoal,
      activityHistory: history,
    });
  };

  // 5. System Reset / Import
  const handleResetDemoData = () => {
    const resetState = resetToDefaultData();
    setState(resetState);
    setActiveTab('dashboard');
  };

  const handleClearData = () => {
    clearAllData();
    const cleanState = resetToDefaultData();
    setState(cleanState);
    setActiveTab('dashboard');
  };

  const handleImportJSON = (importedState: AppState) => {
    updateAndSaveState(importedState);
    setActiveTab('dashboard');
  };

  // Page Routing Switcher
  const renderContent = () => {
    switch (activeTab) {
      case 'landing':
        return <Landing onStartJourney={() => setActiveTab('dashboard')} />;

      case 'dashboard':
        return (
          <Dashboard
            state={state}
            onNavigate={setActiveTab}
            onOpenAddTaskModal={() => {
              setActiveTab('tasks');
              setIsAddTaskModalOpen(true);
            }}
          />
        );

      case 'goals':
        return (
          <CareerGoals
            careerGoal={state.careerGoal}
            onSave={handleSaveCareerGoal}
          />
        );

      case 'roadmap':
        return (
          <Roadmap
            roadmap={state.roadmap}
            onToggleItem={handleToggleRoadmapItem}
            onAddItem={handleAddRoadmapItem}
            onDeleteItem={handleDeleteRoadmapItem}
            onEditItem={handleEditRoadmapItem}
          />
        );

      case 'tasks':
        return (
          <Tasks
            tasks={state.tasks}
            onAddTask={handleAddTask}
            onEditTask={handleEditTask}
            onDeleteTask={handleDeleteTask}
            onStatusChange={handleTaskStatusChange}
            isAddModalOpen={isAddTaskModalOpen}
            onCloseAddModal={() => setIsAddTaskModalOpen(false)}
          />
        );

      case 'skills':
        return (
          <Skills
            skills={state.skills}
            onUpdateSkillProgress={handleUpdateSkillProgress}
          />
        );

      case 'analytics':
        return <Analytics state={state} />;

      case 'readiness':
        return <Readiness state={state} />;

      case 'achievements':
        return <Achievements state={state} />;

      case 'history':
        return <History state={state} />;

      case 'milestones':
        return <Milestones state={state} />;

      case 'profile':
        return (
          <Profile
            profile={state.profile}
            onSaveProfile={handleSaveProfile}
          />
        );

      case 'settings':
        return (
          <Settings
            state={state}
            onResetDemoData={handleResetDemoData}
            onClearData={handleClearData}
            onImportJSON={handleImportJSON}
          />
        );

      default:
        return (
          <Dashboard
            state={state}
            onNavigate={setActiveTab}
            onOpenAddTaskModal={() => {
              setActiveTab('tasks');
              setIsAddTaskModalOpen(true);
            }}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 flex flex-col font-sans antialiased selection:bg-blue-600 selection:text-white">
      
      {/* Top Navbar */}
      <Navbar
        profile={state.profile}
        streak={state.streak}
        activeTab={activeTab}
        onNavigate={setActiveTab}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        onResetData={handleResetDemoData}
      />

      {/* Main Body Layout */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        
        {/* Navigation Sidebar */}
        <Sidebar
          activeTab={activeTab}
          onNavigate={setActiveTab}
          isOpen={sidebarOpen}
          onCloseMobile={() => setSidebarOpen(false)}
        />

        {/* Page Content Container */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden min-w-0">
          {renderContent()}
        </main>

      </div>

      {/* Footer */}
      <Footer onNavigate={setActiveTab} />

    </div>
  );
}
