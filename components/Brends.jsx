import React from 'react'
import { brends } from '@/constans'
const Brends = () => {
  return (
    <div className='w-full bg-[linear-gradient(277.54deg,#fff0e9_45.19%,#ebedee_97.5%)] py-3 pb-5 my-4'>
      <div className="container">
        <p className='text-[18px] my-3 text-[#EA5E20] font-normal mb-5 font-rubik'>Бренды</p>

        <div className='grid lg:grid-cols-5 md:grid-cols-2 grid-cols-2 justify-start'>
            {brends && brends.map((brend,i)=>{
          return <img key={i} className='md:w-[181px] w-[146px] cursor-pointer h-[60px]' src={brend} alt="" />
        })}
        </div>
      </div>
    </div>
  )
}

export default Brends
