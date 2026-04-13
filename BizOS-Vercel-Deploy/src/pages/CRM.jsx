import { useState } from 'react'
import { deals } from '../data/mockData'
import { DollarSign, Users, TrendingUp, Award, Search } from 'lucide-react'

const STAGES = ['Lead','Qualified','Proposal','Won','Lost']
const STAGE_COLORS = { Lead:'bg-gray-100 dark:bg-gray-800 text-gray-600', Qualified:'bg-blue-50 dark:bg-blue-900/20 text-blue-600', Proposal:'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600', Won:'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600', Lost:'bg-red-50 dark:bg-red-900/20 text-red-600' }
const STAGE_HDR = { Lead:'bg-gray-50 dark:bg-gray-800', Qualified:'bg-blue-50 dark:bg-blue-900/20', Proposal:'bg-indigo-50 dark:bg-indigo-900/20', Won:'bg-emerald-50 dark:bg-emerald-900/20', Lost:'bg-red-50 dark:bg-red-900/20' }

function MetricCard({ label, value, icon:Icon, color }) {
  return (
    <div className="card p-4 flex items-center gap-4">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}>
        <Icon size={18}/>
      </div>
      <div>
        <p className="text-xl font-bold text-gray-900 dark:text-white">{value}</p>
        <p className="text-xs text-gray-400">{label}</p>
      </div>
    </div>
  )
}

export default function CRM() {
  const [dealList, setDealList] = useState(deals)
  const [search, setSearch] = useState('')
  const [dragging, setDragging] = useState(null)
  const [view, setView] = useState('kanban')

  const pipeline = dealList.filter(d => d.stage !== 'Lost' && d.stage !== 'Won')
    .reduce((s,d) => s + parseInt(d.value.replace(/[$,]/g,'')), 0)
  const won = dealList.filter(d => d.stage === 'Won')
    .reduce((s,d) => s + parseInt(d.value.replace(/[$,]/g,'')), 0)

  const onDragStart = (e, id) => { setDragging(id); e.dataTransfer.effectAllowed = 'move' }
  const onDrop = (e, stage) => {
    e.preventDefault()
    if (dragging) setDealList(dl => dl.map(d => d.id === dragging ? {...d, stage} : d))
    setDragging(null)
  }
  const onDragOver = e => e.preventDefault()

  const filtered = dealList.filter(d => d.title.toLowerCase().includes(search.toLowerCase()) || d.company.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="p-6 animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">CRM & Sales Pipeline</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Track deals, leads, and revenue</p>
        </div>
        <button className="btn-primary">+ Add Deal</button>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <MetricCard label="Total Leads" value={dealList.filter(d=>d.stage==='Lead').length} icon={Users} color="bg-blue-50 dark:bg-blue-900/20 text-blue-600"/>
        <MetricCard label="Active Deals" value={pipeline > 0 ? dealList.filter(d=>!['Won','Lost'].includes(d.stage)).length : 0} icon={TrendingUp} color="bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600"/>
        <MetricCard label="Pipeline Value" value={`$${(pipeline/1000).toFixed(0)}k`} icon={DollarSign} color="bg-amber-50 dark:bg-amber-900/20 text-amber-600"/>
        <MetricCard label="Won Revenue" value={`$${(won/1000).toFixed(0)}k`} icon={Award} color="bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600"/>
      </div>

      {/* View toggle */}
      <div className="flex gap-1 p-1 bg-gray-100 dark:bg-gray-800 rounded-lg w-fit mb-6">
        {['kanban','table'].map(v => (
          <button key={v} onClick={() => setView(v)} className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors capitalize ${view===v?'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm':'text-gray-500 dark:text-gray-400 hover:text-gray-700'}`}>
            {v === 'kanban' ? 'Kanban' : 'Leads Table'}
          </button>
        ))}
      </div>

      {view === 'kanban' && (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {STAGES.map(stage => {
            const stageDeal = dealList.filter(d => d.stage === stage)
            return (
              <div key={stage} className="flex-shrink-0 w-64"
                onDrop={e => onDrop(e, stage)} onDragOver={onDragOver}>
                <div className={`flex items-center justify-between px-3 py-2 rounded-t-lg ${STAGE_HDR[stage]}`}>
                  <span className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">{stage}</span>
                  <span className="text-xs bg-white dark:bg-gray-700 text-gray-500 rounded-full px-1.5 py-0.5 font-medium">{stageDeal.length}</span>
                </div>
                <div className="bg-gray-50 dark:bg-gray-800/50 rounded-b-lg p-2 min-h-[200px] space-y-2">
                  {stageDeal.map(d => (
                    <div key={d.id} draggable onDragStart={e => onDragStart(e, d.id)}
                      className="card p-3 cursor-grab active:cursor-grabbing hover:shadow-card-hover transition-all select-none">
                      <div className="flex items-start justify-between mb-2">
                        <p className="text-sm font-medium text-gray-800 dark:text-gray-200 leading-tight">{d.title}</p>
                        <span className="text-xs font-bold text-gray-600 dark:text-gray-300 ml-2 flex-shrink-0">{d.value}</span>
                      </div>
                      <p className="text-xs text-gray-400 mb-2">{d.company}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-400">{d.owner}</span>
                        <span className="text-xs text-gray-300 dark:text-gray-600">{d.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {view === 'table' && (
        <div className="card overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-800">
            <div className="relative w-64">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"/>
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search leads…"
                className="w-full pl-8 pr-3 py-2 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-gray-100 placeholder-gray-400"/>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-800/50">
                <tr>
                  {['Deal','Company','Owner','Value','Stage','Date'].map(h => (
                    <th key={h} className="table-header">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                {filtered.map(d => (
                  <tr key={d.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                    <td className="table-cell">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{d.title}</p>
                      <p className="text-xs text-gray-400">{d.email}</p>
                    </td>
                    <td className="table-cell">{d.company}</td>
                    <td className="table-cell">{d.owner}</td>
                    <td className="table-cell font-medium text-gray-900 dark:text-white">{d.value}</td>
                    <td className="table-cell">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${STAGE_COLORS[d.stage]}`}>{d.stage}</span>
                    </td>
                    <td className="table-cell text-gray-400">{d.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
