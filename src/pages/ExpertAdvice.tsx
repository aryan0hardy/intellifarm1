import { useState } from 'react'
import { UserCheck, Star, Clock, MessageCircle, Phone, Video, Send, Award, Leaf, Bug, Droplets, TrendingUp } from 'lucide-react'

interface Expert {
  id: string
  name: string
  specialization: string
  experience: string
  rating: number
  consultations: number
  available: boolean
  avatar: string
  fee: number
  badges: string[]
}

const experts: Expert[] = [
  { id: '1', name: 'Dr. Rajesh Kumar', specialization: 'Plant Pathology & Disease Management', experience: '18 years', rating: 4.9, consultations: 2340, available: true, avatar: 'RK', fee: 299, badges: ['Top Expert', 'Verified'] },
  { id: '2', name: 'Dr. Priya Sharma', specialization: 'Soil Science & Fertilizer Management', experience: '12 years', rating: 4.8, consultations: 1876, available: true, avatar: 'PS', fee: 249, badges: ['Verified', 'Top Rated'] },
  { id: '3', name: 'Amarjeet Singh', specialization: 'Integrated Pest Management (IPM)', experience: '15 years', rating: 4.7, consultations: 1654, available: false, avatar: 'AS', fee: 199, badges: ['Verified'] },
  { id: '4', name: 'Dr. Meena Reddy', specialization: 'Organic Farming & Certification', experience: '20 years', rating: 4.9, consultations: 3120, available: true, avatar: 'MR', fee: 349, badges: ['Top Expert', 'Organic Specialist'] },
  { id: '5', name: 'Suresh Patel', specialization: 'Precision Agriculture & Technology', experience: '8 years', rating: 4.6, consultations: 892, available: true, avatar: 'SP', fee: 199, badges: ['Tech Expert'] },
  { id: '6', name: 'Dr. Kavitha Nair', specialization: 'Water Management & Irrigation', experience: '14 years', rating: 4.8, consultations: 1432, available: false, avatar: 'KN', fee: 279, badges: ['Verified', 'Water Expert'] },
]

interface ConsultationForm {
  name: string
  phone: string
  crop: string
  issue: string
  expertId: string
  type: 'chat' | 'call' | 'video'
}

const categories = [
  { icon: Leaf, label: 'Crop Disease', color: 'bg-red-50 text-red-600' },
  { icon: Bug, label: 'Pest Control', color: 'bg-orange-50 text-orange-600' },
  { icon: Droplets, label: 'Irrigation', color: 'bg-sky-50 text-sky-600' },
  { icon: TrendingUp, label: 'Market Advice', color: 'bg-earth-50 text-earth-600' },
  { icon: Award, label: 'Organic Cert', color: 'bg-primary-50 text-primary-600' },
  { icon: UserCheck, label: 'Soil Testing', color: 'bg-amber-50 text-amber-600' },
]

export default function ExpertAdvice() {
  const [selectedExpert, setSelectedExpert] = useState<Expert | null>(null)
  const [form, setForm] = useState<ConsultationForm>({ name: '', phone: '', crop: '', issue: '', expertId: '', type: 'chat' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (!form.name.trim() || !form.issue.trim()) return
    setSubmitted(true)
  }

  const selectExpert = (expert: Expert) => {
    setSelectedExpert(expert)
    setForm((p) => ({ ...p, expertId: expert.id }))
    setSubmitted(false)
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Expert Advice</h1>
        <p className="text-slate-500 text-sm mt-0.5">Connect with agricultural experts for personalized farm guidance</p>
      </div>

      {/* Categories */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
        {categories.map(({ icon: Icon, label, color }) => (
          <div key={label} className={`card-hover cursor-pointer flex flex-col items-center gap-2 py-4 ${color.split(' ')[0]} border-0`}>
            <Icon className={`w-6 h-6 ${color.split(' ')[1]}`} />
            <span className="text-xs font-medium text-slate-700 text-center">{label}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Experts List */}
        <div className="lg:col-span-2 space-y-3">
          <h2 className="section-title">Our Agricultural Experts</h2>
          {experts.map((expert) => (
            <div
              key={expert.id}
              className={`card-hover cursor-pointer transition-all ${selectedExpert?.id === expert.id ? 'ring-2 ring-primary-500 bg-primary-50/20' : ''}`}
              onClick={() => selectExpert(expert)}
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${expert.available ? 'bg-primary-100 text-primary-700' : 'bg-slate-100 text-slate-500'}`}>
                  {expert.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-slate-800 text-sm">{expert.name}</h3>
                    <div className={`flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${expert.available ? 'bg-primary-100 text-primary-700' : 'bg-slate-100 text-slate-500'}`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${expert.available ? 'bg-primary-500' : 'bg-slate-400'}`} />
                      {expert.available ? 'Available' : 'Busy'}
                    </div>
                  </div>
                  <div className="text-xs text-slate-500 mb-2">{expert.specialization}</div>
                  <div className="flex items-center gap-4 flex-wrap">
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-earth-400 fill-earth-400" />
                      <span className="text-xs font-semibold text-slate-700">{expert.rating}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      <MessageCircle className="w-3.5 h-3.5" />
                      {expert.consultations.toLocaleString()} consultations
                    </div>
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      <Clock className="w-3.5 h-3.5" />
                      {expert.experience}
                    </div>
                    <div className="ml-auto text-sm font-bold text-primary-600">₹{expert.fee}/session</div>
                  </div>
                  <div className="flex gap-1.5 mt-2">
                    {expert.badges.map((badge) => (
                      <span key={badge} className="badge bg-earth-100 text-earth-700 text-xs">
                        <Award className="w-2.5 h-2.5 mr-0.5" />
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex gap-2 mt-3">
                <button className="flex items-center gap-1.5 text-xs px-3 py-1.5 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors text-slate-600">
                  <MessageCircle className="w-3.5 h-3.5" />
                  Chat
                </button>
                <button className="flex items-center gap-1.5 text-xs px-3 py-1.5 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors text-slate-600">
                  <Phone className="w-3.5 h-3.5" />
                  Call
                </button>
                <button className="flex items-center gap-1.5 text-xs px-3 py-1.5 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors text-slate-600">
                  <Video className="w-3.5 h-3.5" />
                  Video
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Consultation Form */}
        <div className="space-y-4">
          <div className="card">
            <h3 className="font-semibold text-slate-700 mb-4 flex items-center gap-2">
              <Send className="w-4 h-4 text-primary-500" />
              {selectedExpert ? `Book with ${selectedExpert.name}` : 'Get Expert Help'}
            </h3>
            {submitted ? (
              <div className="text-center py-6">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <UserCheck className="w-6 h-6 text-primary-600" />
                </div>
                <div className="font-semibold text-slate-700 mb-1">Request Submitted!</div>
                <div className="text-xs text-slate-500">The expert will respond within 2-4 hours. You'll receive a notification.</div>
                <button onClick={() => setSubmitted(false)} className="btn-outline mt-4 mx-auto">Submit Another</button>
              </div>
            ) : (
              <div className="space-y-3">
                <input className="input" placeholder="Your name *" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} />
                <input className="input" placeholder="Phone number" value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} />
                <input className="input" placeholder="Affected crop *" value={form.crop} onChange={(e) => setForm((p) => ({ ...p, crop: e.target.value }))} />
                <textarea
                  className="input resize-none"
                  rows={4}
                  placeholder="Describe your issue in detail... *"
                  value={form.issue}
                  onChange={(e) => setForm((p) => ({ ...p, issue: e.target.value }))}
                />
                <div className="flex gap-2">
                  {(['chat', 'call', 'video'] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setForm((p) => ({ ...p, type: t }))}
                      className={`flex-1 text-xs py-2 rounded-lg capitalize font-medium border transition-colors ${
                        form.type === t ? 'bg-primary-600 text-white border-primary-600' : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                <button onClick={handleSubmit} className="btn-primary w-full justify-center py-2.5">
                  <Send className="w-4 h-4" />
                  {selectedExpert ? `Book — ₹${selectedExpert.fee}` : 'Submit Request'}
                </button>
              </div>
            )}
          </div>

          <div className="card bg-primary-50 border-primary-100">
            <h4 className="font-semibold text-primary-700 mb-2 text-sm">Why Expert Advice?</h4>
            <div className="space-y-2">
              {[
                'Prevent crop loss with early diagnosis',
                'Personalized advice for your soil and climate',
                'Save on unnecessary pesticide/fertilizer costs',
                'Maximize yield with expert guidance',
              ].map((tip, i) => (
                <div key={i} className="flex gap-2 text-xs text-primary-600">
                  <span className="text-primary-400 font-bold">✓</span>
                  {tip}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
