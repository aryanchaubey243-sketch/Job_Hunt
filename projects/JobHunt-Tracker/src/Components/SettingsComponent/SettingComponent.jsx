import React from 'react'
import { Moon, Sun } from 'lucide-react'

const SettingComponent = () => {
  return (
    <div className="flex-1 h-full overflow-y-auto px-8 py-6 flex flex-col items-center justify-center">
      <div className="w-full max-w-2xl">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Settings
        </h1>
        <p className="mt-1 text-sm font-semibold text-slate-700">
          Customize how JobHunt looks on this device.
        </p>

        <div className="mt-6 rounded-xl border border-slate-900/25 bg-black/5 p-6">
          <h2 className="text-base font-semibold text-slate-900">
            Appearance
          </h2>
          <p className="mt-1 text-xs font-semibold text-slate-700">
            Pick a theme for your workspace.
          </p>

          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-900/25 px-3.5 py-2 text-xs font-semibold text-slate-900 transition-colors hover:bg-black/10"
            >
              <Moon className="h-4 w-4" />
              <span>Dark</span>
            </button>

            <button
              type="button"
              className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-900/25 px-3.5 py-2 text-xs font-semibold text-slate-900 transition-colors hover:bg-black/10"
            >
              <Sun className="h-4 w-4" />
              <span>Light</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SettingComponent
