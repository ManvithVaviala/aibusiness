import { analyticsData, clients, deals } from '../data/mockData'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, AreaChart, Area, Legend } from 'recharts'
import { TrendingUp, Award, BarChart2, Target } from 'lucide-react'

function Card({ title, children, className = '' }) {
  return (
    <div className={`card p-5 ${className}`}>
      <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-4">{title}</h3>
      {children}
    </div>
  )
}

export default function Analytics() {
  const totalRevenue = clients.reduce((s, c) => s + parseInt(c.revenue.replace(/[$,]/g, '')), 0)
  const won = deals.filter(d => d.stage === 'Won').length
  const productivity = Math.round(analyticsData.tasksCompleted.slice(-1)[0].count / analyticsData.tasksCompleted[0].count * 100)

  const customTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null
    return (
      <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-lg p-2.5 shadow-lg text-xs">
        <p className="font-medium text-gray-700 dark:text-gray-300 mb-1">{label}</p>
        {payload.map(p => <p key={p.name} style={{color:p.color}}>{p.name}: {p.value}</p>)}
      </div>
    )
  }

  return (
    <div className="p-6 animate-fade-in">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Analytics</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Business performance overview</p>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label:'Total Revenue', value:`$${(totalRevenue/1000).toFixed(0)}k`, sub:'All clients combined', icon:Award, color:'text-emerald-600', bg:'bg-emerald-50 dark:bg-emerald-900/20' },
          { label:'Deals Won', value:won, sub:`of ${deals.length} total deals`, icon:Target, color:'text-indigo-600', bg:'bg-indigo-50 dark:bg-indigo-900/20' },
          { label:'Pipeline Value', value:'$89k', sub:'Active deals', icon:TrendingUp, color:'text-amber-600', bg:'bg-amber-50 dark:bg-amber-900/20' },
          { label:'Productivity', value:`${productivity}%`, sub:'vs last month', icon:BarChart2, color:'text-blue-600', bg:'bg-blue-50 dark:bg-blue-900/20' },
        ].map(({ label, value, sub, icon:Icon, color, bg }) => (
          <div key={label} className="card p-4">
            <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center mb-3`}>
              <Icon size={18} className={color}/>
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mb-0.5">{value}</p>
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{label}</p>
            <p className="text-xs text-gray-400 mt-0.5">{sub}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {/* Tasks completed */}
        <Card title="Tasks Completed (Weekly)">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={analyticsData.tasksCompleted} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,.05)" vertical={false}/>
              <XAxis dataKey="week" tick={{fontSize:10}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:10}} axisLine={false} tickLine={false}/>
              <Tooltip content={customTooltip}/>
              <Bar dataKey="count" name="Tasks" fill="#6366f1" radius={[5,5,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Pipeline revenue trend */}
        <Card title="Pipeline Revenue Trend">
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={analyticsData.pipeline}>
              <defs>
                <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,.05)" vertical={false}/>
              <XAxis dataKey="month" tick={{fontSize:10}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:10}} axisLine={false} tickLine={false} tickFormatter={v=>`$${v/1000}k`}/>
              <Tooltip content={customTooltip} formatter={v=>`$${(v/1000).toFixed(0)}k`}/>
              <Area type="monotone" dataKey="value" name="Revenue" stroke="#6366f1" strokeWidth={2} fill="url(#grad)"/>
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Client risk trend */}
        <Card title="Client Risk Distribution (Monthly)">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={analyticsData.clientRisk} barSize={16}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,.05)" vertical={false}/>
              <XAxis dataKey="month" tick={{fontSize:10}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:10}} axisLine={false} tickLine={false}/>
              <Tooltip content={customTooltip}/>
              <Legend wrapperStyle={{fontSize:11}}/>
              <Bar dataKey="low" name="Low" fill="#10b981" radius={[4,4,0,0]} stackId="a"/>
              <Bar dataKey="medium" name="Medium" fill="#f59e0b" radius={[0,0,0,0]} stackId="a"/>
              <Bar dataKey="high" name="High" fill="#ef4444" radius={[4,4,0,0]} stackId="a"/>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Client health summary */}
        <Card title="Client Health Summary">
          <div className="space-y-3">
            {clients.map(c => (
              <div key={c.id} className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 ${c.risk==='High'?'bg-red-50 dark:bg-red-900/20 text-red-600':c.risk==='Medium'?'bg-amber-50 dark:bg-amber-900/20 text-amber-600':'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600'}`}>
                  {c.name.split(' ').map(w=>w[0]).join('').slice(0,2)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-gray-700 dark:text-gray-300 truncate">{c.name}</span>
                    <span className={`text-xs font-bold ml-2 ${c.score>70?'text-emerald-600':c.score>50?'text-amber-600':'text-red-600'}`}>{c.score}</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${c.score>70?'bg-emerald-500':c.score>50?'bg-amber-500':'bg-red-500'}`} style={{width:`${c.score}%`}}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
