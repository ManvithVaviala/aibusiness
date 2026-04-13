import { useState } from 'react'
import { contracts } from '../data/mockData'
import { Upload, Zap, AlertTriangle, CheckCircle, ChevronRight, FileText } from 'lucide-react'

export default function Contracts() {
  const [selected, setSelected] = useState(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [analyzed, setAnalyzed] = useState(false)
  const [dragging, setDragging] = useState(false)

  const analyze = (contract) => {
    setSelected(contract)
    setAnalyzed(false)
    setAnalyzing(true)
    setTimeout(() => { setAnalyzing(false); setAnalyzed(true) }, 2000)
  }

  const handleDrop = e => {
    e.preventDefault(); setDragging(false)
    analyze(contracts[0])
  }

  const RiskColor = (r) => r === 'High' ? 'text-red-600 bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800' : r === 'Medium' ? 'text-amber-600 bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800' : 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800'

  return (
    <div className="p-6 animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Contract Analyzer</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">AI-powered contract risk detection</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left: upload + list */}
        <div className="space-y-4">
          {/* Upload */}
          <div
            className={`border-2 border-dashed rounded-xl p-6 text-center transition-colors cursor-pointer ${dragging?'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20':'border-gray-200 dark:border-gray-700 hover:border-indigo-400 hover:bg-gray-50 dark:hover:bg-gray-800/50'}`}
            onDragOver={e=>{e.preventDefault();setDragging(true)}}
            onDragLeave={()=>setDragging(false)}
            onDrop={handleDrop}
            onClick={() => analyze(contracts[0])}
          >
            <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Upload size={22} className="text-indigo-500"/>
            </div>
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Drop contract here</p>
            <p className="text-xs text-gray-400 mt-1">PDF or DOCX · Click to simulate upload</p>
            <button className="mt-3 btn-primary text-xs py-1.5 mx-auto">
              <Zap size={12}/> Analyze Contract
            </button>
          </div>

          {/* Previous */}
          <div className="card">
            <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
              <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">Previous Contracts</p>
            </div>
            <div className="divide-y divide-gray-50 dark:divide-gray-800">
              {contracts.map(c => (
                <div key={c.id} onClick={() => analyze(c)}
                  className={`flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors ${selected?.id===c.id?'bg-indigo-50 dark:bg-indigo-900/20':''}`}>
                  <FileText size={16} className={`flex-shrink-0 ${c.riskLevel==='High'?'text-red-500':c.riskLevel==='Medium'?'text-amber-500':'text-emerald-500'}`}/>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-gray-800 dark:text-gray-200 truncate">{c.name}</p>
                    <p className="text-xs text-gray-400">{c.client} · {c.date}</p>
                  </div>
                  <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${c.riskLevel==='High'?'bg-red-50 dark:bg-red-900/20 text-red-600':c.riskLevel==='Medium'?'bg-amber-50 dark:bg-amber-900/20 text-amber-600':'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600'}`}>{c.risk}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: analysis output */}
        <div className="lg:col-span-2">
          {analyzing && (
            <div className="card p-12 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 border-4 border-indigo-100 dark:border-indigo-900 border-t-indigo-600 rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Analyzing contract with AI…</p>
              <p className="text-xs text-gray-400 mt-1">Detecting clauses, risk factors, and generating suggestions</p>
            </div>
          )}

          {analyzed && selected && !analyzing && (
            <div className="space-y-4 animate-slide-up">
              {/* Risk score */}
              <div className={`card p-5 border-l-4 ${selected.riskLevel==='High'?'border-l-red-500':selected.riskLevel==='Medium'?'border-l-amber-500':'border-l-emerald-500'}`}>
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-base font-semibold text-gray-900 dark:text-white">{selected.name}</h3>
                    <p className="text-sm text-gray-400 mt-0.5">{selected.client} · {selected.date} · {selected.size}</p>
                  </div>
                  <div className="text-right">
                    <div className={`text-3xl font-bold ${selected.riskLevel==='High'?'text-red-600':selected.riskLevel==='Medium'?'text-amber-600':'text-emerald-600'}`}>{selected.risk}</div>
                    <p className="text-xs text-gray-400">Risk Score</p>
                  </div>
                </div>
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                    <span>Overall risk</span>
                    <span>{selected.riskLevel}</span>
                  </div>
                  <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full transition-all ${selected.riskLevel==='High'?'bg-red-500':selected.riskLevel==='Medium'?'bg-amber-500':'bg-emerald-500'}`} style={{width:`${selected.risk}%`}}></div>
                  </div>
                </div>
              </div>

              {/* Risky clauses */}
              <div className="card p-5">
                <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <AlertTriangle size={16} className="text-amber-500"/> Flagged Clauses
                </h4>
                <div className="space-y-2">
                  {selected.clauses.map((c, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 bg-red-50 dark:bg-red-900/10 rounded-lg border border-red-100 dark:border-red-900/30">
                      <AlertTriangle size={14} className="text-red-500 mt-0.5 flex-shrink-0"/>
                      <p className="text-sm text-gray-700 dark:text-gray-300">{c}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Suggestions */}
              <div className="card p-5">
                <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <CheckCircle size={16} className="text-emerald-500"/> AI Suggestions
                </h4>
                <div className="space-y-2">
                  {selected.suggestions.map((s, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 bg-emerald-50 dark:bg-emerald-900/10 rounded-lg border border-emerald-100 dark:border-emerald-900/30">
                      <CheckCircle size={14} className="text-emerald-500 mt-0.5 flex-shrink-0"/>
                      <p className="text-sm text-gray-700 dark:text-gray-300">{s}</p>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2 mt-4">
                  <button className="btn-primary text-xs py-2 flex-1 justify-center">Download Report</button>
                  <button className="btn-secondary text-xs py-2 flex-1 justify-center">Share with Lawyer</button>
                </div>
              </div>
            </div>
          )}

          {!analyzing && !analyzed && (
            <div className="card p-16 flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 bg-indigo-50 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center mb-4">
                <FileText size={36} className="text-indigo-400"/>
              </div>
              <p className="text-base font-medium text-gray-700 dark:text-gray-300 mb-2">No contract selected</p>
              <p className="text-sm text-gray-400 max-w-xs">Upload a contract or select one from the list to start AI analysis.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
