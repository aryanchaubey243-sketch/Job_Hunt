import React from 'react'
import Eachcopms from '../Components/JobBoardComps/Eachcopms'
const JobBoard = () => {
  let arr=[1,2,3,4,5,6,7,8,9,10]
  console.log(arr.length);
  return (
 <div className='h-full flex shrink-0 py-4 px-8 gap-4 flex-wrap justify-between overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-none]'>
  {arr.map((item, idx) => {
    return <Eachcopms key={idx} />
  })}
</div>


  )
}

export default JobBoard
