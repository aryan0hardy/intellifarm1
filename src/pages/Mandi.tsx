import { useState, useEffect } from 'react'
import { Store, Search, TrendingUp, TrendingDown, MapPin, Calendar, RefreshCw, Filter } from 'lucide-react'
import { supabase } from '../lib/supabase'

interface MandiPrice {
  id: string
  crop_name: string
  market_name: string
  state: string
  price_per_quintal: number
  min_price: number
  max_price: number
  price_date: string
}

const states = ['All States', 'Delhi', 'Maharashtra', 'Gujarat', 'Uttar Pradesh', 'Rajasthan', 'Andhra Pradesh', 'Telangana']

const prevPrices: Record<string, number> = {
  Wheat: 2100, Rice: 3100, Maize: 1800, Soybean: 4300, Cotton: 6550,
  Tomato: 1100, Onion: 1900, Potato: 1050, Groundnut: 5450, Sugarcane: 3480,
  Mustard: 5050, Chilly: 12500, Turmeric: 7200, Bajra: 2050, Jowar: 2900
}

export default function Mandi() {
  const [prices, setPrices] = useState<MandiPrice[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [selectedState, setSelectedState] = useState('All States')

  useEffect(() => {
    loadPrices()
  }, [])

  const loadPrices = async () => {
    setLoading(true)
    const { data } = await supabase.from('mandi_prices').select('*').order('crop_name')
    if (data) setPrices(data)
    setLoading(false)
  }

  const filtered = prices.filter((p) => {
    const matchSearch = p.crop_name.toLowerCase().includes(search.toLowerCase()) ||
      p.market_name.toLowerCase().includes(search.toLowerCase())
    const matchState = selectedState === 'All States' || p.state === selectedState
    return matchSearch && matchState
  })

  const getPriceTrend = (crop: string, current: number) => {
    const prev = prevPrices[crop] || current
    return { trend: current >= prev ? 'up' : 'down', diff: current - prev }
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Mandi Prices</h1>
          <p className="text-slate-500 text-sm mt-0.5">Live commodity prices from mandis across India</p>
        </div>
        <button onClick={loadPrices} className="btn-secondary">
          <RefreshCw className="w-4 h-4" />
          Refresh
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Active Markets', value: new Set(prices.map((p) => p.market_name)).size || '—' },
          { label: 'Commodities', value: new Set(prices.map((p) => p.crop_name)).size || '—' },
          { label: 'States Covered', value: new Set(prices.map((p) => p.state)).size || '—' },
          { label: 'Last Updated', value: 'Today' },
        ].map((s) => (
          <div key={s.label} className="card text-center py-3">
            <div className="text-2xl font-bold text-slate-800">{s.value}</div>
            <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            className="input pl-9"
            placeholder="Search crop or market..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            className="input w-48"
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
          >
            {states.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>

      {/* Price Table */}
      <div className="card overflow-x-auto">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <RefreshCw className="w-6 h-6 text-primary-500 animate-spin mr-2" />
            <span className="text-slate-500">Loading prices...</span>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100">
                {['Commodity', 'Market', 'State', 'Price (₹/qtl)', 'Min Price', 'Max Price', 'Trend', 'Date'].map((h) => (
                  <th key={h} className="text-left text-xs text-slate-500 font-semibold pb-3 pr-4 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map((p) => {
                const { trend, diff } = getPriceTrend(p.crop_name, p.price_per_quintal)
                return (
                  <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 pr-4">
                      <span className="font-semibold text-slate-800">{p.crop_name}</span>
                    </td>
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-1 text-slate-600">
                        <Store className="w-3.5 h-3.5 text-slate-400" />
                        <span className="text-xs">{p.market_name}</span>
                      </div>
                    </td>
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-1 text-xs text-slate-500">
                        <MapPin className="w-3 h-3" />
                        {p.state}
                      </div>
                    </td>
                    <td className="py-3 pr-4">
                      <span className="text-base font-bold text-slate-800">₹{p.price_per_quintal.toLocaleString()}</span>
                    </td>
                    <td className="py-3 pr-4 text-xs text-slate-500">₹{p.min_price.toLocaleString()}</td>
                    <td className="py-3 pr-4 text-xs text-slate-500">₹{p.max_price.toLocaleString()}</td>
                    <td className="py-3 pr-4">
                      <div className={`flex items-center gap-1 text-xs font-semibold ${trend === 'up' ? 'text-primary-600' : 'text-red-500'}`}>
                        {trend === 'up' ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                        {diff > 0 ? '+' : ''}{diff}
                      </div>
                    </td>
                    <td className="py-3 text-xs text-slate-400">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {p.price_date}
                      </div>
                    </td>
                  </tr>
                )
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-10 text-center text-slate-400 text-sm">
                    No prices found for your search
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* Buy/Sell Tips */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="card bg-primary-50 border-primary-100">
          <h3 className="font-semibold text-primary-700 mb-3 flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            Best Crops to Sell Today
          </h3>
          <div className="space-y-2">
            {[{ crop: 'Wheat', market: 'Azadpur', price: '₹2,200/qtl', reason: 'High demand, good price' },
              { crop: 'Mustard', market: 'Jaipur', price: '₹5,200/qtl', reason: 'Above MSP, favorable' },
              { crop: 'Maize', market: 'Azadpur', price: '₹1,950/qtl', reason: 'Rising trend this week' }].map((item) => (
              <div key={item.crop} className="flex items-center justify-between py-2 border-b border-primary-100 last:border-0">
                <div>
                  <div className="text-sm font-medium text-slate-700">{item.crop}</div>
                  <div className="text-xs text-slate-500">{item.market} — {item.reason}</div>
                </div>
                <div className="text-sm font-bold text-primary-600">{item.price}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="card bg-sky-50 border-sky-100">
          <h3 className="font-semibold text-sky-700 mb-3 flex items-center gap-2">
            <Store className="w-4 h-4" />
            How to Use Mandi Prices
          </h3>
          <div className="space-y-2 text-xs text-slate-600">
            {[
              'Compare prices across multiple mandis before selling',
              'Check historical trends to identify best selling windows',
              'Sell when price is above MSP for maximum profit',
              'Consider transportation cost when choosing distant markets',
              'Bulk selling gets better negotiation power',
            ].map((tip, i) => (
              <div key={i} className="flex gap-2">
                <span className="text-sky-500 font-bold">{i + 1}.</span>
                {tip}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
