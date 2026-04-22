import { useState, useRef } from 'react'
import { Upload, Scan, TriangleAlert as AlertTriangle, CircleCheck as CheckCircle, Info, Leaf, RefreshCw, Camera } from 'lucide-react'

interface DetectionResult {
  crop: string
  disease: string
  confidence: number
  severity: 'low' | 'moderate' | 'high' | 'critical'
  symptoms: string[]
  treatment: string[]
  prevention: string[]
  image: string
}

const mockResults: DetectionResult[] = [
  {
    crop: 'Rice',
    disease: 'Brown Spot Disease',
    confidence: 94,
    severity: 'moderate',
    symptoms: ['Oval brown spots on leaves', 'Yellow halo around spots', 'Spots may merge in severe cases', 'Premature leaf death'],
    treatment: ['Apply Mancozeb 75WP @ 2g/L', 'Spray Propiconazole 25EC @ 1ml/L', 'Remove and destroy infected leaves', 'Apply copper-based fungicide as backup'],
    prevention: ['Use disease-resistant varieties', 'Maintain proper spacing', 'Balanced potassium fertilization', 'Avoid water stress'],
    image: 'https://images.pexels.com/photos/1105019/pexels-photo-1105019.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    crop: 'Wheat',
    disease: 'Rust (Yellow Rust)',
    confidence: 91,
    severity: 'high',
    symptoms: ['Yellow stripe patterns on leaves', 'Orange-yellow pustules', 'Leaf curling and wilting', 'Reduced grain filling'],
    treatment: ['Apply Propiconazole @ 0.1%', 'Use Tebuconazole 25.9EC', 'Spray at first symptom appearance', 'Repeat spray after 15 days if needed'],
    prevention: ['Plant resistant varieties', 'Early sowing to avoid peak disease', 'Avoid dense planting', 'Monitor fields regularly'],
    image: 'https://images.pexels.com/photos/2518861/pexels-photo-2518861.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
]

const recentHistory = [
  { crop: 'Tomato', disease: 'Early Blight', confidence: 88, date: 'Apr 20, 2026', severity: 'moderate' },
  { crop: 'Cotton', disease: 'Leaf Curl Virus', confidence: 95, date: 'Apr 18, 2026', severity: 'high' },
  { crop: 'Potato', disease: 'Late Blight', confidence: 97, date: 'Apr 15, 2026', severity: 'critical' },
]

const severityConfig = {
  low: { color: 'bg-primary-100 text-primary-700 border-primary-200', label: 'Low Risk' },
  moderate: { color: 'bg-earth-100 text-earth-700 border-earth-200', label: 'Moderate' },
  high: { color: 'bg-orange-100 text-orange-700 border-orange-200', label: 'High Risk' },
  critical: { color: 'bg-red-100 text-red-700 border-red-200', label: 'Critical' },
}

export default function CropDisease() {
  const [isDragging, setIsDragging] = useState(false)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [isScanning, setIsScanning] = useState(false)
  const [result, setResult] = useState<DetectionResult | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  const handleFile = (file: File) => {
    const url = URL.createObjectURL(file)
    setPreviewUrl(url)
    setResult(null)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith('image/')) handleFile(file)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
  }

  const scanImage = () => {
    if (!previewUrl) return
    setIsScanning(true)
    setTimeout(() => {
      setResult(mockResults[Math.floor(Math.random() * mockResults.length)])
      setIsScanning(false)
    }, 2500)
  }

  const reset = () => {
    setPreviewUrl(null)
    setResult(null)
    setIsScanning(false)
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Crop Disease Detection</h1>
        <p className="text-slate-500 text-sm mt-0.5">Upload a photo of your crop for instant AI-powered disease diagnosis</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Upload Section */}
        <div className="lg:col-span-2 space-y-4">
          {!result ? (
            <>
              {/* Drop Zone */}
              <div
                onClick={() => !previewUrl && fileRef.current?.click()}
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`card border-2 border-dashed cursor-pointer transition-all duration-200 ${
                  isDragging ? 'border-primary-500 bg-primary-50' : previewUrl ? 'border-transparent cursor-default' : 'border-slate-300 hover:border-primary-400 hover:bg-primary-50/30'
                }`}
              >
                {previewUrl ? (
                  <div className="relative">
                    <img src={previewUrl} alt="Crop" className="w-full h-64 object-cover rounded-lg" />
                    <div className="absolute top-2 right-2 flex gap-2">
                      <button
                        onClick={(e) => { e.stopPropagation(); reset() }}
                        className="p-1.5 bg-white/90 rounded-lg shadow text-slate-600 hover:text-red-500 transition-colors"
                      >
                        <RefreshCw className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-12 gap-3">
                    <div className="w-14 h-14 bg-primary-50 rounded-full flex items-center justify-center">
                      <Upload className="w-7 h-7 text-primary-400" />
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-semibold text-slate-700">Drop your crop image here</div>
                      <div className="text-xs text-slate-400 mt-1">or click to browse • JPG, PNG, WEBP</div>
                    </div>
                    <button className="btn-outline mt-2">
                      <Camera className="w-4 h-4" />
                      Choose Image
                    </button>
                  </div>
                )}
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleChange} />
              </div>

              {previewUrl && (
                <button
                  onClick={scanImage}
                  disabled={isScanning}
                  className="w-full btn-primary justify-center py-3 text-base"
                >
                  {isScanning ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      AI is analyzing your crop...
                    </>
                  ) : (
                    <>
                      <Scan className="w-5 h-5" />
                      Detect Disease
                    </>
                  )}
                </button>
              )}
            </>
          ) : (
            /* Result */
            <div className="space-y-4 animate-slide-up">
              <div className={`card border ${severityConfig[result.severity].color}`}>
                <div className="flex items-start gap-4">
                  <img src={previewUrl!} alt="Analyzed" className="w-28 h-28 object-cover rounded-lg flex-shrink-0" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`badge border ${severityConfig[result.severity].color}`}>
                        <AlertTriangle className="w-3 h-3 mr-1" />
                        {severityConfig[result.severity].label}
                      </span>
                      <span className="badge bg-slate-100 text-slate-600">
                        {result.confidence}% confidence
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-slate-800">{result.disease}</h2>
                    <div className="text-sm text-slate-500">Detected in: <span className="font-medium text-slate-700">{result.crop}</span></div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="card">
                  <div className="flex items-center gap-2 mb-3">
                    <Info className="w-4 h-4 text-earth-500" />
                    <h3 className="font-semibold text-slate-700 text-sm">Symptoms</h3>
                  </div>
                  <ul className="space-y-1.5">
                    {result.symptoms.map((s, i) => (
                      <li key={i} className="text-xs text-slate-600 flex gap-2">
                        <span className="text-earth-400 mt-0.5">•</span> {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="card bg-red-50/50">
                  <div className="flex items-center gap-2 mb-3">
                    <AlertTriangle className="w-4 h-4 text-red-500" />
                    <h3 className="font-semibold text-slate-700 text-sm">Treatment</h3>
                  </div>
                  <ul className="space-y-1.5">
                    {result.treatment.map((t, i) => (
                      <li key={i} className="text-xs text-slate-600 flex gap-2">
                        <span className="text-red-400 mt-0.5">→</span> {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="card bg-primary-50/50">
                  <div className="flex items-center gap-2 mb-3">
                    <CheckCircle className="w-4 h-4 text-primary-500" />
                    <h3 className="font-semibold text-slate-700 text-sm">Prevention</h3>
                  </div>
                  <ul className="space-y-1.5">
                    {result.prevention.map((p, i) => (
                      <li key={i} className="text-xs text-slate-600 flex gap-2">
                        <span className="text-primary-400 mt-0.5">✓</span> {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button onClick={reset} className="btn-secondary w-full justify-center">
                <Scan className="w-4 h-4" />
                Scan Another Image
              </button>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <div className="card">
            <h3 className="font-semibold text-slate-700 mb-3 flex items-center gap-2">
              <Leaf className="w-4 h-4 text-primary-500" />
              How It Works
            </h3>
            <div className="space-y-3">
              {[
                { step: '1', text: 'Upload a clear photo of the affected crop leaf or plant' },
                { step: '2', text: 'Our AI model analyzes the image for disease patterns' },
                { step: '3', text: 'Get instant diagnosis with confidence score' },
                { step: '4', text: 'Follow recommended treatment and prevention steps' },
              ].map((item) => (
                <div key={item.step} className="flex gap-3">
                  <div className="w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                    {item.step}
                  </div>
                  <div className="text-xs text-slate-600 leading-relaxed">{item.text}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 className="font-semibold text-slate-700 mb-3">Recent Detections</h3>
            <div className="space-y-2">
              {recentHistory.map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-2.5 bg-slate-50 rounded-lg">
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                    item.severity === 'critical' ? 'bg-red-500' : item.severity === 'high' ? 'bg-orange-500' : 'bg-earth-500'
                  }`} />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-slate-700 truncate">{item.crop} - {item.disease}</div>
                    <div className="text-xs text-slate-400">{item.date} • {item.confidence}%</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card bg-primary-50 border-primary-100">
            <h3 className="font-semibold text-primary-700 mb-2 text-sm">Tips for Better Results</h3>
            <ul className="space-y-1.5 text-xs text-primary-600">
              <li>• Use clear, well-lit photos</li>
              <li>• Focus on affected areas</li>
              <li>• Avoid blurry images</li>
              <li>• Show multiple affected leaves if possible</li>
              <li>• Natural lighting works best</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
