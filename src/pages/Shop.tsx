import { useState, useEffect } from 'react'
import { ShoppingCart, Search, Star, Plus, Minus, Filter, Package, Truck, Shield, Tag } from 'lucide-react'
import { supabase } from '../lib/supabase'

interface Product {
  id: string
  name: string
  category: string
  description: string
  price: number
  unit: string
  stock: number
  image_url: string
  brand: string
  rating: number
  review_count: number
}

interface CartItem {
  product: Product
  quantity: number
}

const categories = ['All', 'Fertilizer', 'Manure', 'Equipment', 'Irrigation', 'Tools', 'Pesticide', 'Seeds', 'Storage', 'Testing']

export default function Shop() {
  const [products, setProducts] = useState<Product[]>([])
  const [cart, setCart] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [showCart, setShowCart] = useState(false)

  useEffect(() => {
    loadProducts()
  }, [])

  const loadProducts = async () => {
    setLoading(true)
    const { data } = await supabase.from('products').select('*').order('name')
    if (data) setProducts(data)
    setLoading(false)
  }

  const filtered = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase())
    const matchCat = category === 'All' || p.category === category
    return matchSearch && matchCat
  })

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.product.id === product.id)
      if (existing) return prev.map((c) => c.product.id === product.id ? { ...c, quantity: c.quantity + 1 } : c)
      return [...prev, { product, quantity: 1 }]
    })
  }

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev.map((c) => c.product.id === id ? { ...c, quantity: Math.max(0, c.quantity + delta) } : c)
        .filter((c) => c.quantity > 0)
    )
  }

  const totalItems = cart.reduce((a, c) => a + c.quantity, 0)
  const totalPrice = cart.reduce((a, c) => a + c.product.price * c.quantity, 0)
  const cartQty = (id: string) => cart.find((c) => c.product.id === id)?.quantity || 0

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Farm Shop</h1>
          <p className="text-slate-500 text-sm mt-0.5">Buy fertilizers, seeds, equipment and farming essentials</p>
        </div>
        <button onClick={() => setShowCart(!showCart)} className="btn-primary relative">
          <ShoppingCart className="w-4 h-4" />
          Cart
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </button>
      </div>

      {/* Trust Badges */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { icon: Truck, text: 'Free delivery above ₹999', sub: 'Delivered in 2-5 days' },
          { icon: Shield, text: '100% Genuine Products', sub: 'Verified & quality checked' },
          { icon: Package, text: 'Easy Returns', sub: '7-day return policy' },
        ].map(({ icon: Icon, text, sub }) => (
          <div key={text} className="card flex items-center gap-3 py-3">
            <div className="p-2 bg-primary-50 rounded-lg flex-shrink-0">
              <Icon className="w-4 h-4 text-primary-600" />
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-700">{text}</div>
              <div className="text-xs text-slate-400">{sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Cart Drawer */}
      {showCart && (
        <div className="card border-primary-200 animate-slide-up">
          <h3 className="font-semibold text-slate-700 mb-3 flex items-center gap-2">
            <ShoppingCart className="w-4 h-4 text-primary-500" />
            Your Cart ({totalItems} items)
          </h3>
          {cart.length === 0 ? (
            <div className="text-center py-6 text-slate-400">
              <ShoppingCart className="w-8 h-8 mx-auto mb-2 opacity-30" />
              <div className="text-sm">Cart is empty</div>
            </div>
          ) : (
            <>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {cart.map((item) => (
                  <div key={item.product.id} className="flex items-center gap-3 py-2 border-b border-slate-100">
                    <img src={item.product.image_url} alt={item.product.name} className="w-10 h-10 object-cover rounded-lg" />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-medium text-slate-700 truncate">{item.product.name}</div>
                      <div className="text-xs text-slate-500">₹{item.product.price}/{item.product.unit}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQty(item.product.id, -1)} className="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center hover:bg-slate-200 transition-colors">
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                      <button onClick={() => updateQty(item.product.id, 1)} className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center hover:bg-primary-200 transition-colors">
                        <Plus className="w-3 h-3 text-primary-600" />
                      </button>
                    </div>
                    <div className="text-xs font-bold text-slate-800 w-16 text-right">₹{(item.product.price * item.quantity).toLocaleString()}</div>
                  </div>
                ))}
              </div>
              <div className="border-t border-slate-200 pt-3 mt-3 flex items-center justify-between">
                <div>
                  <div className="text-sm text-slate-500">Total Amount</div>
                  <div className="text-xl font-bold text-slate-800">₹{totalPrice.toLocaleString()}</div>
                </div>
                <button className="btn-primary px-6 py-3">Checkout</button>
              </div>
            </>
          )}
        </div>
      )}

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input className="input pl-9" placeholder="Search products, brands..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="flex gap-2 flex-wrap items-center">
          <Filter className="w-4 h-4 text-slate-400" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${
                category === cat ? 'bg-primary-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="card animate-pulse">
              <div className="w-full h-40 bg-slate-100 rounded-lg mb-3" />
              <div className="h-3 bg-slate-100 rounded mb-2" />
              <div className="h-3 bg-slate-100 rounded w-2/3" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((product) => {
            const qty = cartQty(product.id)
            return (
              <div key={product.id} className="card-hover flex flex-col">
                <div className="relative">
                  <img src={product.image_url} alt={product.name} className="w-full h-40 object-cover rounded-lg mb-3" />
                  <span className="absolute top-2 left-2 badge bg-white text-slate-600 shadow-sm text-xs">
                    <Tag className="w-2.5 h-2.5 mr-1" />
                    {product.category}
                  </span>
                </div>
                <div className="text-xs text-slate-400 mb-0.5">{product.brand}</div>
                <div className="text-sm font-semibold text-slate-800 mb-1 line-clamp-2 leading-snug">{product.name}</div>
                <div className="flex items-center gap-1 mb-2">
                  <Star className="w-3.5 h-3.5 text-earth-400 fill-earth-400" />
                  <span className="text-xs font-medium text-slate-600">{product.rating}</span>
                  <span className="text-xs text-slate-400">({product.review_count})</span>
                </div>
                <div className="flex items-center justify-between mt-auto">
                  <div>
                    <div className="text-base font-bold text-slate-800">₹{product.price.toLocaleString()}</div>
                    <div className="text-xs text-slate-400">per {product.unit}</div>
                  </div>
                  {qty > 0 ? (
                    <div className="flex items-center gap-1.5">
                      <button onClick={() => updateQty(product.id, -1)} className="w-7 h-7 bg-slate-100 rounded-full flex items-center justify-center hover:bg-slate-200 transition-colors">
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-sm font-bold w-4 text-center">{qty}</span>
                      <button onClick={() => updateQty(product.id, 1)} className="w-7 h-7 bg-primary-600 text-white rounded-full flex items-center justify-center hover:bg-primary-700 transition-colors">
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => addToCart(product)}
                      className="flex items-center gap-1 text-xs px-3 py-1.5 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
                    >
                      <Plus className="w-3 h-3" />
                      Add
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
