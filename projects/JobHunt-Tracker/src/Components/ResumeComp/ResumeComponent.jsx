import React from 'react'
import { FileText } from 'lucide-react'

const ResumeComponent = () => {
  return (
    <div className="flex-1 h-full overflow-y-auto px-8 py-6">
      <div className="max-w-5xl">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Resume
        </h1>
        <p className="mt-1 text-sm font-bold text-slate-700">
          Keep resume versions handy while you work. Files stay in this tab until you reload.
        </p>

        <div className="mt-6 flex flex-col items-center justify-center rounded-xl border border-slate-900/25 bg-black/5 px-6 py-12 text-center">
          <FileText className="h-6 w-6 text-slate-800" strokeWidth={1.75} />

          <h2 className="mt-3 text-sm font-semibold text-slate-900">
            Choose a PDF resume
          </h2>
          <p className="mt-1 text-xs text-slate-700">
            Add a file from your device
          </p>

          <div className="mt-4">
            <input
              type="file"
              accept=".pdf"
              className="text-xs text-slate-800 file:mr-2 file:cursor-pointer file:rounded file:border file:border-slate-500 file:bg-gray-600 file:px-2.5 file:py-1 file:text-xs file:font-medium file:text-slate-900 hover:file:bg-slate-300"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResumeComponent
