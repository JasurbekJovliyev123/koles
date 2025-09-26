import React from 'react'
import { tires } from '@/constans'

const Tires = () => {
  return (
    <div className='bg-white w-full py-8'>
      <div className="container">
        <p className='text-[18px] text-[#EA5E20] mb-5 font-rubik'>Шины и диски</p>
        <div className='grid md:grid-cols-3 grid-cols-2 lg:grid-cols-4 justify-between gap-5 items-center'>
          {tires && tires.map((item) => (
            <div
              key={item.id}
              style={{ background: item.bg }}
              className="group w-auto lg:w-[277px] md:pt-[30px] pt-5 pl-5 md:pl-[30px] cursor-pointer rounded-[10px] h-[155px] relative overflow-hidden"
            >
              <p className='text-[#373F50] w-[30%] font-rubik font-medium relative z-10'>
                {item.title}
              </p>
              <img
                className='absolute bottom-0 right-0 h-[92px] lg:h-[125px] z-10'
                src={item.img}
                alt=""
              />
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-100 transition duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Tires
