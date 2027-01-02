import React from 'react'

const ProfileComponent = () => {
  return (
    <div className="flex-1 h-full overflow-y-auto px-8 py-6 flex flex-col items-center justify-center">
      <div className="w-full max-w-2xl">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Profile
        </h1>
        <p className="mt-1 text-sm text-slate-700 font-semibold">
          Manage your personal workspace details.
        </p>

        <div className="mt-6 rounded-xl border border-slate-900/25 bg-black/5 p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-800 text-xs font-semibold text-white">
              PC
            </div>
            <h2 className="text-base font-semibold text-slate-900">
              Personal information
            </h2>
          </div>

          <div className="mt-5">
            <label className="block text-xs font-medium text-slate-800">
              Full name
            </label>
            <input
              type="text"
              defaultValue="Pushpa Chaturvedi"
              className="mt-1.5 w-full rounded-lg border border-slate-900/25 bg-transparent px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-slate-900"
            />
          </div>

          <div className="mt-4">
            <label className="block text-xs font-medium text-slate-800">
              Email
            </label>
            <input
              type="email"
              defaultValue="PC@example.com"
              className="mt-1.5 w-full rounded-lg border border-slate-900/25 bg-transparent px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-slate-900"
            />
          </div>

          <div className="mt-5">
            <button
              type="button"
              className="rounded-lg border border-slate-900/20 bg-slate-900/10 px-4 py-2 text-xs font-medium text-slate-600 hover:bg-violet-400"
            >
              Save changes
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfileComponent
