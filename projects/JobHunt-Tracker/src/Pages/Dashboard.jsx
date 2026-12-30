import React from 'react'
import { Calendar, Plus, MoveRight } from 'lucide-react'
import ActivityChart from '../Components/Dashboard/ActivityChart'

const Dashboard = () => {
  let arr =[1,2,3,4];
  return (
    <div className='h-full border-2 w-full flex flex-col gap-1 p-1 items-center overflow-y-auto'>
      {/* one div for wishing and adding segment */}
      <div className='flex flex-col justify-start w-full p-2'>
        <div className='flex justify-start items-center w-50 h-8 gap-3 text-xl'>
          <Calendar />
          <p className='font-bold text-lg'>Wed,Dec-27</p>
        </div>
        <div className='m-1'>
          <h1 className='text-3xl font-bold'>Welcome back,Alex</h1>
        </div>
        <div className='flex flex-row justify-between items-center'>
          <p className='font-bold'>Here is what happened with your job search </p>
          <div className='flex justify-start items-center w-50 h-10 gap-1 text-xl'>
            <Plus />
            <p className='font-bold text-lg'>Add Application</p>
          </div>
        </div>
      </div>

      {/* two div for Showing all the jobs and all */}
      <div className='h-42 rounded flex justify-between items-center w-full p-1 gap-2'>
        {arr.map(() => {
          return <ActivityChart />
        })}
      </div>

      <div className='flex items-center w-full h-98 border-2 gap-2 p-2'>
        {/* 3 nested div for graphs and charts */}
        <div className='h-90 w-1/2 border-2 rounded-2xl flex flex-col justify-center items-center p-2 gap-2'>
          <div className='w-full h-16 border-2 rounded-xl flex items-center justify-between p-2'>
            <div>
              <h2 className='font-bold text-xl'>Applicaton Activity</h2>
              <p>Applicaton Submitted Over time</p>
            </div>
            <div className="w-40 h-10 rounded-xl border-2 border-zinc-700 mr-5 overflow-hidden">
              <select
                defaultValue=""
                className="w-full h-full px-2 bg-zinc-900 text-white text-sm focus:outline-none"
              >
                <option value="" disabled>
                  Last 6 Months
                </option>
                <option value="option1">Last 1 Month</option>
                <option value="option2">Last 3 Month</option>
                <option value="option3">Last 8 Month</option>
              </select>
            </div>
          </div>

          {/* {Chart} */}
          <div className='w-full grow border-2 rounded-2xl'></div>
        </div>

        {/* 4 nested div for showing recent application and coming up section */}
        <div className="h-90 w-1/2 border-2 rounded-2xl p-2 flex flex-col gap-2">
          {/* Top Header Box */}
          <div className="w-full h-16 border-2 rounded-xl p-2 flex flex-col justify-center shrink-0">
            <h2 className="font-bold text-xl leading-tight">Application Activity</h2>
            <p className="text-sm leading-tight">Applications Submitted Over time</p>
          </div>

          <div className="w-full grow border-b-2 p-2">
            {/* {Chart} */}
          </div>

          <div className="w-full h-15 border-2 rounded-2xl p-2 flex justify-between items-center shrink-0">
          </div>
        </div>
      </div>
      {/* recent application div and upcoming dates */}
    </div>
  )
}

export default Dashboard
