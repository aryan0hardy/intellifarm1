import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Cloud, SquareCheck as CheckSquare, Sprout, TrendingUp, TriangleAlert as AlertTriangle, Thermometer, Droplets, Wind, Eye, ArrowUpRight, ArrowDownRight, Activity, Sun, CloudRain, Leaf } from 'lucide-react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar
} from 'recharts'

const weatherData = [
  { day: 'Mon', temp: 28, humidity: 65, rain: 0 },
  { day: 'Tue', temp: 30, humidity: 70, rain: 5 },
  { day: 'Wed', temp: 27, humidity: 80, rain: 15 },
  { day: 'Thu', temp: 25, humidity: 85, rain: 20 },
  { day: 'Fri', temp: 26, humidity: 75, rain: 8 },
  { day: 'Sat', temp: 29, humidity: 60, rain: 0 },
  { day: 'Sun', temp: 31, humidity: 55, rain: 0 },
]

const priceData = [
  { month: 'Oct', wheat: 2050, rice: 3100, corn: 1800 },
  { month: 'Nov', wheat: 2100, rice: 3150, corn: 1850 },
  { month: 'Dec', wheat: 2080, rice: 3200, corn: 1820 },
  { month: 'Jan', wheat: 2150, rice: 3250, corn: 1900 },
  { month: 'Feb', wheat: 2200, rice: 3180, corn: 1880 },
  { month: 'Mar', wheat: 2150, rice: 3300, corn: 1950 },
]

const quickStats = [
  { label: 'Active Crops', value: '4', icon: Sprout, color: 'text-primary-600', bg: 'bg-primary-50', change: '+1', up: true },
  { label: 'Pending Tasks', value: '7', icon: CheckSquare, color: 'text-earth-600', bg: 'bg-earth-50', change: '-2', up: false },
  { label: 'Monthly Expenses', value: '₹12,450', icon: Activity, color: 'text-sky-600', bg: 'bg-sky-50', change: '+8%', up: true },
  { label: 'Alerts', value: '3', icon: AlertTriangle, color: 'text-red-500', bg: 'bg-red-50', change: 'New', up: false },
]

const alerts = [
  { type: 'warning', title: 'Pest Alert', message: 'Brown plant hopper detected in neighboring farms. Check your rice crop.', time: '2 hours ago' },
  { type: 'info', title: 'Weather Update', message: 'Heavy rain expected in next 48 hours. Postpone fertilizer application.', time: '4 hours ago' },
  { type: 'success', title: 'Market Update', message: 'Wheat prices up 5% - good time to sell stored stock.', time: '1 day ago' },
]

const recentTasks = [
  { title: 'Irrigate wheat field - Block A', priority: 'high', due: 'Today', done: false },
  { title: 'Apply fungicide on rice crop', priority: 'medium', due: 'Tomorrow', done: false },
  { title: 'Soil testing - South field', priority: 'low', due: 'Apr 25', done: true },
  { title: 'Buy DAP fertilizer', priority: 'medium', due: 'Apr 24', done: false },
]

const priorityColor: Record<string, string> = {
  high: 'bg-red-100 text-red-700',
  medium: 'bg-earth-100 text-earth-700',
  low: 'bg-primary-100 text-primary-700',
}

const alertColor: Record<string, string> = {
  warning: 'border-l-earth-400 bg-earth-50',
  info: 'border-l-sky-400 bg-sky-50',
  success: 'border-l-primary-400 bg-primary-50',
  danger: 'border-l-red-400 bg-red-50',
}

export default function Dashboard() {
  const [greeting] = useState(() => {
    const h = new Date().getHours()
    if (h < 12) return 'Good Morning'
    if (h < 17) return 'Good Afternoon'
    return 'Good Evening'
  })

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Greeting */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">{greeting}, Farmer! 👨‍🌾</h1>
          <p className="text-slate-500 text-sm mt-0.5">Here's your farm overview for today — April 22, 2026</p>
        </div>
        <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-primary-50 rounded-xl border border-primary-100">
          <Sun className="w-5 h-5 text-earth-500" />
          <div>
            <div className="text-sm font-semibold text-slate-700">31°C Sunny</div>
            <div className="text-xs text-slate-500">Punjab, India</div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {quickStats.map((stat) => (
          <div key={stat.label} className="card-hover">
            <div className="flex items-start justify-between">
              <div className={`p-2 rounded-lg ${stat.bg}`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <span className={`text-xs font-medium flex items-center gap-0.5 ${stat.up ? 'text-primary-600' : 'text-red-500'}`}>
                {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {stat.change}
              </span>
            </div>
            <div className="mt-3">
              <div className="text-2xl font-bold text-slate-800">{stat.value}</div>
              <div className="text-xs text-slate-500 mt-0.5">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Weather Week */}
        <div className="card lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="section-title mb-0">7-Day Weather Forecast</h2>
            <Link to="/weather" className="text-xs text-primary-600 hover:text-primary-700 font-medium">View full forecast →</Link>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={weatherData}>
              <defs>
                <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#16a34a" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#16a34a" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} unit="°" />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }} />
              <Area type="monotone" dataKey="temp" stroke="#16a34a" fill="url(#tempGrad)" strokeWidth={2} name="Temp (°C)" />
            </AreaChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-7 gap-1 mt-3">
            {weatherData.map((d) => (
              <div key={d.day} className="text-center">
                <div className="text-xs text-slate-400">{d.day}</div>
                {d.rain > 0 ? (
                  <CloudRain className="w-4 h-4 text-sky-500 mx-auto my-1" />
                ) : (
                  <Sun className="w-4 h-4 text-earth-400 mx-auto my-1" />
                )}
                <div className="text-xs font-medium text-slate-600">{d.temp}°</div>
              </div>
            ))}
          </div>
        </div>

        {/* Current Weather */}
        <div className="card bg-gradient-to-br from-sky-500 to-sky-600 text-white">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-white">Current Weather</h2>
            <Cloud className="w-5 h-5 text-sky-200" />
          </div>
          <div className="text-5xl font-bold mb-1">31°C</div>
          <div className="text-sky-200 text-sm mb-6">Sunny, Clear sky</div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: Droplets, label: 'Humidity', value: '55%' },
              { icon: Wind, label: 'Wind', value: '12 km/h' },
              { icon: Eye, label: 'Visibility', value: '10 km' },
              { icon: Thermometer, label: 'Feels Like', value: '33°C' },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="bg-white/10 rounded-lg p-2.5">
                <Icon className="w-4 h-4 text-sky-200 mb-1" />
                <div className="text-xs text-sky-200">{label}</div>
                <div className="text-sm font-semibold">{value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Market Price Chart */}
        <div className="card lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="section-title mb-0">Crop Price Trends (₹/quintal)</h2>
            <Link to="/market-insights" className="text-xs text-primary-600 hover:text-primary-700 font-medium">Market insights →</Link>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={priceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }} />
              <Bar dataKey="wheat" name="Wheat" fill="#16a34a" radius={[4, 4, 0, 0]} />
              <Bar dataKey="rice" name="Rice" fill="#0284c7" radius={[4, 4, 0, 0]} />
              <Bar dataKey="corn" name="Corn" fill="#ca8a04" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Alerts */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="section-title mb-0">Alerts & Notifications</h2>
            <span className="badge bg-red-100 text-red-600">{alerts.length} new</span>
          </div>
          <div className="space-y-3">
            {alerts.map((alert, i) => (
              <div key={i} className={`p-3 rounded-lg border-l-4 ${alertColor[alert.type]}`}>
                <div className="text-xs font-semibold text-slate-700">{alert.title}</div>
                <div className="text-xs text-slate-500 mt-0.5 leading-relaxed">{alert.message}</div>
                <div className="text-xs text-slate-400 mt-1">{alert.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tasks + Quick Links */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Tasks */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="section-title mb-0">Recent Tasks</h2>
            <Link to="/tasks" className="text-xs text-primary-600 hover:text-primary-700 font-medium">View all →</Link>
          </div>
          <div className="space-y-2">
            {recentTasks.map((task, i) => (
              <div key={i} className={`flex items-center gap-3 p-2.5 rounded-lg ${task.done ? 'opacity-50' : 'hover:bg-slate-50'} transition-colors`}>
                <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 ${task.done ? 'bg-primary-500 border-primary-500' : 'border-slate-300'}`}></div>
                <div className="flex-1 min-w-0">
                  <div className={`text-xs font-medium text-slate-700 truncate ${task.done ? 'line-through' : ''}`}>{task.title}</div>
                  <div className="text-xs text-slate-400">Due: {task.due}</div>
                </div>
                <span className={`badge ${priorityColor[task.priority]} flex-shrink-0`}>{task.priority}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="card">
          <h2 className="section-title">Quick Access</h2>
          <div className="grid grid-cols-3 gap-3">
            {[
              { to: '/crop-disease', icon: Leaf, label: 'Disease Scan', color: 'bg-red-50 text-red-600 hover:bg-red-100' },
              { to: '/mandi', icon: TrendingUp, label: 'Mandi Prices', color: 'bg-primary-50 text-primary-600 hover:bg-primary-100' },
              { to: '/shop', icon: CheckSquare, label: 'Farm Shop', color: 'bg-earth-50 text-earth-600 hover:bg-earth-100' },
              { to: '/community', icon: Activity, label: 'Community', color: 'bg-sky-50 text-sky-600 hover:bg-sky-100' },
              { to: '/expenses', icon: AlertTriangle, label: 'Expenses', color: 'bg-slate-100 text-slate-600 hover:bg-slate-200' },
              { to: '/expert-advice', icon: Cloud, label: 'Get Expert Help', color: 'bg-amber-50 text-amber-600 hover:bg-amber-100' },
            ].map(({ to, icon: Icon, label, color }) => (
              <Link
                key={to}
                to={to}
                className={`${color} rounded-xl p-3 flex flex-col items-center gap-2 transition-colors text-center`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-medium">{label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
