import { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send, Bot, User, Minimize2 } from 'lucide-react'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

const farmingResponses: Record<string, string> = {
  default: "I'm your IntelliFarm AI assistant. I can help you with crop guidance, pest management, weather interpretation, soil health, market prices, and farming best practices. What would you like to know?",
  wheat: "Wheat grows best in cool climates with 15-20°C during growing season. Ensure well-drained loamy soil with pH 6-7. Apply DAP at sowing and Urea in 2-3 splits. Watch for rust disease - use Propiconazole fungicide if detected.",
  rice: "Rice requires standing water 5-7cm deep. Transplant 25-30 day old seedlings. Apply Zinc Sulphate if yellowing occurs. Monitor for Brown Plant Hopper and blast disease. Harvest when 80-85% grains turn golden.",
  pest: "For integrated pest management: 1) Use neem-based sprays for mild infestations 2) Release natural predators like ladybirds 3) Use chemical pesticides only as last resort 4) Rotate pesticides to avoid resistance. Always spray in early morning or evening.",
  soil: "Healthy soil needs: pH 6-7 for most crops, organic matter >2%, proper NPK balance. Conduct soil test every 2-3 years. Add organic compost to improve texture. Avoid overwatering to prevent waterlogging.",
  fertilizer: "NPK application guide: Nitrogen for leafy growth (Urea 46%), Phosphorus for roots (DAP 18-46%), Potassium for fruiting (MOP 60%). Base dose at planting, top dress based on growth stage. Organic alternatives: compost, vermicompost, neem cake.",
  disease: "Common crop diseases: 1) Blast (fungal) - use Tricyclazole 2) Bacterial blight - copper-based sprays 3) Root rot - improve drainage, use Trichoderma 4) Viral diseases - control insect vectors. Early detection is key - check plants daily.",
  weather: "For weather-based decisions: avoid spraying before rain, irrigate after checking 5-day forecast, delay harvesting during monsoon, protect crops with covers during hailstorms. Use weather alerts feature for real-time updates.",
  mandi: "Market prices fluctuate based on supply and demand. Best selling time is usually 2-3 weeks after peak harvest season. Store crops in proper conditions to sell later at better prices. Check our Mandi section for daily price updates.",
  water: "Efficient irrigation tips: drip irrigation saves 40-60% water, avoid flood irrigation on slopes, irrigate in early morning or evening, check soil moisture before watering, mulching reduces evaporation by 30%.",
  organic: "Organic farming tips: use green manure (dhaincha, sunhemp), vermicompost, neem cake, bio-pesticides (Bt, NPV). Get organic certification from APEDA. Premium prices 20-30% higher in organic markets.",
}

function getBotResponse(message: string): string {
  const lower = message.toLowerCase()
  if (lower.includes('wheat')) return farmingResponses.wheat
  if (lower.includes('rice') || lower.includes('paddy')) return farmingResponses.rice
  if (lower.includes('pest') || lower.includes('insect') || lower.includes('bug')) return farmingResponses.pest
  if (lower.includes('soil') || lower.includes('ph') || lower.includes('compost')) return farmingResponses.soil
  if (lower.includes('fertilizer') || lower.includes('npk') || lower.includes('urea') || lower.includes('dap')) return farmingResponses.fertilizer
  if (lower.includes('disease') || lower.includes('fungal') || lower.includes('blight')) return farmingResponses.disease
  if (lower.includes('weather') || lower.includes('rain') || lower.includes('monsoon')) return farmingResponses.weather
  if (lower.includes('mandi') || lower.includes('market') || lower.includes('price') || lower.includes('sell')) return farmingResponses.mandi
  if (lower.includes('water') || lower.includes('irrigation') || lower.includes('drip')) return farmingResponses.water
  if (lower.includes('organic') || lower.includes('natural')) return farmingResponses.organic
  if (lower.includes('hello') || lower.includes('hi') || lower.includes('namaste')) return "Namaste! I'm your IntelliFarm AI assistant. I'm here to help with all your farming questions - from crop care to market prices. How can I assist you today?"
  if (lower.includes('help')) return "I can help you with: 🌾 Crop advice, 🐛 Pest & disease management, 💧 Irrigation tips, 🌡️ Weather guidance, 💰 Market prices, 🌱 Soil health, and organic farming practices. Just ask!"
  return farmingResponses.default
}

interface ChatBotProps {
  sidebarCollapsed: boolean
}

export default function ChatBot({ sidebarCollapsed }: ChatBotProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Namaste! I'm your IntelliFarm AI assistant. Ask me anything about farming, crops, market prices, or pest management!",
      timestamp: new Date(),
    },
  ])
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isOpen && !isMinimized) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, isOpen, isMinimized])

  const sendMessage = () => {
    if (!input.trim()) return

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMsg])
    setInput('')

    setTimeout(() => {
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: getBotResponse(input.trim()),
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, botMsg])
    }, 600)
  }

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-primary-600 text-white rounded-full shadow-lg hover:bg-primary-700 flex items-center justify-center transition-all duration-200 hover:scale-110 z-50"
        >
          <MessageCircle className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-xs flex items-center justify-center">!</span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 z-50 flex flex-col overflow-hidden animate-slide-up">
          {/* Header */}
          <div className="bg-primary-600 text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <div className="text-sm font-semibold">FarmBot AI</div>
                <div className="text-xs text-primary-200 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>
                  Online
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setIsMinimized((v) => !v)}
                className="p-1.5 hover:bg-primary-500 rounded-lg transition-colors"
              >
                <Minimize2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 hover:bg-primary-500 rounded-lg transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-3 space-y-3 h-72">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                  >
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        msg.role === 'user'
                          ? 'bg-primary-100'
                          : 'bg-earth-100'
                      }`}
                    >
                      {msg.role === 'user' ? (
                        <User className="w-3.5 h-3.5 text-primary-600" />
                      ) : (
                        <Bot className="w-3.5 h-3.5 text-earth-600" />
                      )}
                    </div>
                    <div
                      className={`max-w-[85%] px-3 py-2 rounded-xl text-xs leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-primary-600 text-white rounded-tr-none'
                          : 'bg-slate-100 text-slate-700 rounded-tl-none'
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick suggestions */}
              <div className="px-3 pb-2 flex flex-wrap gap-1">
                {['Wheat care', 'Pest control', 'Soil health', 'Market prices'].map((q) => (
                  <button
                    key={q}
                    onClick={() => {
                      setInput(q)
                    }}
                    className="text-xs px-2 py-1 bg-primary-50 text-primary-600 rounded-full border border-primary-100 hover:bg-primary-100 transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>

              {/* Input */}
              <div className="p-3 border-t border-slate-100 flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="Ask about farming..."
                  className="flex-1 text-xs border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
                <button
                  onClick={sendMessage}
                  disabled={!input.trim()}
                  className="w-8 h-8 bg-primary-600 text-white rounded-lg flex items-center justify-center hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex-shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </>
  )
}
