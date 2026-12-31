import React from 'react'
import { MoveRight } from 'lucide-react'

const DasboardRecentandupcoming = () => {
  const recent = [
    { name: 'Figma', image: '', position: 'Product Design Intern', date: 'Dec 27', status: 'Shortlisted', badge: 'bg-emerald-950/60 text-emerald-400' },
    { name: 'Notion', image: '', position: 'UX Research Intern', date: 'Dec 26', status: 'Pending', badge: 'bg-amber-950/60 text-amber-400' },
    { name: 'Linear', image: '', position: 'Associate Product Designer', date: 'Dec 25', status: 'Applied', badge: 'bg-pink-950/60 text-pink-400' },
    { name: 'Stripe', image: '', position: 'Software Engineer Intern', date: 'Dec 24', status: 'Rejected', badge: 'bg-purple-950/60 text-purple-400' }
  ]

  const upcoming = [
    { title: 'Portfolio interview', subtitle: 'Figma · Product Design Intern', time: 'Tomorrow, 10:00 AM' },
    { title: 'Follow up with Notion', subtitle: 'Application follow-up', time: 'In 3 days' }
  ]

  return (
    <div className='w-full flex flex-row gap-4 p-2 text-black'>
      {/* 1st div: Recent applications */}
      <div className='w-2/3 border-2 border-zinc-800 rounded-2xl p-4 flex flex-col gap-3'>
        <div className='flex justify-between items-center'>
          <div>
            <h2 className='text-xl font-bold text-black'>Recent applications</h2>
            <p className='text-sm text-black'>Your latest tracked opportunities</p>
          </div>
          <div className='flex items-center gap-1 text-sm text-black'>
            <span>View all</span>
            <MoveRight size={16} />
          </div>
        </div>

        <div className='grid grid-cols-12 text-xs font-semibold text-black border-b border-zinc-800 pb-2'>
          <span className='col-span-3'>Company</span>
          <span className='col-span-4'>Role</span>
          <span className='col-span-2'>Date applied</span>
          <span className='col-span-2'>Status</span>
        </div>

        {recent.map((item, i) => (
          <div key={i} className='grid grid-cols-12 items-center py-2 border-b border-zinc-800/60 last:border-b-0 text-sm text-black'>
            <div className='col-span-3 flex items-center gap-2 font-semibold text-black'>
              <img src={item.image} alt='' className='w-7 h-7 rounded bg-zinc-800' />
              <span>{item.name}</span>
            </div>
            <span className='col-span-4 text-black'>{item.position}</span>
            <span className='col-span-2 text-black'>{item.date}</span>
            <span className='col-span-2'>
              <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${item.badge}`}>
                • {item.status}
              </span>
            </span>
            <span className='col-span-1 text-right text-black'>•••</span>
          </div>
        ))}
      </div>

      {/* 2nd div: Coming up */}
      <div className='w-1/3 border-2 border-zinc-800 rounded-2xl p-4 flex flex-col gap-4'>
        <div>
          <h2 className='text-xl font-bold text-black'>Coming up</h2>
          <p className='text-sm text-black'>Interviews and reminders</p>
        </div>

        {upcoming.map((item, i) => (
          <div key={i} className='flex justify-between items-start border-b border-zinc-800 pb-3 last:border-b-0 last:pb-0 text-black'>
            <div>
              <h3 className='text-sm font-semibold text-black'>{item.title}</h3>
              <p className='text-xs text-black'>{item.subtitle}</p>
              <p className='text-xs text-black mt-1'>{item.time}</p>
            </div>
            <input type='checkbox' className='mt-1' />
          </div>
        ))}
      </div>
    </div>
  )
}

export default DasboardRecentandupcoming
