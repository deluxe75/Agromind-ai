import React, { useState } from 'react';
import { CheckSquare, Plus, Sparkles, Check, Clock, AlertTriangle, X } from 'lucide-react';
import { useFarm } from '../../context/FarmContext';

export const TaskManager: React.FC = () => {
  const { tasks, addTask, toggleTaskStatus } = useFarm();
  const [showAddModal, setShowAddModal] = useState(false);
  const [taskName, setTaskName] = useState('');
  const [category, setCategory] = useState('Fertilizer');
  const [priority, setPriority] = useState<'Low' | 'Medium' | 'High'>('Medium');
  const [notes, setNotes] = useState('');

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskName.trim()) return;
    await addTask({
      taskName,
      category,
      priority,
      notes,
      dueDate: new Date().toISOString().split('T')[0],
      aiSuggested: false,
    });
    setTaskName('');
    setNotes('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-850 to-green-950 rounded-3xl p-6 sm:p-8 border border-emerald-700/60 shadow-xl text-white">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 flex items-center justify-center text-emerald-950 font-bold shadow-lg">
              <CheckSquare className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold font-display">
                Farm Task Schedule & Work Orders
              </h1>
              <p className="text-xs sm:text-sm text-emerald-200/90">
                Prioritized farm activities synced with AI weather & crop calendar recommendations.
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold px-4 py-2.5 rounded-2xl shadow-lg transition-transform active:scale-95 flex items-center space-x-2 text-xs sm:text-sm"
          >
            <Plus className="w-4 h-4 text-emerald-950" />
            <span>Create Task</span>
          </button>
        </div>
      </div>

      {/* Task List */}
      <div className="bg-emerald-950/80 border border-emerald-800 rounded-3xl p-6 shadow-xl space-y-3">
        {tasks.map((task) => {
          const isDone = task.status === 'Completed';
          return (
            <div
              key={task.id}
              className={`p-4 rounded-2xl border transition-all flex items-start justify-between gap-3 ${
                isDone
                  ? 'bg-emerald-950/40 border-emerald-900 opacity-60'
                  : 'bg-emerald-900/40 border-emerald-800'
              }`}
            >
              <div className="flex items-start space-x-3">
                <button
                  onClick={() => toggleTaskStatus(task.id)}
                  className={`mt-0.5 w-5 h-5 rounded-lg border flex items-center justify-center transition-colors ${
                    isDone
                      ? 'bg-emerald-500 border-emerald-400 text-emerald-950'
                      : 'border-emerald-600 hover:border-amber-400'
                  }`}
                >
                  {isDone && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </button>

                <div>
                  <div className={`font-bold text-sm ${isDone ? 'line-through text-emerald-400' : 'text-white'}`}>
                    {task.taskName}
                  </div>
                  <p className="text-xs text-emerald-300 mt-0.5">{task.notes}</p>
                  <div className="flex items-center space-x-3 text-[10px] text-emerald-400 mt-2">
                    <span>Category: {task.category}</span>
                    <span>Due: {task.dueDate}</span>
                    {task.aiSuggested && (
                      <span className="text-amber-400 font-semibold flex items-center space-x-1">
                        <Sparkles className="w-3 h-3" />
                        <span>AI Auto-Generated</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <span
                className={`text-[9px] font-bold uppercase px-2.5 py-0.5 rounded shrink-0 ${
                  task.priority === 'High'
                    ? 'bg-red-950 text-red-300 border border-red-800'
                    : 'bg-emerald-900 text-emerald-300'
                }`}
              >
                {task.priority}
              </span>
            </div>
          );
        })}
      </div>

      {/* Task Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-emerald-950 border border-emerald-700 rounded-3xl p-6 max-w-md w-full text-white space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-emerald-800 pb-3">
              <h3 className="font-bold text-base font-display">Create Farm Activity Task</h3>
              <button onClick={() => setShowAddModal(false)} className="text-emerald-400 p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-emerald-300 mb-1">Task Title:</label>
                <input
                  type="text"
                  required
                  value={taskName}
                  onChange={(e) => setTaskName(e.target.value)}
                  placeholder="e.g. Apply Bordeaux mixture to Cassava block"
                  className="w-full bg-emerald-900/50 border border-emerald-700 rounded-xl p-2.5 text-white placeholder-emerald-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-emerald-300 mb-1">Category:</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-emerald-900/50 border border-emerald-700 rounded-xl p-2.5 text-white focus:outline-none"
                  >
                    {['Fertilizer', 'Spraying', 'Weeding', 'Irrigation', 'Harvest', 'Inspection'].map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-emerald-300 mb-1">Priority:</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as any)}
                    className="w-full bg-emerald-900/50 border border-emerald-700 rounded-xl p-2.5 text-white focus:outline-none"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-emerald-300 mb-1">Notes & Instructions:</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Additional agronomic details..."
                  className="w-full bg-emerald-900/50 border border-emerald-700 rounded-xl p-2.5 text-white placeholder-emerald-500 focus:outline-none resize-none"
                />
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl bg-emerald-900 text-emerald-300 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-500 text-emerald-950 font-bold shadow"
                >
                  Save Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
