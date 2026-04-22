import { useState } from 'react'
import { Plus, CircleCheck as CheckCircle, Circle, Trash2, Calendar, Tag, Filter, Search } from 'lucide-react'

interface Task {
  id: string
  title: string
  description: string
  priority: 'low' | 'medium' | 'high' | 'urgent'
  status: 'pending' | 'in_progress' | 'completed'
  category: string
  due_date: string
}

const initialTasks: Task[] = [
  { id: '1', title: 'Apply DAP fertilizer to wheat field', description: 'Use 50kg/acre. Mix with irrigation water.', priority: 'high', status: 'pending', category: 'Fertilization', due_date: '2026-04-23' },
  { id: '2', title: 'Check irrigation system for leaks', description: 'Inspect all drip lines and emitters in Block A.', priority: 'medium', status: 'in_progress', category: 'Irrigation', due_date: '2026-04-22' },
  { id: '3', title: 'Spray neem oil for pest control', description: '5ml/L concentration. Cover undersides of leaves.', priority: 'high', status: 'pending', category: 'Pest Control', due_date: '2026-04-22' },
  { id: '4', title: 'Soil testing - Block C', description: 'Send samples to lab. Test pH, NPK, organic matter.', priority: 'low', status: 'completed', category: 'Soil Management', due_date: '2026-04-20' },
  { id: '5', title: 'Harvest mature vegetables', description: 'Tomatoes and brinjal ready. Use crates for storage.', priority: 'urgent', status: 'pending', category: 'Harvesting', due_date: '2026-04-23' },
  { id: '6', title: 'Order seeds for next season', description: 'Paddy variety PR-126, 20kg. Contact supplier.', priority: 'medium', status: 'pending', category: 'Procurement', due_date: '2026-04-30' },
  { id: '7', title: 'Clean and service tractor', description: 'Engine oil change, filter cleaning, tyre check.', priority: 'low', status: 'in_progress', category: 'Equipment', due_date: '2026-04-26' },
]

const priorityConfig = {
  low: { color: 'bg-slate-100 text-slate-600', dot: 'bg-slate-400' },
  medium: { color: 'bg-earth-100 text-earth-700', dot: 'bg-earth-500' },
  high: { color: 'bg-red-100 text-red-700', dot: 'bg-red-500' },
  urgent: { color: 'bg-red-200 text-red-800', dot: 'bg-red-600' },
}

const statusConfig = {
  pending: 'bg-slate-100 text-slate-600',
  in_progress: 'bg-sky-100 text-sky-700',
  completed: 'bg-primary-100 text-primary-700',
}

const categories = ['All', 'Fertilization', 'Irrigation', 'Pest Control', 'Soil Management', 'Harvesting', 'Procurement', 'Equipment']

export default function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [newTask, setNewTask] = useState({ title: '', description: '', priority: 'medium', category: 'General', due_date: '' })

  const filtered = tasks.filter((t) => {
    const matchCat = filter === 'All' || t.category === filter
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  const toggle = (id: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, status: t.status === 'completed' ? 'pending' : 'completed' }
          : t
      )
    )
  }

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  const addTask = () => {
    if (!newTask.title.trim()) return
    const task: Task = {
      id: Date.now().toString(),
      title: newTask.title,
      description: newTask.description,
      priority: newTask.priority as Task['priority'],
      status: 'pending',
      category: newTask.category,
      due_date: newTask.due_date,
    }
    setTasks((prev) => [task, ...prev])
    setNewTask({ title: '', description: '', priority: 'medium', category: 'General', due_date: '' })
    setShowForm(false)
  }

  const counts = {
    total: tasks.length,
    pending: tasks.filter((t) => t.status === 'pending').length,
    in_progress: tasks.filter((t) => t.status === 'in_progress').length,
    completed: tasks.filter((t) => t.status === 'completed').length,
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Task Manager</h1>
          <p className="text-slate-500 text-sm mt-0.5">Organize and track all your farm activities</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary">
          <Plus className="w-4 h-4" />
          Add Task
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: 'Total', value: counts.total, color: 'text-slate-700' },
          { label: 'Pending', value: counts.pending, color: 'text-earth-600' },
          { label: 'In Progress', value: counts.in_progress, color: 'text-sky-600' },
          { label: 'Completed', value: counts.completed, color: 'text-primary-600' },
        ].map((s) => (
          <div key={s.label} className="card text-center py-3">
            <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
            <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Add Task Form */}
      {showForm && (
        <div className="card border-primary-200 bg-primary-50/30 animate-slide-up">
          <h3 className="font-semibold text-slate-700 mb-4">New Task</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="sm:col-span-2">
              <input
                className="input"
                placeholder="Task title *"
                value={newTask.title}
                onChange={(e) => setNewTask((p) => ({ ...p, title: e.target.value }))}
              />
            </div>
            <div className="sm:col-span-2">
              <textarea
                className="input resize-none"
                rows={2}
                placeholder="Description (optional)"
                value={newTask.description}
                onChange={(e) => setNewTask((p) => ({ ...p, description: e.target.value }))}
              />
            </div>
            <select
              className="input"
              value={newTask.priority}
              onChange={(e) => setNewTask((p) => ({ ...p, priority: e.target.value }))}
            >
              <option value="low">Low Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="high">High Priority</option>
              <option value="urgent">Urgent</option>
            </select>
            <select
              className="input"
              value={newTask.category}
              onChange={(e) => setNewTask((p) => ({ ...p, category: e.target.value }))}
            >
              {categories.slice(1).map((c) => <option key={c}>{c}</option>)}
              <option>General</option>
            </select>
            <input
              type="date"
              className="input"
              value={newTask.due_date}
              onChange={(e) => setNewTask((p) => ({ ...p, due_date: e.target.value }))}
            />
          </div>
          <div className="flex gap-2 mt-4">
            <button onClick={addTask} className="btn-primary">Add Task</button>
            <button onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
          </div>
        </div>
      )}

      {/* Filters + Search */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            className="input pl-9"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          <Filter className="w-4 h-4 text-slate-400 self-center" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${
                filter === cat ? 'bg-primary-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Task List */}
      <div className="space-y-2">
        {filtered.length === 0 && (
          <div className="card text-center py-10 text-slate-400">No tasks found</div>
        )}
        {filtered.map((task) => (
          <div
            key={task.id}
            className={`card py-3 flex items-start gap-3 hover:shadow-md transition-all ${task.status === 'completed' ? 'opacity-60' : ''}`}
          >
            <button onClick={() => toggle(task.id)} className="mt-0.5 flex-shrink-0">
              {task.status === 'completed' ? (
                <CheckCircle className="w-5 h-5 text-primary-500" />
              ) : (
                <Circle className="w-5 h-5 text-slate-300 hover:text-primary-400 transition-colors" />
              )}
            </button>
            <div className="flex-1 min-w-0">
              <div className={`text-sm font-medium text-slate-800 ${task.status === 'completed' ? 'line-through' : ''}`}>
                {task.title}
              </div>
              {task.description && (
                <div className="text-xs text-slate-500 mt-0.5">{task.description}</div>
              )}
              <div className="flex items-center gap-2 mt-2 flex-wrap">
                <span className={`badge ${priorityConfig[task.priority].color}`}>
                  <span className={`w-1.5 h-1.5 rounded-full mr-1 ${priorityConfig[task.priority].dot}`}></span>
                  {task.priority}
                </span>
                <span className={`badge ${statusConfig[task.status]}`}>{task.status.replace('_', ' ')}</span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Tag className="w-3 h-3" />
                  {task.category}
                </span>
                {task.due_date && (
                  <span className="flex items-center gap-1 text-xs text-slate-400">
                    <Calendar className="w-3 h-3" />
                    {task.due_date}
                  </span>
                )}
              </div>
            </div>
            <button
              onClick={() => deleteTask(task.id)}
              className="p-1.5 text-slate-300 hover:text-red-400 transition-colors flex-shrink-0"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
