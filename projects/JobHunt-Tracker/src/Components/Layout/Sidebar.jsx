
import React from 'react'
import {BriefcaseBusiness,LayoutGrid,BriefcasePlus,Building2,FileText,Globe,User,Settings} from 'lucide-react'
import { NavLink } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className='min-h-screen border-r-2 border-black lg:w-50 w-20 p-3 flex flex-col justify-between items-center'>
      <div className='w-full h-20 flex items-center font-extrabold text-2xl gap-1 ml-3'>
        {<BriefcaseBusiness size={32} className='mt-1' />}
        <p>JobHunt</p>
      </div>

      <div className='w-full grow flex flex-col items-center justify-between gap-4 border-b-2 mb-2'>
        <div className='w-full grow flex flex-col items-center justify-around gap-1 border-b-2'>
          <p className='font-bold text-sm self-start ml-2'>Workspace</p>

          <div className='h-8 w-full border-2 bg-gray-500 hover:bg-slate-800 font-semibold text-md rounded-sm flex items-center justify-start px-3 gap-3'>
            <LayoutGrid size={20} className='shrink-0' />
            <NavLink to="/" end className={({ isActive }) =>
              isActive ? "text-white" : "text-black"
            }>Dashboard</NavLink>
          </div>

          <div className='h-8 w-full border-2 bg-gray-500 hover:bg-slate-800 font-semibold text-md rounded-sm flex items-center justify-start px-3 gap-3'>
            <BriefcasePlus size={20} className='shrink-0' />
            <NavLink to="/applications" className={({ isActive }) =>
              isActive ? "text-white" : "text-black"
            }>Applications</NavLink>
          </div>

          <div className='h-8 w-full border-2 bg-gray-500 hover:bg-slate-800 font-semibold text-md rounded-sm flex items-center justify-start px-3 gap-3'>
            <Building2 size={20} className='shrink-0' />
            <NavLink to="/companies" className={({ isActive }) =>
              isActive ? "text-white" : "text-black"
            }>Companies</NavLink>
          </div>

          <div className='h-8 w-full border-2 bg-gray-500 hover:bg-slate-800 font-semibold text-md rounded-sm flex items-center justify-start px-3 gap-3'>
            <Globe size={20} className='shrink-0' />
            <NavLink to="/jobBoard" className={({ isActive }) =>
              isActive ? "text-white" : "text-black"
            }>JobBoard</NavLink>
          </div>

          <div className='h-8 w-full border-2 bg-gray-500 hover:bg-slate-800 font-semibold text-md rounded-sm flex items-center justify-start px-3 gap-3'>
            <FileText size={20} className='shrink-0' />
            <NavLink to="/resume" className={({ isActive }) =>
              isActive ? "text-white" : "text-black"
            }>Resume</NavLink>
          </div>
        </div>

        <div className='h-22 m-3 w-full gap-2 flex flex-col items-center'>
          <div className='h-8 w-full border-2 bg-gray-500 hover:bg-slate-800 font-semibold text-md rounded-sm flex items-center justify-start px-3 gap-3'>
            <User size={20} className='shrink-0' />
            <NavLink to="/profile" className={({ isActive }) =>
              isActive ? "text-white" : "text-black"
            }>Profile</NavLink>
          </div>

          <div className='h-8 w-full border-2 bg-gray-500 hover:bg-slate-800 font-semibold text-md rounded-sm flex items-center justify-start px-3 gap-3'>
            <Settings size={20} className='shrink-0' />
            <NavLink to="/settings" className={({ isActive }) =>
              isActive ? "text-white" : "text-black"
            }>Settings</NavLink>
          </div>
        </div>
      </div>

      <div className='h-25 w-full border-2 flex justify-center items-center gap-2 rounded-sm'>
        <div className="w-12 h-12 rounded-full bg-slate-900 "></div>
        <div className='h-11 w-24 border-2 rounded-sm '>
          <p className='font-semibold text-sm ml-1'>Pushpa Chaturvedi</p>
        </div>
      </div>
    </div>
  )
}

export default Sidebar
