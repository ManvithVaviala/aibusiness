import { useState } from 'react'
import { emails } from '../data/mockData'
import { Zap, Send, Reply, Trash2, Star, Globe, RefreshCw } from 'lucide-react'

const LANGUAGES = ['English','Hindi','Spanish','French','German','Japanese','Arabic']

const aiReplies = [
  'Thank you for your message. I\'ll review the details and get back to you shortly.',
  'Hi, thanks for reaching out! I\'ve noted your request and will follow up within 24 hours.',
  'Appreciated — I\'ll loop in the relevant team members and coordinate a response.',
]

export default function Inbox() {
  const [selected, setSelected] = useState(emails[0])
  const [emailList, setEmailList] = useState(emails)
  const [showCompose, setShowCompose] = useState(false)
  const [summarizing, setSummarizing] = useState(false)
  const [summary, setSummary] = useState('')
  const [aiReply, setAiReply] = useState('')
  const [translateLang, setTranslateLang] = useState('Hindi')
  const [translated, setTranslated] = useState('')
  const [composeBody, setComposeBody] = useState('')

  const markRead = (id) => setEmailList(el => el.map(e => e.id === id ? {...e, read:true} : e))

  const selectEmail = (email) => {
    setSelected(email)
    markRead(email.id)
    setSummary(''); setAiReply(''); setTranslated('')
  }

  const summarize = () => {
    setSummarizing(true)
    setTimeout(() => {
      setSummary(`AI Summary: ${selected.from} is writing about "${selected.subject}". Key point: ${selected.preview.slice(0,80)}... Action required: Review and respond.`)
      setSummarizing(false)
    }, 1200)
  }

  const getReply = () => setAiReply(aiReplies[Math.floor(Math.random()*aiReplies.length)])

  const translate = () => {
    setTranslated(translateLang === 'Hindi'
      ? 'यह ईमेल अनुवाद का एक नमूना है। मूल सामग्री हिंदी में परिवर्तित की गई है।'
      : `[${translateLang} translation] This is a simulated translation of: "${selected.preview.slice(0,60)}..."`)
  }

  const LABEL_COLORS = { client:'bg-blue-50 dark:bg-blue-900/20 text-blue-600', billing:'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600', urgent:'bg-red-50 dark:bg-red-900/20 text-red-600', internal:'bg-gray-100 dark:bg-gray-800 text-gray-600' }

  return (
    <div className="p-6 animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Inbox</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{emailList.filter(e=>!e.read).length} unread messages</p>
        </div>
        <button onClick={() => setShowCompose(true)} className="btn-primary"><Send size={14}/> Compose</button>
      </div>

      <div className="card overflow-hidden flex" style={{height:'calc(100vh - 220px)'}}>
        {/* Email list */}
        <div className="w-80 flex-shrink-0 border-r border-gray-100 dark:border-gray-800 overflow-y-auto">
          {emailList.map(e => (
            <div key={e.id} onClick={() => selectEmail(e)}
              className={`flex items-start gap-3 px-4 py-3.5 border-b border-gray-50 dark:border-gray-800/50 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors ${selected?.id===e.id?'bg-indigo-50 dark:bg-indigo-900/20':''} ${!e.read?'bg-white dark:bg-gray-900':''}`}>
              <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${!e.read?'bg-indigo-600 text-white':'bg-gray-200 dark:bg-gray-700 text-gray-500'}`}>{e.avatar}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline justify-between gap-1">
                  <p className={`text-sm truncate ${!e.read?'font-semibold text-gray-900 dark:text-white':'font-medium text-gray-700 dark:text-gray-300'}`}>{e.from}</p>
                  <span className="text-xs text-gray-400 flex-shrink-0">{e.time}</span>
                </div>
                <p className={`text-xs truncate mt-0.5 ${!e.read?'text-gray-800 dark:text-gray-200':'text-gray-500'}`}>{e.subject}</p>
                <p className="text-xs text-gray-400 truncate mt-0.5">{e.preview}</p>
                {e.label && <span className={`inline-flex items-center mt-1 px-1.5 py-0.5 rounded text-xs font-medium ${LABEL_COLORS[e.label]}`}>{e.label}</span>}
              </div>
            </div>
          ))}
        </div>

        {/* Email detail */}
        {selected && (
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Email header */}
            <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-800">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-base font-semibold text-gray-900 dark:text-white">{selected.subject}</h3>
                <div className="flex items-center gap-1">
                  <button className="w-8 h-8 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center justify-center text-gray-400"><Star size={15}/></button>
                  <button className="w-8 h-8 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center justify-center text-gray-400"><Trash2 size={15}/></button>
                  <button className="w-8 h-8 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center justify-center text-gray-400"><Reply size={15}/></button>
                </div>
              </div>
              <p className="text-sm text-gray-500">From: <span className="font-medium text-gray-700 dark:text-gray-300">{selected.from}</span> &lt;{selected.email}&gt;</p>
              <p className="text-xs text-gray-400 mt-0.5">{selected.time}</p>
            </div>

            {/* Email body */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                Hi Arjun,<br/><br/>
                {selected.preview}<br/><br/>
                Please let me know your thoughts and when you're available to discuss further.<br/><br/>
                Best regards,<br/>{selected.from}
              </p>

              {/* AI Summary */}
              {summary && (
                <div className="mt-4 p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg border border-indigo-100 dark:border-indigo-800">
                  <p className="text-xs font-semibold text-indigo-700 dark:text-indigo-400 mb-1 flex items-center gap-1"><Zap size={11}/> AI Summary</p>
                  <p className="text-sm text-indigo-800 dark:text-indigo-200">{summary}</p>
                </div>
              )}

              {/* AI Reply */}
              {aiReply && (
                <div className="mt-3 p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg border border-emerald-100 dark:border-emerald-800">
                  <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 mb-1">Suggested Reply</p>
                  <p className="text-sm text-emerald-800 dark:text-emerald-200">{aiReply}</p>
                  <button className="mt-2 text-xs font-medium text-emerald-700 dark:text-emerald-400 hover:underline">Use this reply →</button>
                </div>
              )}

              {/* Translation */}
              {translated && (
                <div className="mt-3 p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-100 dark:border-amber-800">
                  <p className="text-xs font-semibold text-amber-700 dark:text-amber-400 mb-1 flex items-center gap-1"><Globe size={11}/> Translated ({translateLang})</p>
                  <p className="text-sm text-amber-800 dark:text-amber-200">{translated}</p>
                </div>
              )}
            </div>

            {/* AI tools bar */}
            <div className="px-6 py-3 border-t border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50">
              <div className="flex items-center gap-2 flex-wrap">
                <button onClick={summarize} className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 text-xs font-medium rounded-lg hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors">
                  {summarizing ? <><RefreshCw size={11} className="animate-spin"/> Summarizing…</> : <><Zap size={11}/> AI Summary</>}
                </button>
                <button onClick={getReply} className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs font-medium rounded-lg hover:bg-emerald-100 transition-colors">
                  <Reply size={11}/> AI Reply
                </button>
                <div className="flex items-center gap-1">
                  <Globe size={11} className="text-gray-400"/>
                  <select value={translateLang} onChange={e=>setTranslateLang(e.target.value)}
                    className="text-xs bg-gray-100 dark:bg-gray-700 border-none rounded px-1.5 py-1 text-gray-600 dark:text-gray-300 focus:outline-none">
                    {LANGUAGES.map(l => <option key={l}>{l}</option>)}
                  </select>
                  <button onClick={translate} className="px-2 py-1 bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-xs font-medium rounded-lg hover:bg-amber-100 transition-colors">Translate</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Compose modal */}
      {showCompose && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-end justify-end p-6 z-50 animate-fade-in">
          <div className="bg-white dark:bg-[#161b27] rounded-2xl shadow-modal w-[480px] overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-700">
              <span className="text-sm font-semibold text-gray-900 dark:text-white">New Email</span>
              <button onClick={() => setShowCompose(false)} className="text-gray-400 hover:text-gray-600 text-lg leading-none">×</button>
            </div>
            <div className="p-5 space-y-3">
              <input placeholder="To: email@example.com" className="w-full px-3 py-2 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-gray-100 placeholder-gray-400"/>
              <input placeholder="Subject" className="w-full px-3 py-2 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-gray-100 placeholder-gray-400"/>
              <div className="flex gap-2 flex-wrap">
                {['Follow-up','Client retention','Task reminder'].map(t => (
                  <button key={t} onClick={() => setComposeBody(`Template: ${t}\n\nHi [Name],\n\nI wanted to follow up on our recent conversation...\n\nBest,\nArjun`)}
                    className="text-xs px-2 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-md hover:bg-indigo-100 transition-colors">{t}</button>
                ))}
              </div>
              <textarea value={composeBody} onChange={e=>setComposeBody(e.target.value)} rows={6} placeholder="Write your message…"
                className="w-full px-3 py-2 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-gray-100 placeholder-gray-400 resize-none"/>
              <div className="flex gap-2">
                <button className="btn-primary flex-1 justify-center"><Send size={13}/> Send</button>
                <button onClick={() => setShowCompose(false)} className="btn-secondary flex-1 justify-center">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
