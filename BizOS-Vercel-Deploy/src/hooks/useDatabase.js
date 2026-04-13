import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import * as mock from '../data/mockData'

// ── Generic hook ─────────────────────────────────────────────────
function useTable(table, mockData, orderCol = 'created_at') {
  const { user } = useAuth()
  const [data, setData] = useState(mockData)
  const [loading, setLoading] = useState(false)

  const fetch = useCallback(async () => {
    if (!user) return
    setLoading(true)
    const { data: rows, error } = await supabase
      .from(table)
      .select('*')
      .eq('user_id', user.id)
      .order(orderCol, { ascending: false })
    if (!error && rows?.length) setData(rows)
    setLoading(false)
  }, [user, table, orderCol])

  useEffect(() => { fetch() }, [fetch])

  const insert = async (row) => {
    if (!user) return
    const { data: newRow, error } = await supabase
      .from(table)
      .insert({ ...row, user_id: user.id })
      .select()
      .single()
    if (!error) { setData(prev => [newRow, ...prev]); return newRow }
  }

  const update = async (id, updates) => {
    if (!user) return
    const { error } = await supabase.from(table).update(updates).eq('id', id).eq('user_id', user.id)
    if (!error) setData(prev => prev.map(r => r.id === id ? { ...r, ...updates } : r))
  }

  const remove = async (id) => {
    if (!user) return
    const { error } = await supabase.from(table).delete().eq('id', id).eq('user_id', user.id)
    if (!error) setData(prev => prev.filter(r => r.id !== id))
  }

  return { data, setData, loading, refetch: fetch, insert, update, remove }
}

// ── Public hooks ─────────────────────────────────────────────────
export const useMeetings   = () => useTable('meetings', mock.meetings, 'created_at')
export const useClients    = () => useTable('clients', mock.clients, 'name')
export const useDeals      = () => useTable('deals', mock.deals, 'created_at')
export const useContracts  = () => useTable('contracts', mock.contracts, 'created_at')
export const useEmails     = () => useTable('emails', mock.emails, 'created_at')
export const useTasks      = () => useTable('tasks', mock.tasks, 'due')

// ── Profile ───────────────────────────────────────────────────────
export function useProfile() {
  const { user } = useAuth()
  const [profile, setProfile] = useState(null)

  useEffect(() => {
    if (!user) return
    supabase.from('profiles').select('*').eq('id', user.id).single()
      .then(({ data }) => { if (data) setProfile(data) })
  }, [user])

  const updateProfile = async (updates) => {
    if (!user) return
    const { error } = await supabase.from('profiles').upsert({ id: user.id, ...updates })
    if (!error) setProfile(prev => ({ ...prev, ...updates }))
  }

  return {
    profile,
    fullName: profile?.full_name || user?.user_metadata?.full_name || 'User',
    email: user?.email || '',
    updateProfile
  }
}

// ── Relevance AI caller ───────────────────────────────────────────
export async function callRelevanceAI(agentId, params) {
  const projectId = import.meta.env.VITE_RELEVANCE_PROJECT_ID
  const apiKey    = import.meta.env.VITE_RELEVANCE_API_KEY
  const region    = import.meta.env.VITE_RELEVANCE_REGION || 'ap-southeast-2'

  if (!projectId || !apiKey || projectId === 'YOUR_PROJECT_ID') {
    return simulateAI(agentId, params)
  }

  try {
    const res = await fetch(
      `https://api-${region}.stack.tryrelevance.com/latest/studios/${agentId}/trigger_limited`,
      {
        method: 'POST',
        headers: {
          'Authorization': `${projectId}:${apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ params })
      }
    )
    const json = await res.json()
    return json?.output?.answer || json?.output || 'Done.'
  } catch {
    return simulateAI(agentId, params)
  }
}

function simulateAI(agentId, params) {
  const q = (params.transcript || params.message || params.text || '').toLowerCase()
  if (q.includes('transcript') || agentId?.includes('meeting')) {
    return `**Action Items Extracted:**\n\n1. Prepare Q3 report — James T. — by Friday\n2. Review contract draft — You — by Wednesday\n3. Follow up on payment — Sarah K. — this week\n4. Schedule check-in with client — Sarah K. — next week\n\n**Follow-up email drafted and ready to send.**`
  }
  if (q.includes('contract') || agentId?.includes('contract')) {
    return `**Risk Score: 68/100 — Medium-High**\n\n⚠ Unlimited liability clause (Clause 8.3) — recommend capping at 12-month fee value.\n⚠ IP ownership includes pre-existing tools — carve out explicitly.\n📋 Auto-renewal 90-day notice — set a calendar reminder.`
  }
  if (q.includes('churn') || q.includes('health') || agentId?.includes('health')) {
    return `**Client Risk Summary:**\n\nZenith Digital (38/100) — At risk. Negative email tone for 6 days, invoice 14 days overdue.\nBlueSky Inc (47/100) — Watch. Response time increasing.\n\n**Recommended action:** Schedule calls with both clients this week.`
  }
  return `I've analysed your request. Your platform is running well — 142 meetings processed, average client health 74/100, 31 contracts reviewed. What would you like to dig into?`
}
