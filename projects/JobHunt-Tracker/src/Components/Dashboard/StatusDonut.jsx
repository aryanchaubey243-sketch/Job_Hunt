import React from 'react'
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip
} from 'recharts'
import { MoveUpRight } from 'lucide-react'

const StatusDonut = () => {
  // Application data
  const data = [
    { name: 'Applied', value: 8, color: '#e58bb5' },
    { name: 'Shortlisted', value: 8, color: '#80cbb7' },
    { name: 'Rejected', value: 10, color: '#a78bdb' },
    { name: 'Pending', value: 16, color: '#edbd72' },
    { name: 'Offer', value: 6, color: '#829edb' }
  ]

  // Calculate total applications
  const total = data.reduce(
    (sum, item) => sum + item.value,
    0
  )

  // Calculate offer rate
  const offerRate = (
    (data.find(item => item.name === 'Offer').value / total) * 100
  ).toFixed(1)

  return (
    <div className='w-full h-full rounded-2xl border-2 border-zinc-800 p-4 flex flex-col justify-between gap-2 overflow-hidden'>
      {/* Header */}
      <div className='flex flex-col gap-0.5 shrink-0'>
        <h2 className='text-xl font-bold'>
          Application Status
        </h2>
        <p className='text-sm text-zinc-500'>
          Breakdown across your pipeline
        </p>
      </div>

      {/* Chart and Legend */}
      <div className='grid grid-cols-2 items-center gap-3 flex-1 min-h-0'>
        {/* Doughnut Chart */}
        <div className='relative w-full h-full min-h-0'>
          <ResponsiveContainer width='100%' height='100%'>
            <PieChart>
              <Pie
                data={data}
                dataKey='value'
                nameKey='name'
                cx='50%'
                cy='50%'
                innerRadius='60%'
                outerRadius='85%'
                paddingAngle={3}
                stroke='none'
              >
                {data.map((item) => (
                  <Cell
                    key={item.name}
                    fill={item.color}
                  />
                ))}
              </Pie>

             <Tooltip
  wrapperStyle={{ zIndex: 20 }}
  contentStyle={{
    backgroundColor: '#111111',
    border: '1px solid #3f3f46',
    borderRadius: '10px',
    color: '#ffffff'
  }}
/>

            </PieChart>
          </ResponsiveContainer>

          {/* Centre Total */}
          <div className='absolute inset-0 flex flex-col items-center justify-center pointer-events-none'>
            <h2 className='text-3xl font-bold'>
              {total}
            </h2>
            <p className='text-zinc-900 text-sm'>
              Total
            </p>
          </div>
        </div>

        {/* Status Legend */}
        <div className='flex flex-col justify-center gap-3'>
          {data.map((item) => (
            <div
              key={item.name}
              className='flex items-center justify-between gap-2'
            >
              <div className='flex items-center gap-2'>
                <div
                  className='w-3 h-3 rounded-full shrink-0'
                  style={{ backgroundColor: item.color }}
                />
                <p className='text-sm font-medium'>
                  {item.name}
                </p>
              </div>
              <p className='text-sm font-semibold'>
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Offer Rate Footer */}
      <div className='w-full border-t border-zinc-700 pt-3 flex items-center justify-between shrink-0'>
        <div className='flex items-center gap-3'>
          <div className='w-10 h-10 rounded-xl bg-pink-950/40 flex items-center justify-center'>
            <MoveUpRight size={20} />
          </div>
          <p className='text-base font-medium'>
            Offer rate
          </p>
        </div>

        <h2 className='text-xl font-bold'>
          {offerRate}%
        </h2>
      </div>
    </div>
  )
}

export default StatusDonut
