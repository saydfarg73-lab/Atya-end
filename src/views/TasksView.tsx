import React, { useState } from 'react';
import { CheckSquare, Plus, CheckCircle2, Circle, Calendar, User, X } from 'lucide-react';
import { TaskItem } from '../types';

interface TasksViewProps {
  tasks: TaskItem[];
  onAddTask: (t: TaskItem) => void;
  onToggleTask: (id: string) => void;
}

export const TasksView: React.FC<TasksViewProps> = ({
  tasks,
  onAddTask,
  onToggleTask,
}) => {
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState(new Date().toISOString().split('T')[0]);
  const [priority, setPriority] = useState<TaskItem['priority']>('عالية');
  const [assignedTo, setAssignedTo] = useState('الأستاذ عطيه الهلباوى المحامي');
  const [caseNumber, setCaseNumber] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newTask: TaskItem = {
      id: `task-${Date.now()}`,
      title,
      dueDate,
      priority,
      completed: false,
      assignedTo,
      caseNumber,
    };
    onAddTask(newTask);
    setIsAdding(false);
    setTitle('');
    setCaseNumber('');
  };

  return (
    <div className="space-y-6">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
        <div>
          <h2 className="text-2xl font-bold text-white font-serif mb-1">المهام والمواعيد الإدارية</h2>
          <p className="text-xs text-slate-400">متابعة المهام القانونية ومواعيد الزملاء بمكتب الأستاذ عطيه الهلباوى المحامي</p>
        </div>
        <button
          onClick={() => setIsAdding(true)}
          className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2.5 rounded-xl shadow-lg transition flex items-center gap-2 text-sm"
        >
          <Plus className="w-4 h-4" />
          <span>إضافة مهمة جديدة</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tasks.map((task) => (
          <div 
            key={task.id}
            onClick={() => onToggleTask(task.id)}
            className={`bg-slate-900 border rounded-2xl p-5 shadow-lg transition cursor-pointer flex items-start justify-between gap-4 ${
              task.completed ? 'border-slate-800 opacity-60' : 'border-slate-800 hover:border-amber-500/50'
            }`}
          >
            <div className="flex items-start gap-3">
              <button className="mt-1 text-amber-400">
                {task.completed ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <Circle className="w-5 h-5 text-slate-500" />}
              </button>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                    task.priority === 'عالية' ? 'bg-red-500/20 text-red-400' : 'bg-amber-500/20 text-amber-400'
                  }`}>
                    {task.priority}
                  </span>
                  <span className="text-xs text-slate-400">الموعد: {task.dueDate}</span>
                </div>
                <h4 className={`text-sm font-semibold text-white ${task.completed ? 'line-through text-slate-400' : ''}`}>
                  {task.title}
                </h4>
                {task.caseNumber && (
                  <span className="text-xs text-amber-400 block mt-1">مرتبط بقضية: {task.caseNumber}</span>
                )}
                <span className="text-[11px] text-slate-400 block mt-1">مسند إلى: {task.assignedTo}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Task Modal */}
      {isAdding && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-amber-500/40 rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative">
            <button onClick={() => setIsAdding(false)} className="absolute left-4 top-4 text-slate-400 hover:text-white">
              <X className="w-6 h-6" />
            </button>

            <h3 className="text-xl font-bold text-amber-400 font-serif mb-4">إضافة مهمة جديدة</h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">عنوان المهمة</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">الموعد النهائي</label>
                  <input
                    type="date"
                    required
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">الأولوية</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as any)}
                    className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                  >
                    <option value="عالية">عالية</option>
                    <option value="متوسطة">متوسطة</option>
                    <option value="منخفضة">منخفضة</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">مسند إلى</label>
                  <input
                    type="text"
                    required
                    value={assignedTo}
                    onChange={(e) => setAssignedTo(e.target.value)}
                    className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">رقم القضية (إن وجد)</label>
                  <input
                    type="text"
                    value={caseNumber}
                    onChange={(e) => setCaseNumber(e.target.value)}
                    className="w-full bg-slate-800 text-slate-200 text-sm rounded-xl p-3 border border-slate-700 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
                <button type="button" onClick={() => setIsAdding(false)} className="px-5 py-2 rounded-xl bg-slate-800 text-slate-300 text-sm font-medium">إلغاء</button>
                <button type="submit" className="px-6 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-sm">حفظ المهمة</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
