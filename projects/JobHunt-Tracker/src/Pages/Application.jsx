import React from 'react'
import { Plus, Search, ChevronDown } from 'lucide-react'
import CompaniesAll from '../Components/ApplicationComponents/CompaniesAll'
const Application = () => {
  const applications = [
    { id: 1, company: 'Figma', role: 'Product Design Intern', date: 'Dec 27', status: 'Shortlisted' },
    { id: 2, company: 'Notion', role: 'UX Research Intern', date: 'Dec 26', status: 'Pending' },
    { id: 3, company: 'Linear', role: 'Associate Product Designer', date: 'Dec 25', status: 'Applied' },
    { id: 4, company: 'Stripe', role: 'Software Engineer Intern', date: 'Dec 24', status: 'Rejected' },
  ]

  return (
    <div className="flex flex-col p-6 h-full min-h-0 bg-[#6f7785] text-black">
      
      {/* Div 1: Header */}
      <div className="flex flex-row justify-between items-center mb-6 shrink-0">
        
        {/* x1 */}
        <div className="flex flex-col gap-1">
          <h1 className="font-bold text-2xl tracking-tight text-black">Applications</h1>
          <p className="text-sm font-medium text-zinc-900">
            Manage your applications from first contact to offer.
          </p>
        </div>

        {/* x2 */}
        <button className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-black hover:bg-black/10 rounded-lg transition cursor-pointer">
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Add Application</span>
        </button>

      </div>

      {/* Div 2: Outer Card + Scrollable Container (Hidden Scrollbar) */}
      <div className="flex flex-col flex-1 min-h-0 border border-black rounded-xl bg-[#6f7785] overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-none]">
        
        {/* y1: 5 Filter Controls inside top padding */}
        <div className="flex flex-row items-center gap-3 p-4 max-h-20 shrink-0">
          
          {/* 1. Search Input */}
          <div className="relative flex-1 min-w-50">
            <Search className="w-4 h-4 text-zinc-900 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search applications..."
              className="w-full h-9 pl-9 pr-3 text-sm bg-transparent border border-black rounded-lg text-black placeholder:text-zinc-900 focus:outline-none focus:bg-black/5"
            />
          </div>

          {/* 2. All statuses */}
          <div className="relative">
            <select className="h-9 pl-3 pr-8 text-sm font-medium bg-transparent border border-black rounded-lg text-black appearance-none focus:outline-none focus:bg-black/5 cursor-pointer">
              <option value="all" className="bg-[#6f7785] text-black">All statuses</option>
              <option value="shortlisted" className="bg-[#6f7785] text-black">Shortlisted</option>
              <option value="pending" className="bg-[#6f7785] text-black">Pending</option>
              <option value="applied" className="bg-[#6f7785] text-black">Applied</option>
              <option value="rejected" className="bg-[#6f7785] text-black">Rejected</option>
            </select>
            <ChevronDown className="w-4 h-4 text-black absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* 3. All job types */}
          <div className="relative">
            <select className="h-9 pl-3 pr-8 text-sm font-medium bg-transparent border border-black rounded-lg text-black appearance-none focus:outline-none focus:bg-black/5 cursor-pointer">
              <option value="all" className="bg-[#6f7785] text-black">All job types</option>
              <option value="internship" className="bg-[#6f7785] text-black">Internship</option>
              <option value="fulltime" className="bg-[#6f7785] text-black">Full-time</option>
            </select>
            <ChevronDown className="w-4 h-4 text-black absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* 4. Date Picker */}
          <input
            type="date"
            className="h-9 px-3 text-sm font-medium bg-transparent border border-black rounded-lg text-black focus:outline-none focus:bg-black/5 cursor-pointer"
          />

          {/* 5. Sort Order */}
          <div className="relative">
            <select className="h-9 pl-3 pr-8 text-sm font-medium bg-transparent border border-black rounded-lg text-black appearance-none focus:outline-none focus:bg-black/5 cursor-pointer">
              <option value="newest" className="bg-[#6f7785] text-black">Newest first</option>
              <option value="oldest" className="bg-[#6f7785] text-black">Oldest first</option>
            </select>
            <ChevronDown className="w-4 h-4 text-black absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

        </div>

        {/* y2: Table Header & Mapped Rows */}
        <div className="flex flex-col">
          
          {/* 4 Columns Header */}
          <div className="grid grid-cols-[1.2fr_2fr_1fr_1fr_40px] items-center px-5 py-3 text-xs font-bold text-black border-y border-black">
            <div>Company</div>
            <div>Role</div>
            <div>Date applied</div>
            <div>Status</div>
            <div></div>
          </div>

          {/* Mapped Rows */}
          <div className="flex flex-col divide-y divide-black">
            {applications.map((app) => (
              <div key={app.id}> 
              {<CompaniesAll applications={applications} />}
              </div>
            ))}
          </div>

        </div>

      </div>

    </div>
  )
}

export default Application
