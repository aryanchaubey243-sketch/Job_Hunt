import React from 'react'
import {BriefcaseBusiness,Search,Command, Sun, Bell,LayoutGrid,BriefcasePlus,Building2,FileText,Globe,User,Settings} from 'lucide-react'
const Topbar = () => {
  return (
    <div className=' h-22  flex grow border-b-2 justify-between items-center p-4'>
      <div className='h-10 w-40 bg-zinc-700 hover:bg-olive-600 ml-3 rounded flex justify-center items-center gap-2 font-bold text-xl' >
          {<BriefcaseBusiness size={20} className='mt-1' />}
            <p>DashBoard</p>          
      </div>
         <div className="flex justify-between items-center h-14 w-110 rounded p-2">
      
     
     <div className="flex items-center justify-between h-11 flex-1 mr-3 px-3 border border-zinc-700 rounded-xl focus-within:border-zinc-900 focus-within:border-2">

        <div className="flex items-center gap-2 flex-1 min-w-0">
          <Search className="w-4 h-4 text-zinc-900 shrink-0" />
          <input
            type="text"
            placeholder="Search anything"
            className="w-full min-w-0 text-sm bg-transparent text-zinc-200 placeholder-zinc-900 outline-none"
          />
        </div>

        <kbd className="flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] text-zinc-400 border border-zinc-700 rounded shrink-0">
          <Command className="w-3 h-3" />
          <span>K</span>
        </kbd>
      </div>

   
      <div className="flex items-center gap-3 shrink-0">
        <button className="p-1.5 text-zinc-400 hover:text-zinc-200 rounded-lg">
          <Sun className="w-5 h-5" />
        </button>

        <button className="relative p-1.5 text-zinc-400 hover:text-zinc-200 rounded-lg">
          <Bell className="w-5 h-5" />
        
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-zinc-400 rounded-full" />
        </button>

        <div className="flex items-center justify-center w-9 h-9 rounded-full bg-[#7c5368] text-white text-xs font-semibold">
          PC
        </div>
      </div>

    </div>
    </div>
  )
}

export default Topbar
