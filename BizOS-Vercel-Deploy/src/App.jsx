import { AppProvider, useApp } from './context/AppContext'
import { AuthProvider, useAuth } from './context/AuthContext'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import AuthPage from './pages/Auth'
import Dashboard from './pages/Dashboard'
import Meetings from './pages/Meetings'
import Clients from './pages/Clients'
import CRM from './pages/CRM'
import Contracts from './pages/Contracts'
import Inbox from './pages/Inbox'
import Analytics from './pages/Analytics'
import Settings from './pages/Settings'

function PageRouter() {
  const { page } = useApp()
  const pages = {
    dashboard: <Dashboard />,
    meetings: <Meetings />,
    clients: <Clients />,
    crm: <CRM />,
    contracts: <Contracts />,
    inbox: <Inbox />,
    analytics: <Analytics />,
    settings: <Settings />,
  }
  return pages[page] || <Dashboard />
}

function AppShell() {
  const { user, loading } = useAuth()
  const { notifOpen, setNotifOpen } = useApp()

  if (loading) return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0f1117] flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center animate-pulse">
          <span className="text-white text-lg font-bold">⚡</span>
        </div>
        <div className="w-5 h-5 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
      </div>
    </div>
  )

  if (!user) return <AuthPage />

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-[#0f1117]"
      onClick={() => notifOpen && setNotifOpen(false)}>
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Topbar />
        <main className="flex-1 overflow-y-auto">
          <PageRouter />
        </main>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <AppShell />
      </AppProvider>
    </AuthProvider>
  )
}
