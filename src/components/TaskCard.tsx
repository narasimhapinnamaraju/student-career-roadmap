/**
 * TaskCard.tsx
 * 
 * WHAT THIS FILE DOES:
 * Renders an individual task card with status toggles (Pending, In Progress, Completed), 
 * category badges, priority levels (High, Medium, Low), due dates, and action controls.
 */

import React from 'react';
import { CheckCircle2, Clock, AlertCircle, Calendar, Trash2, Edit3 } from 'lucide-react';
import { Task } from '../types';

interface TaskCardProps {
  task: Task;
  onStatusChange: (taskId: string, newStatus: Task['status']) => void;
  onDelete: (taskId: string) => void;
  onEdit: (task: Task) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onStatusChange,
  onDelete,
  onEdit,
}) => {
  const isCompleted = task.status === 'Completed';

  const priorityColors = {
    High: 'bg-rose-50 text-rose-700 border-rose-200',
    Medium: 'bg-amber-50 text-amber-700 border-amber-200',
    Low: 'bg-green-50 text-green-700 border-green-200',
  };

  const statusIcons = {
    Pending: <Clock className="w-3.5 h-3.5 text-slate-500" />,
    'In Progress': <AlertCircle className="w-3.5 h-3.5 text-amber-600" />,
    Completed: <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />,
  };

  return (
    <div className={`p-4 rounded-xl border transition-all ${
      isCompleted 
        ? 'bg-slate-50 border-slate-200 opacity-75' 
        : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs'
    }`}>
      <div className="flex items-start justify-between gap-3">
        
        {/* Left Side: Checkbox & Name */}
        <div className="flex items-start space-x-3 flex-1">
          <button
            onClick={() => onStatusChange(task.id, isCompleted ? 'Pending' : 'Completed')}
            className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center transition-colors shrink-0 ${
              isCompleted
                ? 'bg-green-600 border-green-600 text-white'
                : 'border-slate-300 hover:border-blue-500 bg-white text-transparent'
            }`}
            title={isCompleted ? 'Mark as Pending' : 'Mark as Completed'}
          >
            {isCompleted && <CheckCircle2 className="w-4 h-4" />}
          </button>

          <div className="space-y-1">
            <h4 className={`text-sm font-semibold transition-all ${
              isCompleted ? 'line-through text-slate-400' : 'text-slate-900'
            }`}>
              {task.name}
            </h4>
            {task.description && (
              <p className="text-xs text-slate-500 line-clamp-2">{task.description}</p>
            )}
          </div>
        </div>

        {/* Priority Badge */}
        <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${priorityColors[task.priority]}`}>
          {task.priority} Priority
        </span>
      </div>

      {/* Meta Bar: Category, Due Date, Status Select, Edit/Delete */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
        
        <div className="flex items-center space-x-2 text-slate-500">
          <span className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md font-medium text-[11px] border border-slate-200">
            {task.category}
          </span>
          {task.dueDate && (
            <span className="flex items-center space-x-1 text-[11px] text-slate-500">
              <Calendar className="w-3 h-3 text-slate-400" />
              <span>Due: {task.dueDate}</span>
            </span>
          )}
        </div>

        <div className="flex items-center space-x-2">
          {/* Status Dropdown Select */}
          <div className="flex items-center space-x-1 bg-slate-50 px-2 py-1 rounded-lg border border-slate-200">
            {statusIcons[task.status]}
            <select
              value={task.status}
              onChange={(e) => onStatusChange(task.id, e.target.value as Task['status'])}
              className="bg-transparent text-slate-800 text-xs font-semibold focus:outline-none cursor-pointer"
            >
              <option value="Pending" className="bg-white text-slate-800">Pending</option>
              <option value="In Progress" className="bg-white text-amber-700">In Progress</option>
              <option value="Completed" className="bg-white text-green-700">Completed</option>
            </select>
          </div>

          {/* Edit Button */}
          <button
            onClick={() => onEdit(task)}
            className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition-colors"
            title="Edit Task"
          >
            <Edit3 className="w-3.5 h-3.5" />
          </button>

          {/* Delete Button */}
          <button
            onClick={() => onDelete(task.id)}
            className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-slate-100 rounded-lg transition-colors"
            title="Delete Task"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
};
