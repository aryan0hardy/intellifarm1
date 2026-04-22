import { TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, ChartBar as BarChart2, RefreshCw } from 'lucide-react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  AreaChart, Area, BarChart, Bar
} from 'recharts'

const monthlyData = [
  { month: 'Nov', wheat: 2050, rice: 3100, corn: 1800, cotton: 6100, soybean: 4000 },
  { month: 'Dec', wheat: 2080, rice: 3150, corn: 1820, cotton: 6200, soybean: 4050 },
  { month: 'Jan', wheat: 2100, rice: 3200, corn: 1850, cotton: 6300, soybean: 4100 },
  { month: 'Feb', wheat: 2130, rice: 3180, corn: 1880, cotton: 6400, soybean: 4200 },
  { month: 'Mar', wheat: 2150, rice: 3250, corn: 1920, cotton: 6500, soybean: 4250 },
  { month: 'Apr', wheat: 2200, rice: 3300, corn: 1950, cotton: 6500, soybean: 4200 },
]

const weeklyData = [
  { day: 'Mon', price: 2150, volume: 1200 },
  { day: 'Tue', price: 2165, volume: 1350 },
  { day: 'Wed', price: 2180, volume: 1100 },
  { day: 'Thu', price: 2170, volume: 1450 },
  { day: 'Fri', price: 2200, volume: 1600 },
  { day: 'Sat', price: 2190, volume: 1250 },
]

const commodities = [
  { name: 'Wheat', price: 2200, change: 50, pct: 2.3, high: 2250, low: 2050, trend: 'up' },
  { name: 'Rice (Paddy)', price: 3300, change: 100, pct: 3.1, high: 3350, low: 3100, trend: 'up' },
  { name: 'Maize', price: 1950, change: 100, pct: 5.4, high: 2000, low: 1800, trend: 'up' },
  { name: 'Cotton', price: 6500, change: -50, pct: -0.8, high: 6800, low: 6200, trend: 'down' },
  { name: 'Soybean', price: 4200, change: -100, pct: -2.3, high: 4350, low: 4000, trend: 'down' },
  { name: 'Mustard', price: 5200, change: 200, pct: 4.0, high: 5450, low: 5000, trend: 'up' },
  { name: 'Groundnut', price: 5500, change: 50, pct: 0.9, high: 5800, low: 5200, trend: 'up' },
  { name: 'Chilly', price: 12000, change: -500, pct: -4.0, high: 14000, low: 10000, trend: 'down' },
]

const insights = [
  { type: 'Buy', crop: 'Wheat', reason: 'MSP increase announced. Prices likely to rise 8-10% before harvest season. Good time to buy futures or delay selling.' },
  { type: 'Sell', crop: 'Chilly', reason: 'Peak arrivals causing price drop. Sell stored stock before further decline. Prices at 4-month low.' },
  { type: 'Hold', crop: 'Cotton', reason: 'Global textile demand improving. Expect 5-7% rise in next 3 weeks as export orders pick up.' },
]

export default function MarketInsights() {
  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Market Insights</h1>
          <p className="text-slate-500 text-sm mt-0.5">Real-time commodity prices and market analysis</p>
        </div>
        <button className="btn-secondary">
          <RefreshCw className="w-4 h-4" />
          Refresh
        </button>
      </div>

      {/* Commodity Ticker */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {commodities.slice(0, 4).map((c) => (
          <div key={c.name} className="card-hover">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-medium text-slate-500">{c.name}</span>
              {c.trend === 'up' ? (
                <ArrowUpRight className="w-4 h-4 text-primary-500" />
              ) : (
                <ArrowDownRight className="w-4 h-4 text-red-500" />
              )}
            </div>
            <div className="text-xl font-bold text-slate-800">₹{c.price.toLocaleString()}</div>
            <div className="text-xs text-slate-400">per quintal</div>
            <div className={`mt-2 text-xs font-semibold ${c.trend === 'up' ? 'text-primary-600' : 'text-red-500'}`}>
              {c.trend === 'up' ? '+' : ''}{c.change} ({c.pct > 0 ? '+' : ''}{c.pct}%)
            </div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="card">
          <h2 className="section-title">6-Month Price Trend (₹/quintal)</h2>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              <Line type="monotone" dataKey="wheat" stroke="#16a34a" strokeWidth={2} dot={false} name="Wheat" />
              <Line type="monotone" dataKey="rice" stroke="#0284c7" strokeWidth={2} dot={false} name="Rice" />
              <Line type="monotone" dataKey="corn" stroke="#ca8a04" strokeWidth={2} dot={false} name="Corn" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h2 className="section-title">Wheat — Weekly Price & Volume</h2>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={weeklyData}>
              <defs>
                <linearGradient id="wGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#16a34a" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#16a34a" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              <Area type="monotone" dataKey="price" stroke="#16a34a" fill="url(#wGrad)" strokeWidth={2} name="Price (₹)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* All Commodities Table */}
      <div className="card overflow-x-auto">
        <h2 className="section-title flex items-center gap-2">
          <BarChart2 className="w-4 h-4" />
          All Commodities — Today's Prices
        </h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100">
              {['Commodity', 'Price (₹/qtl)', 'Change', '% Change', '52W High', '52W Low', 'Signal'].map((h) => (
                <th key={h} className="text-left text-xs text-slate-500 font-medium pb-3 pr-4">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {commodities.map((c) => (
              <tr key={c.name} className="hover:bg-slate-50 transition-colors">
                <td className="py-3 pr-4 font-medium text-slate-700">{c.name}</td>
                <td className="py-3 pr-4 font-bold text-slate-800">₹{c.price.toLocaleString()}</td>
                <td className={`py-3 pr-4 font-medium ${c.trend === 'up' ? 'text-primary-600' : 'text-red-500'}`}>
                  <span className="flex items-center gap-1">
                    {c.trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {c.change > 0 ? '+' : ''}{c.change}
                  </span>
                </td>
                <td className={`py-3 pr-4 text-xs font-semibold ${c.trend === 'up' ? 'text-primary-600' : 'text-red-500'}`}>
                  {c.pct > 0 ? '+' : ''}{c.pct}%
                </td>
                <td className="py-3 pr-4 text-xs text-slate-500">₹{c.high.toLocaleString()}</td>
                <td className="py-3 pr-4 text-xs text-slate-500">₹{c.low.toLocaleString()}</td>
                <td className="py-3">
                  <span className={`badge ${c.trend === 'up' ? 'bg-primary-100 text-primary-700' : 'bg-red-100 text-red-700'}`}>
                    {c.trend === 'up' ? 'Bullish' : 'Bearish'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* AI Market Insights */}
      <div className="card">
        <h2 className="section-title">AI Market Recommendations</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {insights.map((item, i) => (
            <div key={i} className={`p-4 rounded-xl border ${
              item.type === 'Buy' ? 'bg-primary-50 border-primary-200' :
              item.type === 'Sell' ? 'bg-red-50 border-red-200' :
              'bg-earth-50 border-earth-200'
            }`}>
              <div className="flex items-center gap-2 mb-2">
                <span className={`badge font-semibold ${
                  item.type === 'Buy' ? 'bg-primary-600 text-white' :
                  item.type === 'Sell' ? 'bg-red-600 text-white' :
                  'bg-earth-600 text-white'
                }`}>{item.type}</span>
                <span className="text-sm font-semibold text-slate-700">{item.crop}</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{item.reason}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
