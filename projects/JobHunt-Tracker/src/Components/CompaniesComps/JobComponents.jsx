import React from 'react'
import { Clock, Briefcase, ExternalLink, MapPin } from 'lucide-react'

const JobComponents = ({
  name = "Figma",
  tagline = "Design software",
  location = "San Francisco, CA",
  role = "Frontend Engineer (React)",
  applicationsCount = 8,
  postedAgo = "24 mins ago",
  jobSummary = "Building collaborative design tools and real-time canvas rendering features.",
  careerPortal = "https://figma.com"
}) => {
  return (
    /* Static wrapper adjusted to 176px to fit Role cleanly without hover */
    <div className="group relative h-44 w-full">
      
      {/* Inner card: subtle scale (1.04) + unfolds extra info over the card below */}
      <div className="absolute inset-x-0 top-0 z-0 origin-top rounded-2xl border border-zinc-800 bg-zinc-900 p-5 transition-all duration-300 ease-out group-hover:z-30 group-hover:scale-[1.04] group-hover:border-zinc-600 group-hover:shadow-2xl group-hover:shadow-black/90">
        
        {/* Top Section: Logo, Company Name & Tagline */}
        <div className="flex items-center gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-700/80 bg-zinc-800 p-2">
            <svg viewBox="0 0 38 57" className="h-5 w-5" fill="none">
              <path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z" fill="#1ABCFE" />
              <path d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0Z" fill="#0ACF83" />
              <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" fill="#FF7262" />
              <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" fill="#F24E1E" />
              <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" fill="#A259FF" />
            </svg>
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold text-zinc-100">
              {name}
            </h3>
            <p className="truncate text-sm text-zinc-400">
              {tagline}
            </p>
          </div>
        </div>

        {/* Always-Visible Details: Role, Location & Applications */}
        <div className="mt-4 space-y-1.5 text-sm">
          <p className="flex items-center gap-1.5 font-medium text-zinc-200">
            <Briefcase className="h-3.5 w-3.5 shrink-0 text-indigo-400" />
            <span className="truncate">{role}</span>
          </p>

          <p className="flex items-center gap-1.5 text-zinc-400">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
            <span className="truncate">{location}</span>
          </p>

          <p className="font-medium text-zinc-300">
            {applicationsCount} applications
          </p>
        </div>

        {/* Hover-Only Section: Posted Time, Job Summary & Career Portal */}
        <div className="grid grid-rows-[0fr] opacity-0 transition-all duration-300 ease-out group-hover:mt-3.5 group-hover:grid-rows-[1fr] group-hover:opacity-100">
          <div className="overflow-hidden">
            <div className="space-y-3 border-t border-zinc-800 pt-3 text-xs">
              
              {/* Posted Time */}
              <div className="flex items-center justify-between text-zinc-400">
                <span>Latest posting</span>
                <span className="flex items-center gap-1 font-medium text-emerald-400">
                  <Clock className="h-3 w-3" />
                  {postedAgo}
                </span>
              </div>

              {/* Job Summary */}
              <p className="leading-relaxed text-zinc-400">
                {jobSummary}
              </p>

              {/* Career Portal Button */}
              <a
                href={careerPortal}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-zinc-800 px-3 py-2 font-medium text-zinc-200 transition-colors hover:bg-zinc-700 hover:text-white"
              >
                Visit Career Portal
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default JobComponents
