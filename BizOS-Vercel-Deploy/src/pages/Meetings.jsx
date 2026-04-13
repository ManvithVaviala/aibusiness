import { useState } from 'react'
import { meetings } from '../data/mockData'
import { Video, Zap, Check, Mail, Clock, Calendar, ChevronRight } from 'lucide-react'

const TRANSCRIPT = `Sarah: Thanks everyone for joining. Let me start with the Q3 numbers.
James: Sure, revenue was up 18% quarter on quarter.
Sarah: Great. James, can you prepare the full Q3 report by Friday?
You: I'll review the contract draft and send it to Sarah by Wednesday.
James: Also, someone needs to follow up with the Nexus team about their delayed payment.
Sarah: I can handle that. Let's also schedule a check-in call with Acme Corp next week.`

const extractedTasks = [
  { id:1, task:'Prepare Q3 revenue report', owner:'James T.', deadline:'Friday, Dec 22', done:false },
  { id:2, task:'Review contract draft and send to Sarah', owner:'You', deadline:'Wednesday, Dec 20', done:false },
  { id:3, task:'Follow up with Nexus re: delayed payment', owner:'Sarah K.', deadline:'This week', done:false },
  { id:4, task:'Schedule check-in call with Acme Corp', owner:'Sarah K.', deadline:'Next week', done:false },
]

const followUpEmail = `Subject: Q3 Strategy Review — Action Items & Next Steps

Hi team,

Thanks for a productive meeting today. Here's a summary of our key action items:

1. James T. → Q3 revenue report by Friday Dec 22
2. You → Contract draft review, send to Sarah by Dec 20
3. Sarah K. → Follow up with Nexus on payment
4. Sarah K. → Schedule Acme Corp check-in for next week

Please confirm receipt and let me know if you have any questions.

Best,
Arjun`

export default function Meetings() {
  const [transcript, setTranscript] = useState('')
  const [analyzed, setAnalyzed] = useState(false)
  const [analyzing, setAnalyzing] = useState(false)
  const [checkedTasks, setCheckedTasks] = useState([])
  const [activeTab, setActiveTab] = useState('upcoming')

  const analyze = () => {
    if (!transcript.trim()) return
    setAnalyzing(true)
    setTimeout(() => { setAnalyzing(false); setAnalyzed(true) }, 1800)
  }

  const loadSample = () => setTranscript(TRANSCRIPT)
  const toggleTask = id => setCheckedTasks(p => p.includes(id) ? p.filter(x=>x!==id) : [...p, id])

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Meetings</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Schedule, analyze, and track all your meetings</p>
        </div>
        <button className="btn-primary">+ Schedule Meeting</button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-gray-100 dark:bg-gray-800 rounded-lg w-fit">
        {['upcoming','analyzer'].map(t => (
          <button key={t} onClick={() => setActiveTab(t)}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors capitalize ${activeTab===t?'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm':'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}>
            {t === 'analyzer' ? 'AI Analyzer' : 'Upcoming'}
          </button>
        ))}
      </div>

      {activeTab === 'upcoming' && (
        <div className="space-y-4">
          {meetings.map(m => (
            <div key={m.id} className="card p-4 flex items-center gap-4 hover:shadow-card-hover transition-shadow">
              <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                <Calendar size={22} className="text-indigo-600 dark:text-indigo-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">{m.title}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{m.client} · {m.date} at {m.time} · {m.duration}</p>
                    <p className="text-xs text-gray-400">Attendees: {m.attendees.join(', ')}</p>
                  </div>
                  <span className="badge-blue flex-shrink-0">{m.platform}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button className="btn-secondary text-xs py-1.5 px-3"><Clock size={12}/> Remind</button>
                <button className="btn-primary text-xs py-1.5 px-3"><Video size={12}/> Join</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'analyzer' && (
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Input */}
          <div className="space-y-4">
            <div className="card p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Paste Meeting Transcript</h3>
                <button onClick={loadSample} className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline">Load sample</button>
              </div>
              <textarea
                value={transcript}
                onChange={e => setTranscript(e.target.value)}
                rows={12}
                placeholder="Paste your meeting transcript here…"
                className="w-full px-3 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-800 dark:text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none font-mono"
              />
              <button
                onClick={analyze}
                disabled={!transcript.trim() || analyzing}
                className="mt-3 w-full flex items-center justify-center gap-2 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg transition-colors"
              >
                {analyzing ? (
                  <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> Analyzing…</>
                ) : (
                  <><Zap size={14}/> Analyze Meeting</>
                )}
              </button>
            </div>
          </div>

          {/* Output */}
          <div className="space-y-4">
            {analyzed ? (
              <>
                {/* Tasks */}
                <div className="card p-5">
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                    <Check size={16} className="text-indigo-600" /> Extracted Action Items
                  </h3>
                  <div className="space-y-2">
                    {extractedTasks.map(t => (
                      <div key={t.id} onClick={() => toggleTask(t.id)} className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg cursor-pointer group">
                        <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center mt-0.5 flex-shrink-0 transition-colors ${checkedTasks.includes(t.id)?'bg-indigo-600 border-indigo-600':'border-gray-300 dark:border-gray-600'}`}>
                          {checkedTasks.includes(t.id) && <Check size={10} className="text-white"/>}
                        </div>
                        <div className="flex-1">
                          <p className={`text-sm font-medium ${checkedTasks.includes(t.id)?'line-through text-gray-400':'text-gray-800 dark:text-gray-200'}`}>{t.task}</p>
                          <div className="flex items-center gap-3 mt-1">
                            <span className="text-xs text-gray-400">👤 {t.owner}</span>
                            <span className="text-xs text-gray-400">📅 {t.deadline}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Follow-up email */}
                <div className="card p-5">
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                    <Mail size={16} className="text-indigo-600"/> Generated Follow-up Email
                  </h3>
                  <pre className="text-xs text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-800 rounded-lg p-3 whitespace-pre-wrap font-mono leading-relaxed">{followUpEmail}</pre>
                  <div className="flex gap-2 mt-3">
                    <button className="btn-primary text-xs py-1.5 flex-1 justify-center"><Mail size={12}/> Send Email</button>
                    <button className="btn-secondary text-xs py-1.5 flex-1 justify-center">Copy</button>
                  </div>
                </div>
              </>
            ) : (
              <div className="card p-10 flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 bg-indigo-50 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center mb-4">
                  <Zap size={28} className="text-indigo-400" />
                </div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">AI Meeting Analyzer</p>
                <p className="text-xs text-gray-400">Paste a transcript and click Analyze to extract tasks, owners, deadlines, and generate a follow-up email.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
