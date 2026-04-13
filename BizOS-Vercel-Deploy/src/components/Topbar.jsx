import { useApp } from '../context/AppContext'
import { Search, Bell, Sun, Moon, ChevronDown } from 'lucide-react'
import { useState } from 'react'

const pageNames = {
  dashboard:'Dashboard', meetings:'Meetings', clients:'Clients',
  crm:'CRM', contracts:'Contracts', inbox:'Inbox', analytics:'Analytics', settings:'Settings'
}

const notifs = [
  { id:1, text:'Orion Ltd health score dropped to 38', time:'14m', color:'red' },
  { id:2, text:'Contract risk flagged — Service Agreement v2', time:'1h', color:'amber' },
  { id:3, text:'Meeting processed — Q3 Strategy Review', time:'2h', color:'indigo' },
]

export default function Topbar() {
  const { page, dark, toggleDark, notifOpen, setNotifOpen } = useApp()
  const [search, setSearch] = useState('')

  return (
    <header className="h-14 flex items-center justify-between px-6 bg-white dark:bg-[#0f1117] border-b border-gray-100 dark:border-gray-800 gap-4 flex-shrink-0 relative">
      <h1 className="font-display italic text-lg text-gray-900 dark:text-white hidden sm:block">
        {pageNames[page] || page}
      </h1>

      <div className="flex items-center gap-3 ml-auto">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search…"
            className="w-56 pl-9 pr-3 py-1.5 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>

        {/* Dark toggle */}
        <button onClick={toggleDark} className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          {dark ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setNotifOpen(o => !o)}
            className="relative w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <Bell size={16} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {notifOpen && (
            <div className="absolute right-0 top-10 w-80 bg-white dark:bg-[#161b27] border border-gray-100 dark:border-gray-700 rounded-xl shadow-modal z-50 animate-fade-in">
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-700">
                <span className="text-sm font-semibold text-gray-900 dark:text-white">Notifications</span>
                <span className="text-xs text-indigo-600 cursor-pointer hover:underline">Mark all read</span>
              </div>
              <div className="divide-y divide-gray-50 dark:divide-gray-800">
                {notifs.map(n => (
                  <div key={n.id} className="flex items-start gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer">
                    <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${n.color==='red'?'bg-red-500':n.color==='amber'?'bg-amber-500':'bg-indigo-500'}`}></div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-800 dark:text-gray-200">{n.text}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{n.time} ago</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-4 py-2.5 border-t border-gray-100 dark:border-gray-700">
                <span className="text-xs text-indigo-600 cursor-pointer hover:underline">View all notifications</span>
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <button className="flex items-center gap-2 px-2 py-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          <div className="w-7 h-7 bg-indigo-600 rounded-full flex items-center justify-center text-white text-xs font-bold">AR</div>
          <ChevronDown size={14} className="text-gray-400 hidden sm:block" />
        </button>
      </div>
    </header>
  )
}
