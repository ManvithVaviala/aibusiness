import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { useAuth } from '../context/AuthContext'
import { useProfile } from '../hooks/useDatabase'
import { Sun, Bell, Shield, CreditCard, Users, Zap, Check, LogOut } from 'lucide-react'

function Toggle({ on, onChange }) {
  return (
    <button onClick={() => onChange(!on)}
      className={`relative flex items-center rounded-full transition-colors flex-shrink-0 ${on ? 'bg-indigo-600' : 'bg-gray-200 dark:bg-gray-700'}`}
      style={{ width: 38, height: 22 }}>
      <span className={`absolute w-4 h-4 bg-white rounded-full shadow transition-transform ${on ? 'translate-x-5' : 'translate-x-1'}`} />
    </button>
  )
}

export default function Settings() {
  const { dark, toggleDark } = useApp()
  const { signOut } = useAuth()
  const { profile, fullName, email, updateProfile } = useProfile()
  const [notifs, setNotifs] = useState({ email: true, slack: true, digest: true, risk: true })
  const [saved, setSaved] = useState(false)
  const [saving, setSaving] = useState(false)
  const [nameVal, setNameVal] = useState('')
  const [company, setCompany] = useState('')

  const save = async () => {
    setSaving(true)
    await updateProfile({ full_name: nameVal || fullName, company: company || profile?.company || '' })
    setSaving(false); setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const integrations = [
    { name: 'HubSpot CRM', desc: 'Sync deals and contacts', connected: true, color: 'bg-orange-50 dark:bg-orange-900/20 text-orange-600' },
    { name: 'Google Meet', desc: 'Join meeting + calendar sync', connected: true, color: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600' },
    { name: 'Slack', desc: 'Alerts and meeting summaries', connected: true, color: 'bg-purple-50 dark:bg-purple-900/20 text-purple-600' },
    { name: 'Gmail', desc: 'Unified inbox + tracking', connected: true, color: 'bg-red-50 dark:bg-red-900/20 text-red-600' },
    { name: 'Notion', desc: 'Task delivery destination', connected: false, color: 'bg-gray-100 dark:bg-gray-800 text-gray-600' },
    { name: 'Jira', desc: 'Engineering task delivery', connected: false, color: 'bg-blue-50 dark:bg-blue-900/20 text-blue-700' },
    { name: 'Relevance AI', desc: 'AI agent backend', connected: false, color: 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600' },
    { name: 'Stripe', desc: 'Billing and payments', connected: false, color: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600' },
  ]

  return (
    <div className="p-6 animate-fade-in">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Settings</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Manage workspace and preferences</p>
      </div>
      <div className="grid lg:grid-cols-4 gap-6">
        <div className="card p-3 h-fit space-y-0.5">
          {[['Profile', Users], ['Appearance', Sun], ['Notifications', Bell], ['Integrations', Zap], ['Billing', CreditCard], ['Security', Shield]].map(([l, I]) => (
            <button key={l} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100 transition-colors">
              <I size={15} /> {l}
            </button>
          ))}
          <div className="pt-2 border-t border-gray-100 dark:border-gray-800 mt-2">
            <button onClick={signOut} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
              <LogOut size={15} /> Sign out
            </button>
          </div>
        </div>
        <div className="lg:col-span-3 space-y-5">
          <div className="card p-5">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2"><Users size={15} /> Profile</h3>
            <div className="flex items-center gap-4 mb-5">
              <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white text-xl font-bold">
                {fullName.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{fullName}</p>
                <p className="text-xs text-gray-400">{email}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Full name</label>
                <input value={nameVal || fullName} onChange={e => setNameVal(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-gray-100" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Email</label>
                <input value={email} readOnly className="w-full px-3 py-2 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-400 cursor-not-allowed" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Company</label>
                <input value={company || profile?.company || ''} onChange={e => setCompany(e.target.value)}
                  placeholder="Your company"
                  className="w-full px-3 py-2 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-gray-100 placeholder-gray-400" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Plan</label>
                <input value="Agency · $149/month" readOnly className="w-full px-3 py-2 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-400 cursor-not-allowed" />
              </div>
            </div>
          </div>
          <div className="card p-5">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2"><Sun size={15} /> Appearance</h3>
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Dark mode</p>
                <p className="text-xs text-gray-400">Switch between light and dark theme</p>
              </div>
              <Toggle on={dark} onChange={toggleDark} />
            </div>
          </div>
          <div className="card p-5">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2"><Bell size={15} /> Notifications</h3>
            {[
              { key: 'email', label: 'Email alerts', desc: 'Receive alerts via email' },
              { key: 'slack', label: 'Slack DMs', desc: 'Personal Slack messages' },
              { key: 'digest', label: 'Daily digest', desc: 'Morning summary email at 8am' },
              { key: 'risk', label: 'Risk alerts only', desc: 'Alert when client score drops below 50' },
            ].map(n => (
              <div key={n.key} className="flex items-center justify-between py-3 border-b border-gray-50 dark:border-gray-800 last:border-0">
                <div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{n.label}</p>
                  <p className="text-xs text-gray-400">{n.desc}</p>
                </div>
                <Toggle on={notifs[n.key]} onChange={v => setNotifs(p => ({ ...p, [n.key]: v }))} />
              </div>
            ))}
          </div>
          <div className="card p-5">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2"><Zap size={15} /> Integrations</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {integrations.map(i => (
                <div key={i.name} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0 ${i.color}`}>{i.name[0]}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{i.name}</p>
                    <p className="text-xs text-gray-400 truncate">{i.desc}</p>
                  </div>
                  {i.connected
                    ? <span className="badge-green text-xs flex-shrink-0"><Check size={10} /> On</span>
                    : <button className="text-xs px-2.5 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 rounded-lg font-medium flex-shrink-0">Connect</button>
                  }
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-end">
            <button onClick={save} disabled={saving}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-sm font-medium rounded-lg transition-colors">
              {saving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                : saved ? <><Check size={14} /> Saved!</> : 'Save changes'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
