import React, { useState } from 'react'
import { Bookmark, ExternalLink } from 'lucide-react'

const Eachcopms = () => {
  const [isSaved, setIsSaved] = useState(false)

  return (
    <div className="flex flex-col justify-between p-5 border border-black rounded-2xl bg-[#6f7785] text-black w-full max-w-sm">
      
      {/* Top Row: Company Logo + Bookmark Button */}
      <div className="flex items-start justify-between mb-5">
        
        {/* Figma Logo Box */}
        <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-black flex items-center justify-center shrink-0">
          <svg className="w-6 h-6" viewBox="0 0 38 57" fill="none">
            <path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z" fill="#1ABCFE" />
            <path d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0Z" fill="#0ACF83" />
            <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" fill="#FF7262" />
            <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" fill="#F24E1E" />
            <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" fill="#A259FF" />
          </svg>
        </div>

        {/* Bookmark Tag Button */}
        <button
          onClick={() => setIsSaved(!isSaved)}
          title={isSaved ? 'Saved' : 'Save job'}
          className={`w-10 h-10 rounded-xl border border-black flex items-center justify-center transition cursor-pointer ${
            isSaved ? 'bg-black text-white' : 'bg-transparent text-black hover:bg-black/10'
          }`}
        >
          <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
        </button>

      </div>

      {/* Middle Details: Role, Company · Location, Compensation */}
      <div className="flex flex-col gap-1.5 mb-5">
        <h3 className="text-lg font-bold text-black leading-snug">
          Product Design Intern
        </h3>
        <p className="text-sm font-medium text-zinc-900">
          Figma · San Francisco, CA
        </p>
        <p className="text-sm font-bold text-black mt-0.5">
          $48 / hr
        </p>
      </div>

      {/* Bottom Big Apply Button */}
      <a
        href="https://figma.com"
        target="_blank"
        rel="noopener noreferrer"
        className="w-full py-2.5 px-4 rounded-xl border border-black bg-zinc-950 text-white hover:bg-zinc-800 font-semibold text-sm flex items-center justify-center gap-2 transition cursor-pointer"
      >
        <span>Apply Now</span>
        <ExternalLink className="w-4 h-4" />
      </a>

    </div>
  )
}

export default Eachcopms
