import { useState } from 'react'
import { Plus, Sprout, Calendar, MapPin, Droplets, CreditCard as Edit3, Trash2, ChevronRight } from 'lucide-react'

interface Crop {
  id: string
  name: string
  variety: string
  plotArea: number
  areaUnit: string
  plantingDate: string
  expectedHarvest: string
  status: 'growing' | 'harvested' | 'failed' | 'planned'
  notes: string
  daysLeft: number
  progress: number
}

const initialCrops: Crop[] = [
  { id: '1', name: 'Wheat', variety: 'HD-2967', plotArea: 5, areaUnit: 'acres', plantingDate: '2025-11-15', expectedHarvest: '2026-04-30', status: 'growing', notes: 'Good germination, applied first irrigation on Nov 25', daysLeft: 8, progress: 85 },
  { id: '2', name: 'Rice (Paddy)', variety: 'PR-126', plotArea: 3, areaUnit: 'acres', plantingDate: '2025-06-20', expectedHarvest: '2025-10-15', status: 'harvested', notes: 'Yield: 28 quintals/acre. Good quality grain.', daysLeft: 0, progress: 100 },
  { id: '3', name: 'Mustard', variety: 'Pusa Bold', plotArea: 2, areaUnit: 'acres', plantingDate: '2025-10-10', expectedHarvest: '2026-02-28', status: 'harvested', notes: 'Moderate yield due to aphid attack in January.', daysLeft: 0, progress: 100 },
  { id: '4', name: 'Maize', variety: 'P3396', plotArea: 1.5, areaUnit: 'acres', plantingDate: '2026-04-05', expectedHarvest: '2026-07-20', status: 'growing', notes: 'Early stage. Good seedling emergence.', daysLeft: 89, progress: 12 },
  { id: '5', name: 'Sunflower', variety: 'KBSH-44', plotArea: 1, areaUnit: 'acres', plantingDate: '2026-05-01', expectedHarvest: '2026-09-15', status: 'planned', notes: 'Seeds ordered. Land preparation underway.', daysLeft: 147, progress: 0 },
]

const statusConfig = {
  growing: { color: 'bg-primary-100 text-primary-700 border-primary-200', icon: '🌱' },
  harvested: { color: 'bg-slate-100 text-slate-600 border-slate-200', icon: '✅' },
  failed: { color: 'bg-red-100 text-red-700 border-red-200', icon: '❌' },
  planned: { color: 'bg-sky-100 text-sky-700 border-sky-200', icon: '📅' },
}

const cropIcons: Record<string, string> = {
  Wheat: '🌾',
  'Rice (Paddy)': '🌾',
  Mustard: '🌼',
  Maize: '🌽',
  Sunflower: '🌻',
}

export default function CropManagement() {
  const [crops, setCrops] = useState<Crop[]>(initialCrops)
  const [showForm, setShowForm] = useState(false)
  const [filter, setFilter] = useState<string>('all')
  const [newCrop, setNewCrop] = useState({ name: '', variety: '', plotArea: '', areaUnit: 'acres', plantingDate: '', expectedHarvest: '', notes: '' })

  const filtered = crops.filter((c) => filter === 'all' || c.status === filter)

  const addCrop = () => {
    if (!newCrop.name.trim()) return
    const crop: Crop = {
      id: Date.now().toString(),
      name: newCrop.name,
      variety: newCrop.variety,
      plotArea: parseFloat(newCrop.plotArea) || 0,
      areaUnit: newCrop.areaUnit,
      plantingDate: newCrop.plantingDate,
      expectedHarvest: newCrop.expectedHarvest,
      status: 'planned',
      notes: newCrop.notes,
      daysLeft: 0,
      progress: 0,
    }
    setCrops((prev) => [crop, ...prev])
    setNewCrop({ name: '', variety: '', plotArea: '', areaUnit: 'acres', plantingDate: '', expectedHarvest: '', notes: '' })
    setShowForm(false)
  }

  const deleteCrop = (id: string) => setCrops((prev) => prev.filter((c) => c.id !== id))

  const totalArea = crops.reduce((a, c) => a + c.plotArea, 0)
  const activeCrops = crops.filter((c) => c.status === 'growing').length

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Crop Management</h1>
          <p className="text-slate-500 text-sm mt-0.5">Track all your crops from planting to harvest</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary">
          <Plus className="w-4 h-4" />
          Add Crop
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total Crops', value: crops.length, color: 'text-slate-700', bg: 'bg-slate-50' },
          { label: 'Growing', value: activeCrops, color: 'text-primary-700', bg: 'bg-primary-50' },
          { label: 'Total Area', value: `${totalArea} acres`, color: 'text-sky-700', bg: 'bg-sky-50' },
          { label: 'Harvested', value: crops.filter((c) => c.status === 'harvested').length, color: 'text-earth-700', bg: 'bg-earth-50' },
        ].map((s) => (
          <div key={s.label} className={`card ${s.bg} text-center py-3`}>
            <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
            <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Add Form */}
      {showForm && (
        <div className="card border-primary-200 animate-slide-up">
          <h3 className="font-semibold text-slate-700 mb-4 flex items-center gap-2">
            <Sprout className="w-4 h-4 text-primary-500" />
            Add New Crop
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input className="input" placeholder="Crop name *" value={newCrop.name} onChange={(e) => setNewCrop((p) => ({ ...p, name: e.target.value }))} />
            <input className="input" placeholder="Variety" value={newCrop.variety} onChange={(e) => setNewCrop((p) => ({ ...p, variety: e.target.value }))} />
            <div className="flex gap-2">
              <input className="input" placeholder="Plot area" type="number" value={newCrop.plotArea} onChange={(e) => setNewCrop((p) => ({ ...p, plotArea: e.target.value }))} />
              <select className="input w-32" value={newCrop.areaUnit} onChange={(e) => setNewCrop((p) => ({ ...p, areaUnit: e.target.value }))}>
                <option>acres</option>
                <option>hectares</option>
                <option>bigha</option>
              </select>
            </div>
            <div className="flex gap-2">
              <div className="flex-1">
                <label className="text-xs text-slate-500 mb-1 block">Planting Date</label>
                <input type="date" className="input" value={newCrop.plantingDate} onChange={(e) => setNewCrop((p) => ({ ...p, plantingDate: e.target.value }))} />
              </div>
              <div className="flex-1">
                <label className="text-xs text-slate-500 mb-1 block">Expected Harvest</label>
                <input type="date" className="input" value={newCrop.expectedHarvest} onChange={(e) => setNewCrop((p) => ({ ...p, expectedHarvest: e.target.value }))} />
              </div>
            </div>
            <div className="sm:col-span-2">
              <textarea className="input resize-none" rows={2} placeholder="Notes" value={newCrop.notes} onChange={(e) => setNewCrop((p) => ({ ...p, notes: e.target.value }))} />
            </div>
          </div>
          <div className="flex gap-2 mt-4">
            <button onClick={addCrop} className="btn-primary">Save Crop</button>
            <button onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
          </div>
        </div>
      )}

      {/* Filter */}
      <div className="flex gap-2">
        {['all', 'growing', 'planned', 'harvested', 'failed'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`text-xs px-3 py-1.5 rounded-full font-medium capitalize transition-colors ${
              filter === f ? 'bg-primary-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Crop Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((crop) => (
          <div key={crop.id} className="card-hover group">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{cropIcons[crop.name] || '🌱'}</span>
                <div>
                  <div className="font-semibold text-slate-800">{crop.name}</div>
                  {crop.variety && <div className="text-xs text-slate-400">{crop.variety}</div>}
                </div>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-1.5 text-slate-300 hover:text-primary-500 transition-colors"><Edit3 className="w-3.5 h-3.5" /></button>
                <button onClick={() => deleteCrop(crop.id)} className="p-1.5 text-slate-300 hover:text-red-400 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
            </div>

            <span className={`badge border ${statusConfig[crop.status].color} mb-3`}>
              {statusConfig[crop.status].icon} {crop.status.charAt(0).toUpperCase() + crop.status.slice(1)}
            </span>

            <div className="space-y-2 text-xs text-slate-500">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>{crop.plotArea} {crop.areaUnit}</span>
              </div>
              {crop.plantingDate && (
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <span>Planted: {crop.plantingDate}</span>
                </div>
              )}
              {crop.expectedHarvest && (
                <div className="flex items-center gap-2">
                  <Droplets className="w-3.5 h-3.5 text-primary-400" />
                  <span>Harvest: {crop.expectedHarvest}</span>
                </div>
              )}
            </div>

            {crop.status === 'growing' && (
              <div className="mt-3">
                <div className="flex justify-between text-xs text-slate-500 mb-1">
                  <span>Growth Progress</span>
                  <span>{crop.progress}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-1.5">
                  <div
                    className="bg-primary-500 h-1.5 rounded-full transition-all"
                    style={{ width: `${crop.progress}%` }}
                  />
                </div>
                {crop.daysLeft > 0 && (
                  <div className="text-xs text-primary-600 mt-1 font-medium">{crop.daysLeft} days to harvest</div>
                )}
              </div>
            )}

            {crop.notes && (
              <div className="mt-3 pt-3 border-t border-slate-100 text-xs text-slate-500 line-clamp-2">{crop.notes}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
