import { Newspaper, Bell, TriangleAlert as AlertTriangle, Info, CircleCheck as CheckCircle, TrendingUp, Calendar, ExternalLink } from 'lucide-react'

const news = [
  {
    id: 1,
    category: 'Government Policy',
    title: 'PM-KISAN: 19th installment released — ₹2,000 transferred to 9.26 crore farmers',
    summary: 'The central government has released the 19th installment of PM-KISAN scheme. All registered farmers with valid bank accounts and Aadhaar seeding have received ₹2,000 directly.',
    date: 'Apr 22, 2026',
    source: 'Ministry of Agriculture',
    image: 'https://images.pexels.com/photos/2518861/pexels-photo-2518861.jpeg?auto=compress&cs=tinysrgb&w=400',
    tag: 'Important',
    tagColor: 'bg-primary-100 text-primary-700',
  },
  {
    id: 2,
    category: 'Market',
    title: 'Wheat MSP increased to ₹2,275/quintal for 2026-27 season — Cabinet approves',
    summary: 'The Cabinet Committee on Economic Affairs approved the Minimum Support Price for wheat at ₹2,275 per quintal for the upcoming season, an increase of ₹150 from last year.',
    date: 'Apr 21, 2026',
    source: 'CACP',
    image: 'https://images.pexels.com/photos/1105019/pexels-photo-1105019.jpeg?auto=compress&cs=tinysrgb&w=400',
    tag: 'MSP Update',
    tagColor: 'bg-earth-100 text-earth-700',
  },
  {
    id: 3,
    category: 'Technology',
    title: 'ICAR releases new drought-tolerant maize variety giving 30% higher yield',
    summary: 'Indian Council of Agricultural Research has developed HQPM-7 Plus, a new hybrid maize variety that shows 30% higher yield under water stress conditions compared to existing varieties.',
    date: 'Apr 20, 2026',
    source: 'ICAR',
    image: 'https://images.pexels.com/photos/6231932/pexels-photo-6231932.jpeg?auto=compress&cs=tinysrgb&w=400',
    tag: 'Research',
    tagColor: 'bg-sky-100 text-sky-700',
  },
  {
    id: 4,
    category: 'Subsidy',
    title: 'Drip irrigation subsidy: Apply now — 80% subsidy for small farmers in Punjab',
    summary: 'Punjab government has opened applications for drip irrigation subsidy under PMKSY. Small and marginal farmers can get up to 80% subsidy. Last date to apply is May 15, 2026.',
    date: 'Apr 19, 2026',
    source: 'Punjab Agriculture Dept',
    image: 'https://images.pexels.com/photos/3851254/pexels-photo-3851254.jpeg?auto=compress&cs=tinysrgb&w=400',
    tag: 'Subsidy',
    tagColor: 'bg-primary-100 text-primary-700',
  },
  {
    id: 5,
    category: 'Weather',
    title: 'IMD forecasts above normal monsoon this year — good news for Kharif crops',
    summary: 'Indian Meteorological Department has predicted 106% of long period average rainfall for Southwest Monsoon 2026. This is expected to benefit Kharif crop production across India.',
    date: 'Apr 18, 2026',
    source: 'IMD',
    image: 'https://images.pexels.com/photos/2518861/pexels-photo-2518861.jpeg?auto=compress&cs=tinysrgb&w=400',
    tag: 'Weather',
    tagColor: 'bg-sky-100 text-sky-700',
  },
]

const alerts = [
  { type: 'danger', icon: AlertTriangle, title: 'Locust Alert — Rajasthan Border', message: 'Desert locust movement detected near Jaisalmer-Barmer region. Farmers in Punjab border areas should monitor and report any sightings to local agriculture office.', time: '1 hour ago' },
  { type: 'warning', icon: AlertTriangle, title: 'Fungal Disease Risk High', message: 'High humidity (>80%) and moderate temperatures create ideal conditions for fungal diseases in rice and wheat. Apply preventive fungicide spray immediately.', time: '3 hours ago' },
  { type: 'info', icon: Info, title: 'Mandi Closure Notice', message: 'Amritsar grain mandi will remain closed on April 23-24 due to the regional festival. Plan your sale accordingly.', time: '5 hours ago' },
  { type: 'success', icon: CheckCircle, title: 'Kisan Credit Card Camp', message: 'Free KCC application camp organized by SBI Bank at Village Panchayat Hall on April 28. Bring land records and Aadhaar.', time: '1 day ago' },
  { type: 'warning', icon: TrendingUp, title: 'Cotton Price Alert', message: 'Cotton prices at Rajkot mandi dropped 4% today due to increased arrivals. Hold selling if possible — prices expected to recover next week.', time: '2 days ago' },
]

const alertConfig = {
  danger: { bg: 'bg-red-50 border-red-200', icon: 'text-red-500', badge: 'bg-red-100 text-red-700' },
  warning: { bg: 'bg-earth-50 border-earth-200', icon: 'text-earth-600', badge: 'bg-earth-100 text-earth-700' },
  info: { bg: 'bg-sky-50 border-sky-200', icon: 'text-sky-600', badge: 'bg-sky-100 text-sky-700' },
  success: { bg: 'bg-primary-50 border-primary-200', icon: 'text-primary-600', badge: 'bg-primary-100 text-primary-700' },
}

const typeLabels: Record<string, string> = { danger: 'Urgent', warning: 'Warning', info: 'Notice', success: 'Opportunity' }

export default function NewsAlerts() {
  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">News & Alerts</h1>
        <p className="text-slate-500 text-sm mt-0.5">Stay updated with farm policies, market news, and important alerts</p>
      </div>

      {/* Active Alerts Banner */}
      <div className="card bg-red-50 border border-red-200">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
          <Bell className="w-4 h-4 text-red-500" />
          <span className="text-sm font-semibold text-red-700">Live Alerts ({alerts.length})</span>
        </div>
        <div className="space-y-3">
          {alerts.map((alert, i) => (
            <div key={i} className={`flex gap-3 p-3 rounded-xl border ${alertConfig[alert.type as keyof typeof alertConfig].bg}`}>
              <alert.icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${alertConfig[alert.type as keyof typeof alertConfig].icon}`} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                  <span className="text-xs font-semibold text-slate-700">{alert.title}</span>
                  <span className={`badge text-xs ${alertConfig[alert.type as keyof typeof alertConfig].badge}`}>{typeLabels[alert.type]}</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{alert.message}</p>
                <div className="flex items-center gap-1 mt-1 text-xs text-slate-400">
                  <Calendar className="w-3 h-3" />
                  {alert.time}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* News Articles */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Newspaper className="w-5 h-5 text-slate-600" />
          <h2 className="section-title mb-0">Latest Farm News</h2>
        </div>
        <div className="space-y-4">
          {news.map((article) => (
            <div key={article.id} className="card-hover flex gap-4">
              <img
                src={article.image}
                alt={article.title}
                className="w-24 h-24 sm:w-32 sm:h-32 object-cover rounded-xl flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                  <span className={`badge ${article.tagColor}`}>{article.tag}</span>
                  <span className="text-xs text-slate-400">{article.category}</span>
                </div>
                <h3 className="text-sm font-semibold text-slate-800 leading-snug mb-2">{article.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{article.summary}</p>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-1 text-xs text-slate-400">
                    <Calendar className="w-3 h-3" />
                    {article.date} · {article.source}
                  </div>
                  <button className="text-xs text-primary-600 hover:text-primary-700 flex items-center gap-1 font-medium">
                    Read more
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
