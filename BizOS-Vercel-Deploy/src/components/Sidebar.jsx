import { useApp } from '../context/AppContext'
import { LayoutDashboard, CalendarDays, Users, Briefcase, FileText, Inbox, BarChart3, Settings, Zap, ChevronLeft, ChevronRight } from 'lucide-react'

const nav = [
  { id:'dashboard', label:'Dashboard', icon:LayoutDashboard },
  { id:'meetings', label:'Meetings', icon:CalendarDays },
  { id:'clients', label:'Clients', icon:Users },
  { id:'crm', label:'CRM', icon:Briefcase },
  { id:'contracts', label:'Contracts', icon:FileText },
  { id:'inbox', label:'Inbox', icon:Inbox, badge:2 },
  { id:'analytics', label:'Analytics', icon:BarChart3 },
  { id:'settings', label:'Settings', icon:Settings },
]

export default function Sidebar() {
  const { page, setPage, sidebarOpen, setSidebarOpen } = useApp()

  return (
    <aside className={`${sidebarOpen ? 'w-56' : 'w-16'} flex-shrink-0 h-screen bg-white dark:bg-[#0f1117] border-r border-gray-100 dark:border-gray-800 flex flex-col transition-all duration-300 relative`}>
      {/* Logo */}
      <div className="h-14 flex items-center px-4 border-b border-gray-100 dark:border-gray-800 gap-3">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0">
          <Zap size={16} className="text-white" />
        </div>
        {sidebarOpen && <span className="font-display italic text-lg text-gray-900 dark:text-white">AI Business OS</span>}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {nav.map(({ id, label, icon:Icon, badge }) => (
          <button
            key={id}
            onClick={() => setPage(id)}
            className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-lg text-sm font-medium transition-colors ${
              page === id
                ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100'
            }`}
          >
            <Icon size={18} className="flex-shrink-0" />
            {sidebarOpen && (
              <>
                <span className="flex-1 text-left">{label}</span>
                {badge && <span className="bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-400 text-xs font-medium px-1.5 py-0.5 rounded-full">{badge}</span>}
              </>
            )}
          </button>
        ))}
      </nav>

      {/* User */}
      {sidebarOpen && (
        <div className="p-3 border-t border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer">
            <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">AR</div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">Arjun Rao</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Agency plan</p>
            </div>
          </div>
        </div>
      )}

      {/* Collapse button */}
      <button
        onClick={() => setSidebarOpen(o => !o)}
        className="absolute -right-3 top-20 w-6 h-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full flex items-center justify-center shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors z-10"
      >
        {sidebarOpen ? <ChevronLeft size={12} /> : <ChevronRight size={12} />}
      </button>
    </aside>
  )
}
