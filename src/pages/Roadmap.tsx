/**
 * Roadmap.tsx
 * 
 * WHAT THIS FILE DOES:
 * Renders the 10-category placement roadmap checklist (Aptitude, Programming, DSA, Core CS, Web, Projects, Communication, Resume, Interview, Company Prep).
 * 
 * WHY IT IS NEEDED:
 * Gives students a clear step-by-step syllabus of every topic required for campus placements.
 */

import React, { useState } from 'react';
import { Map, CheckCircle2, Circle, Plus, Trash2, Edit3, Filter, Calendar } from 'lucide-react';
import { RoadmapItem } from '../types';
import { CATEGORIES } from '../data/defaultData';
import { Modal } from '../components/Modal';

interface RoadmapProps {
  roadmap: RoadmapItem[];
  onToggleItem: (itemId: string) => void;
  onAddItem: (newItem: Omit<RoadmapItem, 'id'>) => void;
  onDeleteItem: (itemId: string) => void;
  onEditItem: (updatedItem: RoadmapItem) => void;
}

export const Roadmap: React.FC<RoadmapProps> = ({
  roadmap,
  onToggleItem,
  onAddItem,
  onDeleteItem,
  onEditItem,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<RoadmapItem | null>(null);

  // Form State
  const [formCategory, setFormCategory] = useState<string>(CATEGORIES[0]);
  const [formTitle, setFormTitle] = useState('');
  const [formPriority, setFormPriority] = useState<'Low' | 'Medium' | 'High'>('Medium');
  const [formTargetDate, setFormTargetDate] = useState('');

  const filteredItems = roadmap.filter((item) => {
    if (selectedCategory === 'All') return true;
    return item.category.toLowerCase() === selectedCategory.toLowerCase();
  });

  const handleOpenAddModal = () => {
    setEditingItem(null);
    setFormCategory(CATEGORIES[0]);
    setFormTitle('');
    setFormPriority('Medium');
    setFormTargetDate('');
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (item: RoadmapItem) => {
    setEditingItem(item);
    setFormCategory(item.category);
    setFormTitle(item.title);
    setFormPriority(item.priority);
    setFormTargetDate(item.targetDate || '');
    setIsModalOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) return;

    if (editingItem) {
      onEditItem({
        ...editingItem,
        category: formCategory,
        title: formTitle.trim(),
        priority: formPriority,
        targetDate: formTargetDate,
      });
    } else {
      onAddItem({
        category: formCategory,
        title: formTitle.trim(),
        completed: false,
        priority: formPriority,
        targetDate: formTargetDate,
      });
    }

    setIsModalOpen(false);
  };

  const priorityBadgeColors = {
    High: 'bg-rose-50 text-rose-700 border-rose-200',
    Medium: 'bg-amber-50 text-amber-700 border-amber-200',
    Low: 'bg-green-50 text-green-700 border-green-200',
  };

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center">
            <Map className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Career Preparation Roadmap</h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Complete key preparation topics across 10 placement categories.
            </p>
          </div>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow-xs transition-all flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Roadmap Topic</span>
        </button>
      </div>

      {/* Category Tabs Bar */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 custom-scrollbar">
        <button
          onClick={() => setSelectedCategory('All')}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            selectedCategory === 'All'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
          }`}
        >
          All Categories ({roadmap.length})
        </button>

        {CATEGORIES.map((cat) => {
          const count = roadmap.filter((r) => r.category.toLowerCase() === cat.toLowerCase()).length;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
              }`}
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>

      {/* Roadmap List Grouped by Category */}
      <div className="space-y-4">
        {filteredItems.length === 0 ? (
          <div className="p-8 text-center bg-white border border-slate-200 rounded-2xl text-slate-500 space-y-2 shadow-xs">
            <p className="text-sm font-semibold text-slate-700">No topics found for this category.</p>
            <p className="text-xs text-slate-400">Click "Add Roadmap Topic" to create a new topic item.</p>
          </div>
        ) : (
          filteredItems.map((item) => (
            <div
              key={item.id}
              className={`p-4 rounded-xl border transition-all flex items-center justify-between gap-4 ${
                item.completed
                  ? 'bg-slate-50 border-slate-200 opacity-75'
                  : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs'
              }`}
            >
              <div className="flex items-center space-x-3.5 flex-1 min-w-0">
                <button
                  onClick={() => onToggleItem(item.id)}
                  className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                    item.completed
                      ? 'bg-green-600 text-white'
                      : 'border border-slate-300 text-slate-400 hover:border-blue-500 bg-white'
                  }`}
                  title={item.completed ? 'Mark as Incomplete' : 'Mark as Completed'}
                >
                  {item.completed ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
                </button>

                <div className="min-w-0">
                  <div className="flex items-center space-x-2 flex-wrap">
                    <span className="text-[11px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                      {item.category}
                    </span>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${priorityBadgeColors[item.priority]}`}>
                      {item.priority}
                    </span>
                  </div>

                  <h4 className={`text-sm font-semibold mt-1 truncate ${
                    item.completed ? 'line-through text-slate-400' : 'text-slate-900'
                  }`}>
                    {item.title}
                  </h4>
                </div>
              </div>

              {/* Right Action Controls */}
              <div className="flex items-center space-x-3 text-xs shrink-0">
                {item.targetDate && (
                  <span className="hidden sm:flex items-center space-x-1 text-slate-500 text-[11px]">
                    <Calendar className="w-3 h-3 text-slate-400" />
                    <span>{item.targetDate}</span>
                  </span>
                )}

                <button
                  onClick={() => handleOpenEditModal(item)}
                  className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition-colors"
                  title="Edit Topic"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => onDeleteItem(item.id)}
                  className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-slate-100 rounded-lg transition-colors"
                  title="Delete Topic"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal for Add / Edit */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingItem ? 'Edit Roadmap Topic' : 'Add New Roadmap Topic'}
      >
        <form onSubmit={handleFormSubmit} className="space-y-4 text-slate-800">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Category</label>
            <select
              value={formCategory}
              onChange={(e) => setFormCategory(e.target.value)}
              className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl p-3 text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Topic Title</label>
            <input
              type="text"
              value={formTitle}
              onChange={(e) => setFormTitle(e.target.value)}
              placeholder="e.g. Binary Search Patterns or SQL Joins"
              className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl p-3 text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Priority</label>
              <select
                value={formPriority}
                onChange={(e) => setFormPriority(e.target.value as 'Low' | 'Medium' | 'High')}
                className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl p-3 text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Target Completion Date</label>
              <input
                type="date"
                value={formTargetDate}
                onChange={(e) => setFormTargetDate(e.target.value)}
                className="w-full bg-white border border-slate-200 text-slate-900 rounded-xl p-3 text-sm focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-xs transition-all mt-4"
          >
            {editingItem ? 'Update Topic' : 'Save Roadmap Topic'}
          </button>
        </form>
      </Modal>

    </div>
  );
};
