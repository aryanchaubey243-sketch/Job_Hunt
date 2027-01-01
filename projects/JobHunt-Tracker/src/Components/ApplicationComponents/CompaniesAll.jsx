import React from 'react'
import { MoreHorizontal } from 'lucide-react'

const statusStyles = {
  Shortlisted: {
    badge: 'bg-emerald-950/80 text-emerald-300 border-emerald-700',
    dot: 'bg-emerald-400',
  },
  Pending: {
    badge: 'bg-amber-950/80 text-amber-300 border-amber-700',
    dot: 'bg-amber-400',
  },
  Applied: {
    badge: 'bg-zinc-900/80 text-zinc-200 border-zinc-700',
    dot: 'bg-zinc-400',
  },
  Rejected: {
    badge: 'bg-indigo-950/80 text-indigo-300 border-indigo-700',
    dot: 'bg-indigo-400',
  },
  Offer: {
    badge: 'bg-sky-950/80 text-sky-300 border-sky-700',
    dot: 'bg-sky-400',
  },
}

const CompaniesAll = ({ applications = [] }) => {
  return (
    <div className="flex flex-col divide-y divide-black">
      {applications.map((app) => {
        const currentStatus = statusStyles[app.status] || statusStyles.Applied

        return (
          <div
            key={app.id}
            className="grid grid-cols-[1.2fr_2fr_1fr_1fr_40px] items-center px-5 py-4 text-sm bg-[#6f7785] hover:bg-black/5 transition"
          >
            {/* Company + Initial Badge */}
            <div className="flex items-center gap-3 font-semibold text-black">
              <div className="w-7 h-7 rounded-md bg-zinc-900 text-white border border-black flex items-center justify-center text-xs font-bold shrink-0">
                {app.company.charAt(0)}
              </div>
              <span>{app.company}</span>
            </div>

            {/* Role */}
            <div className="font-medium text-zinc-950">{app.role}</div>

            {/* Date Applied */}
            <div className="font-medium text-zinc-900">{app.date}</div>

            {/* Status Pill */}
            <div>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${currentStatus.badge}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${currentStatus.dot}`}></span>
                {app.status}
              </span>
            </div>

            {/* 3-Dot Action Menu */}
            <button className="flex justify-end text-zinc-900 hover:text-black cursor-pointer">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>
        )
      })}
    </div>
  )
}

export default CompaniesAll

