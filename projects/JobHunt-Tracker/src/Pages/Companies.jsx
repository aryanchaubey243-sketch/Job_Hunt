import React from 'react'
import JobComponents from '../Components/CompaniesComps/JobComponents'

const Companies = () => {
  const dummyCompanies = Array.from({ length: 100 })

  return (
    <div className='h-full w-full p-6 pb-36 text-zinc-100 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none'>
      {/* Header matching your reference screenshot */}
      <div className='mb-6'>
        <h1 className='text-2xl font-bold tracking-tight text-white'>
          Companies
        </h1>
        <p className='mt-1 text-sm text-zinc-400'>
          Explore the companies in your application pipeline.
        </p>
      </div>

      {/* 3-Column Grid */}
      <div className='grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3'>
        {dummyCompanies.map((_, index) => (
          <JobComponents key={index} />
        ))}
      </div>
    </div>
  )
}

export default Companies
