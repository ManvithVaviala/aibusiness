import { useState } from 'react'
import { meetings, clients, tasks, activityFeed, deals } from '../data/mockData'
import { useApp } from '../context/AppContext'
import { CalendarDays, Users, AlertTriangle, FileCheck, Video, Check, Clock, TrendingDown, ArrowRight } from 'lucide-react'

function StatCard({ label, value, sub, icon:Icon, color, onClick }) {
  const colors = {
    indigo:'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400',
    red:'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400',
    amber:'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400',
    green:'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400',
  }
  return (
    <div onClick={onClick} className="card p-5 hover:shadow-card-hover transition-shadow cursor-pointer animate-slide-up">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colors[color]}`}>
          <Icon size={20} />
        </div>
        <ArrowRight size={14} className="text-gray-300 dark:text-gray-600" />
      </div>
      <p className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{value}</p>
      <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</p>
      <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{sub}</p>
    </div>
  )
}

function RiskBadge({ risk }) {
  if (risk === 'Low') return <span className="badge-green">Low</span>
  if (risk === 'Medium') return <span className="badge-yellow">Medium</span>
  return <span className="badge-red">High</span>
}

export default function Dashboard() {
  const { setPage } = useApp()
  const [checkedTasks, setCheckedTasks] = useState(tasks.filter(t => t.done).map(t => t.id))

  const toggleTask = id => setCheckedTasks(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])

  const atRisk = clients.filter(c => c.risk === 'High' || c.risk === 'Medium')
  const upcomingMeetings = meetings.slice(0, 3)
  const todayTasks = tasks.slice(0, 5)

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      {/* Welcome */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Good morning, Arjun 👋</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Here's your business overview for today.</p>
        </div>
        <div className="text-right hidden sm:block">
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}</p>
          <p className="text-xs text-gray-400">All systems operational</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Tasks Due Today" value={tasks.filter(t=>t.due==='Today'&&!checkedTasks.includes(t.id)).length} sub={`${checkedTasks.length} completed`} icon={FileCheck} color="indigo" onClick={() => setPage('meetings')} />
        <StatCard label="High-Risk Clients" value={clients.filter(c=>c.risk==='High').length} sub="Needs attention" icon={AlertTriangle} color="red" onClick={() => setPage('clients')} />
        <StatCard label="Upcoming Meetings" value={meetings.length} sub="Next: 10:00 AM today" icon={CalendarDays} color="amber" onClick={() => setPage('meetings')} />
        <StatCard label="Contracts Analyzed" value={deals.filter(d=>d.stage==='Won').length} sub="This month" icon={FileCheck} color="green" onClick={() => setPage('contracts')} />
      </div>

      {/* Main grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Upcoming meetings */}
        <div className="card">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-800">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Upcoming Meetings</h3>
            <button onClick={() => setPage('meetings')} className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline">View all</button>
          </div>
          <div className="divide-y divide-gray-50 dark:divide-gray-800">
            {upcomingMeetings.map(m => (
              <div key={m.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                  <CalendarDays size={18} className="text-indigo-600 dark:text-indigo-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{m.title}</p>
                  <p className="text-xs text-gray-400">{m.client} · {m.date}, {m.time} · {m.duration}</p>
                </div>
                <button className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium rounded-lg transition-colors flex-shrink-0">
                  <Video size={12} /> Join
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Tasks */}
        <div className="card">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-800">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Today's Tasks</h3>
            <span className="text-xs text-gray-400">{checkedTasks.length}/{todayTasks.length} done</span>
          </div>
          <div className="px-5 py-3 space-y-1">
            {todayTasks.map(t => (
              <div key={t.id} onClick={() => toggleTask(t.id)} className="flex items-center gap-3 py-2.5 cursor-pointer group">
                <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors flex-shrink-0 ${checkedTasks.includes(t.id) ? 'bg-indigo-600 border-indigo-600' : 'border-gray-300 dark:border-gray-600 group-hover:border-indigo-400'}`}>
                  {checkedTasks.includes(t.id) && <Check size={11} className="text-white" />}
                </div>
                <span className={`text-sm flex-1 ${checkedTasks.includes(t.id) ? 'line-through text-gray-400' : 'text-gray-700 dark:text-gray-300'}`}>{t.title}</span>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${t.priority==='High'?'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400':t.priority==='Medium'?'bg-amber-50 dark:bg-amber-900/20 text-amber-600':'bg-gray-100 dark:bg-gray-800 text-gray-500'}`}>{t.priority}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Client risk alerts */}
        <div className="card">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-800">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Client Risk Alerts</h3>
            <button onClick={() => setPage('clients')} className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline">View all</button>
          </div>
          <div className="divide-y divide-gray-50 dark:divide-gray-800">
            {atRisk.map(c => (
              <div key={c.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-sm font-bold ${c.risk==='High'?'bg-red-50 dark:bg-red-900/20 text-red-600':'bg-amber-50 dark:bg-amber-900/20 text-amber-600'}`}>
                  {c.name.split(' ').map(w=>w[0]).join('').slice(0,2)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{c.name}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <div className="flex-1 h-1.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${c.score>70?'bg-emerald-500':c.score>50?'bg-amber-500':'bg-red-500'}`} style={{width:`${c.score}%`}}></div>
                    </div>
                    <span className={`text-xs font-medium ${c.score>70?'text-emerald-600':c.score>50?'text-amber-600':'text-red-600'}`}>{c.score}/100</span>
                  </div>
                </div>
                <RiskBadge risk={c.risk} />
              </div>
            ))}
          </div>
        </div>

        {/* Activity timeline */}
        <div className="card">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-800">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Recent Activity</h3>
          </div>
          <div className="px-5 py-3 space-y-0">
            {activityFeed.map((a, i) => (
              <div key={a.id} className="flex gap-4 pb-4">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-sm flex-shrink-0">{a.icon}</div>
                  {i < activityFeed.length-1 && <div className="w-px flex-1 bg-gray-100 dark:bg-gray-800 mt-1"></div>}
                </div>
                <div className="flex-1 min-w-0 pt-1">
                  <p className="text-sm text-gray-800 dark:text-gray-200 font-medium">{a.text}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{a.sub}</p>
                  <p className="text-xs text-gray-300 dark:text-gray-600 mt-0.5">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
