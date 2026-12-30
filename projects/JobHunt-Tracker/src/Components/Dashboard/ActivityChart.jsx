import React from 'react'
import {Send} from 'lucide-react'
const ActivityChart = () => {
  return (
    <div className='h-35 w-100 border-2 rounded-2xl flex flex-col items-start justify-around gap-1 p-4'>
      <div className='flex justify-start items-center gap-1'>
     <Send size={25} className='h-10 w-10 bg-orange-200 rounded'/>
     <p className='text-md font-bold'>Applied</p>
      </div>
      <p  className='font-extrabold text-2xl'> 100</p>
      <p  className='font-bold text-sm'>Total Applications</p>
    </div>
  )
}

export default ActivityChart
