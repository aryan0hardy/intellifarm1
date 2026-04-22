import { Sun, Cloud, CloudRain, CloudSnow, Wind, Droplets, Thermometer, Eye, Gauge, Sunrise, Sunset, TriangleAlert as AlertTriangle, CloudLightning } from 'lucide-react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area
} from 'recharts'

const hourlyData = [
  { time: '6AM', temp: 24, humidity: 70 },
  { time: '9AM', temp: 27, humidity: 65 },
  { time: '12PM', temp: 31, humidity: 55 },
  { time: '3PM', temp: 33, humidity: 50 },
  { time: '6PM', temp: 30, humidity: 58 },
  { time: '9PM', temp: 27, humidity: 65 },
  { time: '12AM', temp: 24, humidity: 72 },
]

const weekForecast = [
  { day: 'Today', icon: Sun, high: 33, low: 22, desc: 'Sunny', rain: 0, wind: 12 },
  { day: 'Tue', icon: Cloud, high: 30, low: 21, desc: 'Partly Cloudy', rain: 10, wind: 15 },
  { day: 'Wed', icon: CloudRain, high: 27, low: 20, desc: 'Rainy', rain: 75, wind: 20 },
  { day: 'Thu', icon: CloudRain, high: 25, low: 19, desc: 'Heavy Rain', rain: 90, wind: 25 },
  { day: 'Fri', icon: Cloud, high: 26, low: 20, desc: 'Overcast', rain: 30, wind: 18 },
  { day: 'Sat', icon: Sun, high: 29, low: 22, desc: 'Sunny', rain: 0, wind: 10 },
  { day: 'Sun', icon: Sun, high: 31, low: 23, desc: 'Clear', rain: 0, wind: 8 },
]

const farmingAdvisory = [
  { icon: AlertTriangle, color: 'text-earth-600 bg-earth-50', title: 'Avoid Spraying Wed-Thu', desc: 'Heavy rainfall expected. Any pesticide/fertilizer spray will be washed off.' },
  { icon: Droplets, color: 'text-sky-600 bg-sky-50', title: 'Irrigation Not Required', desc: 'Rainfall forecast for mid-week. Skip irrigation on Tue & Wed.' },
  { icon: Sun, color: 'text-primary-600 bg-primary-50', title: 'Good Harvesting Days', desc: 'Mon & Tue are ideal for harvesting before rains arrive.' },
  { icon: CloudLightning, color: 'text-red-600 bg-red-50', title: 'Storm Alert - Thu', desc: 'Strong winds up to 25 km/h. Secure lightweight structures on farm.' },
]

export default function Weather() {
  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Weather Forecasts</h1>
        <p className="text-slate-500 text-sm mt-0.5">Hyperlocal weather data for smart farming decisions</p>
      </div>

      {/* Current Weather Hero */}
      <div className="card bg-gradient-to-br from-sky-500 via-sky-600 to-sky-700 text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-4 right-12 w-32 h-32 bg-white rounded-full" />
          <div className="absolute top-8 right-4 w-20 h-20 bg-white rounded-full" />
        </div>
        <div className="relative z-10">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-sky-200 text-sm font-medium mb-1">Punjab, India • April 22, 2026</div>
              <div className="text-7xl font-bold mb-1">31°C</div>
              <div className="text-sky-100 text-lg">Sunny, Clear Sky</div>
              <div className="text-sky-200 text-sm mt-1">Feels like 33°C</div>
            </div>
            <Sun className="w-24 h-24 text-earth-300 opacity-80" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
            {[
              { icon: Droplets, label: 'Humidity', value: '55%' },
              { icon: Wind, label: 'Wind Speed', value: '12 km/h' },
              { icon: Eye, label: 'Visibility', value: '10 km' },
              { icon: Gauge, label: 'Pressure', value: '1013 hPa' },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="bg-white/15 backdrop-blur rounded-xl p-3">
                <Icon className="w-4 h-4 text-sky-200 mb-2" />
                <div className="text-sky-100 text-xs">{label}</div>
                <div className="text-white text-sm font-bold">{value}</div>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-6 mt-4">
            <div className="flex items-center gap-2 text-sky-200 text-sm">
              <Sunrise className="w-4 h-4" />
              <span>Sunrise: 6:02 AM</span>
            </div>
            <div className="flex items-center gap-2 text-sky-200 text-sm">
              <Sunset className="w-4 h-4" />
              <span>Sunset: 7:24 PM</span>
            </div>
          </div>
        </div>
      </div>

      {/* Hourly Temp + Humidity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="card">
          <h2 className="section-title">Hourly Temperature (°C)</h2>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={hourlyData}>
              <defs>
                <linearGradient id="tempG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f97316" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} unit="°" />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              <Area type="monotone" dataKey="temp" stroke="#f97316" fill="url(#tempG)" strokeWidth={2} name="Temp" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <h2 className="section-title">Hourly Humidity (%)</h2>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={hourlyData}>
              <defs>
                <linearGradient id="humG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0284c7" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#0284c7" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} unit="%" />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              <Area type="monotone" dataKey="humidity" stroke="#0284c7" fill="url(#humG)" strokeWidth={2} name="Humidity" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 7-Day Forecast */}
      <div className="card">
        <h2 className="section-title">7-Day Forecast</h2>
        <div className="grid grid-cols-7 gap-2">
          {weekForecast.map((d) => (
            <div key={d.day} className={`text-center p-3 rounded-xl border ${d.day === 'Today' ? 'bg-sky-50 border-sky-200' : 'bg-slate-50 border-slate-100'}`}>
              <div className="text-xs font-semibold text-slate-600 mb-2">{d.day}</div>
              <d.icon className={`w-6 h-6 mx-auto mb-2 ${d.rain > 50 ? 'text-sky-500' : d.rain > 0 ? 'text-sky-400' : 'text-earth-400'}`} />
              <div className="text-xs font-bold text-slate-700">{d.high}°</div>
              <div className="text-xs text-slate-400">{d.low}°</div>
              {d.rain > 0 && (
                <div className="text-xs text-sky-500 font-medium mt-1">{d.rain}%</div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Farming Advisory */}
      <div className="card">
        <h2 className="section-title">Farming Advisory Based on Weather</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {farmingAdvisory.map((item, i) => (
            <div key={i} className={`flex gap-3 p-4 rounded-xl ${item.color.split(' ')[1]}`}>
              <div className={`p-2 rounded-lg bg-white flex-shrink-0`}>
                <item.icon className={`w-4 h-4 ${item.color.split(' ')[0]}`} />
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-700">{item.title}</div>
                <div className="text-xs text-slate-500 mt-0.5 leading-relaxed">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
