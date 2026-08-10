/**
 * Tasks.tsx
 * 
 * WHAT THIS FILE DOES:
 * Full task management page allowing students to:
 * - Search tasks by name
 * - Filter by category, status (Pending, In Progress, Completed), and priority (High, Medium, Low)
 * - Sort tasks by due date
 * - Add new task, edit task, delete task, mark completed
 * 
 * WHY IT IS NEEDED:
 * Helps students break down large placement goals into actionable daily tasks.
 */

import React, { useState } from 'react';
import { CheckSquare, Plus, Search, Filter, ArrowUpDown } from 'lucide-react';
import { Task } from '../types';
import { CATEGORIES } from '../data/defaultData';
import { TaskCard } from '../components/TaskCard';
import { Modal } from '../components/Modal';

interface TasksProps {
  tasks: Task[];
  onAddTask: (task: Omit<Task, 'id' | 'createdDate'>) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
  onStatusChange: (taskId: string, status: Task['status']) => void;
  isAddModalOpen?: boolean;
  onCloseAddModal?: () => void;
}

export const Tasks: React.FC<TasksProps> = ({
  tasks,
  onAddTask,
  onEditTask,
  onDeleteTask,
  onStatusChange,
  isAddModalOpen = false,
  onCloseAddModal,
}) => {
  // Local Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [filterPriority, setFilterPriority] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'dueDate' | 'createdDate' | 'priority'>('dueDate');

  // Modal State
  const [localModalOpen, setLocalModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<string>(CATEGORIES[0]);
  const [priority, setPriority] = useState<'Low' | 'Medium' | 'High'>('Medium');
  const [status, setStatus] = useState<'Pending' | 'In Progress' | 'Completed'>('Pending');
  const [dueDate, setDueDate] = useState('');

  const showModal = isAddModalOpen || localModalOpen;

  const handleCloseModal = () => {
    setLocalModalOpen(false);
    setEditingTask(null);
    if (onCloseAddModal) onCloseAddModal();
  };

  const handleOpenCreateModal = () => {
    setEditingTask(null);
    setName('');
    setDescription('');
    setCategory(CATEGORIES[0]);
    setPriority('Medium');
    setStatus('Pending');
    setDueDate(new Date().toISOString().split('T')[0]);
    setLocalModalOpen(true);
  };

  const handleOpenEditModal = (t: Task) => {
    setEditingTask(t);
    setName(t.name);
    setDescription(t.description);
    setCategory(t.category);
    setPriority(t.priority);
    setStatus(t.status);
    setDueDate(t.dueDate);
    setLocalModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    if (editingTask) {
      onEditTask({
        ...editingTask,
        name: name.trim(),
        description: description.trim(),
        category,
        priority,
        status,
        dueDate,
      });
    } else {
      onAddTask({
        name: name.trim(),
        description: description.trim(),
        category,
        priority,
        status,
        dueDate,
      });
    }

    handleCloseModal();
  };

  // Filter & Search Logic
  const filteredTasks = tasks
    .filter((task) => {
      const matchesSearch = task.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = filterCategory === 'All' || task.category === filterCategory;
      const matchesStatus = filterStatus === 'All' || task.status === filterStatus;
      const matchesPriority = filterPriority === 'All' || task.priority === filterPriority;

      return matchesSearch && matchesCategory && matchesStatus && matchesPriority;
    })
    .sort((a, b) => {
      if (sortBy === 'dueDate') {
        return (a.dueDate || '').localeCompare(b.dueDate || '');
      }
      if (sortBy === 'createdDate') {
        return (b.createdDate || '').localeCompare(a.createdDate || '');
      }
      const priorityWeight = { High: 3, Medium: 2, Low: 1 };
      return priorityWeight[b.priority] - priorityWeight[a.priority];
    });

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center">
            <CheckSquare className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Placement Task Management</h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Create, search, filter, and track your daily placement preparation tasks.
            </p>
          </div>
        </div>

        <button
          onClick={handleOpenCreateModal}
          className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow-xs transition-all flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Task</span>
        </button>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-4 shadow-xs">
        
        {/* Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tasks by name or description..."
            className="w-full bg-white border border-slate-200 text-slate-900 pl-10 pr-4 py-2.5 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
          />
        </div>

        {/* Filter Dropdowns */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          
          {/* Category Filter */}
          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Category</label>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="w-full bg-white border border-slate-200 text-slate-800 rounded-lg p-2 focus:outline-none focus:border-blue-600"
            >
              <option value="All">All Categories</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Status</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full bg-white border border-slate-200 text-slate-800 rounded-lg p-2 focus:outline-none focus:border-blue-600"
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          {/* Priority Filter */}
          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Priority</label>
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="w-full bg-white border border-slate-200 text-slate-800 rounded-lg p-2 focus:outline-none focus:border-blue-600"
            >
              <option value="All">All Priorities</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          {/* Sort By */}
          <div className="space-y-1">
            <label className="font-semibold text-slate-700">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full bg-white border border-slate-200 text-slate-800 rounded-lg p-2 focus:outline-none focus:border-blue-600"
            >
              <option value="dueDate">Due Date</option>
              <option value="createdDate">Created Date</option>
              <option value="priority">Priority Level</option>
            </select>
          </div>

        </div>
      </div>

      {/* Task Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredTasks.length === 0 ? (
          <div className="col-span-full p-12 text-center bg-white border border-slate-200 rounded-2xl text-slate-500 space-y-2 shadow-xs">
            <p className="text-base font-semibold text-slate-800">No tasks match your filters.</p>
            <p className="text-xs text-slate-400">Try adjusting your search criteria or create a new task.</p>
          </div>
        ) : (
          filteredTasks.map((t) => (
            <TaskCard
              key={t.id}
              task={t}
              onStatusChange={onStatusChange}
              onDelete={onDeleteTask}
              onEdit={handleOpenEditModal}
            />
          ))
        )}
      </div>

      {/* Modal for Add / Edit */}
      <Modal
        isOpen={showModal}
        onClose={handleCloseModal}
        title={editingTask ? 'Edit Task' : 'Create New Task'}
      >
        <form onSubmit={handleSubmit} className="space-y-4 text-slate-800">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Task Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Solve 5 LeetCode Binary Search Problems"
              className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl p-3 text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Description</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide topic details or goal description..."
              className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl p-3 text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl p-3 text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as any)}
                className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl p-3 text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl p-3 text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Due Date</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl p-3 text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-xs transition-all mt-4"
          >
            {editingTask ? 'Update Task' : 'Create Task'}
          </button>
        </form>
      </Modal>

    </div>
  );
};
