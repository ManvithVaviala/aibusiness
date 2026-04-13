import { useState } from 'react'
import { clients } from '../data/mockData'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { AlertTriangle, TrendingDown, TrendingUp, Search } from 'lucide-react'

function RiskBadge({ risk }) {
  if (risk === 'Low') return <span className="badge-green">● Low</span>
  if (risk === 'Medium') return <span className="badge-yellow">● Medium</span>
  return <span className="badge-red">● High</span>
}

function ScoreRing({ score }) {
  const color = score > 70 ? '#10b981' : score > 50 ? '#f59e0b' : '#ef4444'
  return (
    <div className="relative w-16 h-16">
      <svg className="w-16 h-16 -rotate-90" viewBox="0 0 36 36">
        <circle cx="18" cy="18" r="15.9" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-gray-100 dark:text-gray-700" />
        <circle cx="18" cy="18" r="15.9" fill="none" stroke={color} strokeWidth="2.5"
          strokeDasharray={`${score} ${100-score}`} strokeLinecap="round" />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-gray-700 dark:text-gray-200">{score}</span>
    </div>
  )
}

export default function Clients() {
  const [selected, setSelected] = useState(clients[0])
  const [search, setSearch] = useState('')
  const [filterRisk, setFilterRisk] = useState('All')

  const filtered = clients.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) &&
    (filterRisk === 'All' || c.risk === filterRisk)
  )

  const trendData = selected.trend.map((v,i) => ({ week:`W${i+1}`, score:v }))
  const engData = selected.engagement.map((v,i) => ({ week:`W${i+1}`, value:v }))

  return (
    <div className="p-6 animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Client Health</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">AI-powered client risk monitoring</p>
        </div>
        <button className="btn-primary">+ Add Client</button>
      </div>

      {/* Risk summary */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[['Low',clients.filter(c=>c.risk==='Low').length,'text-emerald-600','bg-emerald-50 dark:bg-emerald-900/20'],
          ['Medium',clients.filter(c=>c.risk==='Medium').length,'text-amber-600','bg-amber-50 dark:bg-amber-900/20'],
          ['High',clients.filter(c=>c.risk==='High').length,'text-red-600','bg-red-50 dark:bg-red-900/20']].map(([label,count,tc,bg]) => (
          <div key={label} className={`card p-4 flex items-center gap-3 cursor-pointer ${filterRisk===label?'ring-2 ring-indigo-500':''}`} onClick={() => setFilterRisk(f => f===label ? 'All' : label)}>
            <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center`}>
              <span className={`text-lg font-bold ${tc}`}>{count}</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{label} Risk</p>
              <p className="text-xs text-gray-400">clients</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Client list */}
        <div className="lg:col-span-1 card overflow-hidden">
          <div className="p-4 border-b border-gray-100 dark:border-gray-800">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"/>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search clients…"
                className="w-full pl-8 pr-3 py-2 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-gray-100 placeholder-gray-400"/>
            </div>
          </div>
          <div className="overflow-y-auto max-h-[480px]">
            {filtered.map(c => (
              <div key={c.id} onClick={() => setSelected(c)}
                className={`flex items-center gap-3 px-4 py-3.5 cursor-pointer border-b border-gray-50 dark:border-gray-800/50 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors ${selected.id===c.id?'bg-indigo-50 dark:bg-indigo-900/20':''}`}>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0 ${c.risk==='High'?'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400':c.risk==='Medium'?'bg-amber-100 dark:bg-amber-900/30 text-amber-700':'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700'}`}>
                  {c.name.split(' ').map(w=>w[0]).join('').slice(0,2)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{c.name}</p>
                  <p className="text-xs text-gray-400">{c.industry}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className={`text-sm font-bold ${c.score>70?'text-emerald-600':c.score>50?'text-amber-600':'text-red-600'}`}>{c.score}</p>
                  <RiskBadge risk={c.risk}/>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Detail */}
        <div className="lg:col-span-2 space-y-4">
          {/* Header card */}
          <div className="card p-5">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <ScoreRing score={selected.score} />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{selected.name}</h3>
                  <p className="text-sm text-gray-500">{selected.contact} · {selected.email}</p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <RiskBadge risk={selected.risk}/>
                    <span className="text-xs text-gray-400">{selected.industry}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${selected.status==='Active'?'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600':selected.status==='At Risk'?'bg-red-50 dark:bg-red-900/20 text-red-600':'bg-amber-50 dark:bg-amber-900/20 text-amber-600'}`}>{selected.status}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-gray-900 dark:text-white">{selected.revenue}</p>
                <p className="text-xs text-gray-400">Annual revenue</p>
                <p className="text-xs text-gray-400 mt-1">Last contact: {selected.lastContact}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                <p className="text-xs text-gray-400 mb-1">Meetings held</p>
                <p className="text-lg font-semibold text-gray-800 dark:text-gray-200">{selected.meetings}</p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                <p className="text-xs text-gray-400 mb-1">Contracts</p>
                <p className="text-lg font-semibold text-gray-800 dark:text-gray-200">{selected.contracts}</p>
              </div>
            </div>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-2 gap-4">
            <div className="card p-4">
              <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-3">Health Score Trend</p>
              <ResponsiveContainer width="100%" height={120}>
                <LineChart data={trendData}>
                  <XAxis dataKey="week" tick={{fontSize:10}} axisLine={false} tickLine={false}/>
                  <Tooltip contentStyle={{fontSize:12,borderRadius:8,border:'none',background:'var(--bg,#fff)'}}/>
                  <Line type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={2} dot={false}/>
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="card p-4">
              <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-3">Engagement Score</p>
              <ResponsiveContainer width="100%" height={120}>
                <BarChart data={engData}>
                  <XAxis dataKey="week" tick={{fontSize:10}} axisLine={false} tickLine={false}/>
                  <Tooltip contentStyle={{fontSize:12,borderRadius:8,border:'none'}}/>
                  <Bar dataKey="value" fill="#6366f1" radius={[4,4,0,0]}/>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Alerts */}
          {selected.risk !== 'Low' && (
            <div className={`card p-4 border-l-4 ${selected.risk==='High'?'border-l-red-500':'border-l-amber-500'}`}>
              <div className="flex items-start gap-3">
                <AlertTriangle size={18} className={selected.risk==='High'?'text-red-500':'text-amber-500'} />
                <div>
                  <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                    {selected.risk==='High' ? 'Immediate attention required' : 'Monitor closely'}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {selected.risk==='High'
                      ? `${selected.name}'s score has dropped significantly. Consider a check-in call, review payment status, and address any open issues.`
                      : `${selected.name} shows signs of declining engagement. Proactive outreach recommended.`}
                  </p>
                  <button className="mt-2 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline">Send retention email →</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
