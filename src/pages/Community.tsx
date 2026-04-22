import { useState } from 'react'
import { Users, MessageSquare, ThumbsUp, Eye, Plus, Tag, Search, Send, Pin } from 'lucide-react'

interface Post {
  id: string
  author: string
  avatar: string
  title: string
  content: string
  category: string
  likes: number
  views: number
  comments: number
  time: string
  liked: boolean
  pinned: boolean
  tags: string[]
}

const initialPosts: Post[] = [
  {
    id: '1',
    author: 'Harpreet Singh',
    avatar: 'HS',
    title: 'How to deal with yellowing in Basmati rice? All leaves turning yellow!',
    content: 'My Basmati crop (variety 1121) is showing severe yellowing of leaves. Plants are about 35 days old. Applied urea last week but no improvement. The whole field seems affected. Is this zinc deficiency or something else? Please help!',
    category: 'Crop Issues',
    likes: 24,
    views: 187,
    comments: 12,
    time: '2 hours ago',
    liked: false,
    pinned: false,
    tags: ['rice', 'disease', 'yellowing'],
  },
  {
    id: '2',
    author: 'Ramesh Patel',
    avatar: 'RP',
    title: 'Got ₹2,850/qtl for cotton at Gondal mandi — here\'s how I negotiated',
    content: 'Sharing my experience from yesterday. Most farmers were getting ₹2,700-2,750 but I managed ₹2,850. The key was: 1) Cleaned the cotton properly 2) Brought early morning 3) Bargained with 3 different traders. Quality matters most!',
    category: 'Market Tips',
    likes: 67,
    views: 423,
    comments: 28,
    time: '5 hours ago',
    liked: true,
    pinned: true,
    tags: ['cotton', 'mandi', 'selling'],
  },
  {
    id: '3',
    author: 'Sukhwinder Kaur',
    avatar: 'SK',
    title: 'Review: Drip irrigation after 2 seasons — saved 40% water, doubled yield',
    content: 'I installed drip irrigation last year (2 acres tomato + 1 acre capsicum). After 2 complete seasons: Water saved: 38-42% compared to flood irrigation. Yield increase: 1.8x for tomato. Fertilizer efficiency doubled with fertigation. 80% subsidy helped make it affordable. Highly recommend!',
    category: 'Farm Technology',
    likes: 89,
    views: 654,
    comments: 34,
    time: '1 day ago',
    liked: false,
    pinned: false,
    tags: ['irrigation', 'drip', 'technology'],
  },
  {
    id: '4',
    author: 'Mohan Reddy',
    avatar: 'MR',
    title: 'Organic farming transition — Year 2 update: profits and challenges',
    content: '2 years into organic farming. Year 1 was tough — yield dropped 30%, certification costs were high. Year 2: Yields recovering (15% below conventional), premium pricing compensates. Net income now slightly better than before. Key challenge: market access for organic produce. Happy to answer questions!',
    category: 'Organic Farming',
    likes: 112,
    views: 891,
    comments: 47,
    time: '2 days ago',
    liked: false,
    pinned: false,
    tags: ['organic', 'profit', 'experience'],
  },
]

const categories = ['All', 'Crop Issues', 'Market Tips', 'Farm Technology', 'Organic Farming', 'Weather', 'General']

const categoryColors: Record<string, string> = {
  'Crop Issues': 'bg-red-100 text-red-700',
  'Market Tips': 'bg-earth-100 text-earth-700',
  'Farm Technology': 'bg-sky-100 text-sky-700',
  'Organic Farming': 'bg-primary-100 text-primary-700',
  'Weather': 'bg-blue-100 text-blue-700',
  'General': 'bg-slate-100 text-slate-700',
}

export default function Community() {
  const [posts, setPosts] = useState<Post[]>(initialPosts)
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [newPost, setNewPost] = useState({ title: '', content: '', category: 'General', author: '' })
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const filtered = posts.filter((p) => {
    const matchCat = filter === 'All' || p.category === filter
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.content.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  const toggleLike = (id: string) => {
    setPosts((prev) => prev.map((p) => p.id === id ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p))
  }

  const addPost = () => {
    if (!newPost.title.trim() || !newPost.content.trim()) return
    const post: Post = {
      id: Date.now().toString(),
      author: newPost.author || 'Anonymous Farmer',
      avatar: (newPost.author || 'AF').substring(0, 2).toUpperCase(),
      title: newPost.title,
      content: newPost.content,
      category: newPost.category,
      likes: 0,
      views: 0,
      comments: 0,
      time: 'Just now',
      liked: false,
      pinned: false,
      tags: [],
    }
    setPosts((prev) => [post, ...prev])
    setNewPost({ title: '', content: '', category: 'General', author: '' })
    setShowForm(false)
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Farmer Community</h1>
          <p className="text-slate-500 text-sm mt-0.5">Share knowledge, ask questions, help fellow farmers</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary">
          <Plus className="w-4 h-4" />
          New Post
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Members', value: '24,870', icon: Users },
          { label: 'Discussions', value: '1,234', icon: MessageSquare },
          { label: 'Answered', value: '98%', icon: ThumbsUp },
        ].map(({ label, value, icon: Icon }) => (
          <div key={label} className="card text-center py-3">
            <Icon className="w-5 h-5 text-primary-500 mx-auto mb-1" />
            <div className="text-xl font-bold text-slate-800">{value}</div>
            <div className="text-xs text-slate-500">{label}</div>
          </div>
        ))}
      </div>

      {/* New Post Form */}
      {showForm && (
        <div className="card animate-slide-up border-primary-200">
          <h3 className="font-semibold text-slate-700 mb-4">Create New Post</h3>
          <div className="space-y-3">
            <input className="input" placeholder="Your name (optional)" value={newPost.author} onChange={(e) => setNewPost((p) => ({ ...p, author: e.target.value }))} />
            <input className="input" placeholder="Post title / Question *" value={newPost.title} onChange={(e) => setNewPost((p) => ({ ...p, title: e.target.value }))} />
            <textarea className="input resize-none" rows={4} placeholder="Describe your question or share your knowledge..." value={newPost.content} onChange={(e) => setNewPost((p) => ({ ...p, content: e.target.value }))} />
            <select className="input" value={newPost.category} onChange={(e) => setNewPost((p) => ({ ...p, category: e.target.value }))}>
              {categories.slice(1).map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="flex gap-2 mt-4">
            <button onClick={addPost} className="btn-primary">
              <Send className="w-4 h-4" />
              Post
            </button>
            <button onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
          </div>
        </div>
      )}

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input className="input pl-9" placeholder="Search discussions..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="flex gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${
                filter === cat ? 'bg-primary-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Posts */}
      <div className="space-y-4">
        {filtered.map((post) => (
          <div key={post.id} className="card-hover">
            {post.pinned && (
              <div className="flex items-center gap-1 text-xs text-earth-600 mb-2">
                <Pin className="w-3.5 h-3.5" />
                Pinned Post
              </div>
            )}
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 text-xs font-bold flex-shrink-0">
                {post.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="text-sm font-semibold text-slate-700">{post.author}</span>
                  <span className={`badge text-xs ${categoryColors[post.category] || 'bg-slate-100 text-slate-600'}`}>{post.category}</span>
                  <span className="text-xs text-slate-400">{post.time}</span>
                </div>
                <h3 className="font-semibold text-slate-800 text-sm leading-snug mb-2">{post.title}</h3>
                <p className={`text-xs text-slate-600 leading-relaxed ${expandedId === post.id ? '' : 'line-clamp-2'}`}>
                  {post.content}
                </p>
                {post.content.length > 150 && (
                  <button
                    onClick={() => setExpandedId(expandedId === post.id ? null : post.id)}
                    className="text-xs text-primary-600 mt-1 hover:text-primary-700"
                  >
                    {expandedId === post.id ? 'Show less' : 'Read more'}
                  </button>
                )}
                {post.tags.length > 0 && (
                  <div className="flex gap-1 mt-2 flex-wrap">
                    {post.tags.map((tag) => (
                      <span key={tag} className="flex items-center gap-0.5 text-xs text-slate-400 bg-slate-50 px-2 py-0.5 rounded-full">
                        <Tag className="w-2.5 h-2.5" />
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex items-center gap-4 mt-3">
                  <button
                    onClick={() => toggleLike(post.id)}
                    className={`flex items-center gap-1.5 text-xs transition-colors ${post.liked ? 'text-primary-600' : 'text-slate-400 hover:text-primary-500'}`}
                  >
                    <ThumbsUp className={`w-3.5 h-3.5 ${post.liked ? 'fill-primary-500' : ''}`} />
                    {post.likes} Likes
                  </button>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <MessageSquare className="w-3.5 h-3.5" />
                    {post.comments} Comments
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Eye className="w-3.5 h-3.5" />
                    {post.views} Views
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
