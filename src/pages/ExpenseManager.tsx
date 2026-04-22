import { useState } from 'react'
import { Plus, Trash2, Receipt, TrendingUp, TrendingDown, Filter, Calendar, Download } from 'lucide-react'
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  LineChart, Line, Legend
} from 'recharts'

interface Expense {
  id: string
  category: string
  description: string
  amount: number
  date: string
  method: string
}

const initialExpenses: Expense[] = [
  { id: '1', category: 'Fertilizer', description: 'DAP 50kg × 10 bags', amount: 13500, date: '2026-04-20', method: 'Cash' },
  { id: '2', category: 'Labor', description: 'Wheat harvesting labor (8 workers × 3 days)', amount: 9600, date: '2026-04-19', method: 'Cash' },
  { id: '3', category: 'Irrigation', description: 'Electricity bill - pump (March)', amount: 2340, date: '2026-04-15', method: 'Online' },
  { id: '4', category: 'Seeds', description: 'Paddy seeds PR-126 (20kg)', amount: 3200, date: '2026-04-10', method: 'Cash' },
  { id: '5', category: 'Pesticide', description: 'Chlorpyrifos 1L × 4 bottles', amount: 1520, date: '2026-04-08', method: 'Cash' },
  { id: '6', category: 'Equipment', description: 'Sprayer repair and parts', amount: 850, date: '2026-04-05', method: 'Cash' },
  { id: '7', category: 'Transport', description: 'Wheat to Azadpur mandi (truck)', amount: 4200, date: '2026-04-18', method: 'Cash' },
  { id: '8', category: 'Fertilizer', description: 'Urea 50kg × 8 bags', amount: 2136, date: '2026-04-12', method: 'Online' },
  { id: '9', category: 'Miscellaneous', description: 'Fencing wire for cattle protection', amount: 3400, date: '2026-04-02', method: 'Cash' },
  { id: '10', category: 'Labor', description: 'Land preparation tractor hire', amount: 5600, date: '2026-03-28', method: 'Cash' },
  { id: '11', category: 'Seeds', description: 'Maize hybrid P3396 (5kg)', amount: 2400, date: '2026-03-25', method: 'Online' },
  { id: '12', category: 'Irrigation', description: 'Drip pipe replacement (200m)', amount: 6800, date: '2026-03-20', method: 'Online' },
]

const categoryColors: Record<string, string> = {
  Fertilizer: '#16a34a',
  Labor: '#0284c7',
  Irrigation: '#06b6d4',
  Seeds: '#ca8a04',
  Pesticide: '#dc2626',
  Equipment: '#7c3aed',
  Transport: '#ea580c',
  Miscellaneous: '#64748b',
}

const monthlyData = [
  { month: 'Nov', income: 85000, expense: 32000 },
  { month: 'Dec', income: 12000, expense: 18000 },
  { month: 'Jan', income: 95000, expense: 28000 },
  { month: 'Feb', income: 22000, expense: 45000 },
  { month: 'Mar', income: 68000, expense: 38000 },
  { month: 'Apr', income: 45000, expense: 55000 },
]

const categories = ['Fertilizer', 'Labor', 'Irrigation', 'Seeds', 'Pesticide', 'Equipment', 'Transport', 'Miscellaneous']

export default function ExpenseManager() {
  const [expenses, setExpenses] = useState<Expense[]>(initialExpenses)
  const [showForm, setShowForm] = useState(false)
  const [filterCat, setFilterCat] = useState('All')
  const [newExp, setNewExp] = useState({ category: 'Fertilizer', description: '', amount: '', date: '', method: 'Cash' })

  const addExpense = () => {
    if (!newExp.description.trim() || !newExp.amount) return
    const e: Expense = {
      id: Date.now().toString(),
      category: newExp.category,
      description: newExp.description,
      amount: parseFloat(newExp.amount),
      date: newExp.date || new Date().toISOString().split('T')[0],
      method: newExp.method,
    }
    setExpenses((prev) => [e, ...prev])
    setNewExp({ category: 'Fertilizer', description: '', amount: '', date: '', method: 'Cash' })
    setShowForm(false)
  }

  const deleteExpense = (id: string) => setExpenses((prev) => prev.filter((e) => e.id !== id))

  const filtered = filterCat === 'All' ? expenses : expenses.filter((e) => e.category === filterCat)
  const totalExpense = expenses.reduce((a, e) => a + e.amount, 0)
  const thisMonth = expenses.filter((e) => e.date.startsWith('2026-04')).reduce((a, e) => a + e.amount, 0)
  const lastMonth = expenses.filter((e) => e.date.startsWith('2026-03')).reduce((a, e) => a + e.amount, 0)
  const change = lastMonth > 0 ? ((thisMonth - lastMonth) / lastMonth * 100).toFixed(1) : '0'

  const pieData = categories.map((cat) => ({
    name: cat,
    value: expenses.filter((e) => e.category === cat).reduce((a, e) => a + e.amount, 0),
  })).filter((d) => d.value > 0)

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Expense Manager</h1>
          <p className="text-slate-500 text-sm mt-0.5">Track and analyze all your farm expenditures</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary">
            <Download className="w-4 h-4" />
            Export
          </button>
          <button onClick={() => setShowForm(true)} className="btn-primary">
            <Plus className="w-4 h-4" />
            Add Expense
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total Expenses', value: `₹${totalExpense.toLocaleString()}`, icon: Receipt, color: 'text-slate-700', bg: 'bg-slate-50' },
          { label: 'This Month', value: `₹${thisMonth.toLocaleString()}`, icon: Calendar, color: 'text-sky-700', bg: 'bg-sky-50' },
          { label: 'vs Last Month', value: `${Number(change) > 0 ? '+' : ''}${change}%`, icon: Number(change) > 0 ? TrendingUp : TrendingDown, color: Number(change) > 0 ? 'text-red-600' : 'text-primary-600', bg: Number(change) > 0 ? 'bg-red-50' : 'bg-primary-50' },
          { label: 'Avg per Day', value: `₹${Math.round(thisMonth / 22).toLocaleString()}`, icon: Filter, color: 'text-earth-700', bg: 'bg-earth-50' },
        ].map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className={`card ${bg} py-3`}>
            <Icon className={`w-4 h-4 ${color} mb-2`} />
            <div className={`text-xl font-bold ${color}`}>{value}</div>
            <div className="text-xs text-slate-500 mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="card">
          <h2 className="section-title">Expense Breakdown by Category</h2>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value">
                {pieData.map((entry) => (
                  <Cell key={entry.name} fill={categoryColors[entry.name] || '#94a3b8'} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: number) => [`₹${value.toLocaleString()}`, '']}
                contentStyle={{ fontSize: 12, borderRadius: 8 }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-1.5 mt-2">
            {pieData.slice(0, 6).map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: categoryColors[item.name] || '#94a3b8' }} />
                <span className="text-xs text-slate-600 truncate">{item.name}</span>
                <span className="text-xs font-medium text-slate-700 ml-auto">₹{item.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2 className="section-title">Income vs Expense (6 Months)</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} formatter={(v: number) => [`₹${v.toLocaleString()}`, '']} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="income" name="Income" fill="#16a34a" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expense" name="Expense" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Trend */}
      <div className="card">
        <h2 className="section-title">Monthly Expense Trend</h2>
        <ResponsiveContainer width="100%" height={160}>
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} formatter={(v: number) => [`₹${v.toLocaleString()}`, '']} />
            <Line type="monotone" dataKey="expense" stroke="#ef4444" strokeWidth={2} dot={{ r: 4, fill: '#ef4444' }} name="Expenses" />
            <Line type="monotone" dataKey="income" stroke="#16a34a" strokeWidth={2} dot={{ r: 4, fill: '#16a34a' }} name="Income" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Add Form */}
      {showForm && (
        <div className="card border-primary-200 animate-slide-up">
          <h3 className="font-semibold text-slate-700 mb-4">Record New Expense</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <select className="input" value={newExp.category} onChange={(e) => setNewExp((p) => ({ ...p, category: e.target.value }))}>
              {categories.map((c) => <option key={c}>{c}</option>)}
            </select>
            <input className="input" placeholder="Amount (₹) *" type="number" value={newExp.amount} onChange={(e) => setNewExp((p) => ({ ...p, amount: e.target.value }))} />
            <div className="sm:col-span-2">
              <input className="input" placeholder="Description *" value={newExp.description} onChange={(e) => setNewExp((p) => ({ ...p, description: e.target.value }))} />
            </div>
            <input type="date" className="input" value={newExp.date} onChange={(e) => setNewExp((p) => ({ ...p, date: e.target.value }))} />
            <select className="input" value={newExp.method} onChange={(e) => setNewExp((p) => ({ ...p, method: e.target.value }))}>
              <option>Cash</option>
              <option>Online</option>
              <option>Cheque</option>
              <option>Bank Transfer</option>
            </select>
          </div>
          <div className="flex gap-2 mt-4">
            <button onClick={addExpense} className="btn-primary">Save Expense</button>
            <button onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
          </div>
        </div>
      )}

      {/* Filter */}
      <div className="flex gap-2 flex-wrap">
        {['All', ...categories].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCat(cat)}
            className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${
              filterCat === cat ? 'bg-primary-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Expense Table */}
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100">
              {['Date', 'Category', 'Description', 'Amount', 'Payment Method', ''].map((h) => (
                <th key={h} className="text-left text-xs text-slate-500 font-semibold pb-3 pr-4">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filtered.map((e) => (
              <tr key={e.id} className="hover:bg-slate-50 transition-colors group">
                <td className="py-3 pr-4 text-xs text-slate-500 whitespace-nowrap">{e.date}</td>
                <td className="py-3 pr-4">
                  <span className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: categoryColors[e.category] || '#94a3b8' }} />
                    <span className="text-xs font-medium text-slate-700">{e.category}</span>
                  </span>
                </td>
                <td className="py-3 pr-4 text-xs text-slate-600 max-w-xs truncate">{e.description}</td>
                <td className="py-3 pr-4 font-bold text-slate-800">₹{e.amount.toLocaleString()}</td>
                <td className="py-3 pr-4">
                  <span className="badge bg-slate-100 text-slate-600 text-xs">{e.method}</span>
                </td>
                <td className="py-3">
                  <button onClick={() => deleteExpense(e.id)} className="p-1.5 text-slate-200 group-hover:text-red-400 transition-colors">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
