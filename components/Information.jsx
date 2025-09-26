import { information } from '@/constans'
import React from 'react'
import clsx from 'clsx'

const Information = () => {
  return (
    <div className='container grid grid-cols-1 lg:grid-cols-3 gap-6 my-12'>
      {information.map((item) => (
        <div
          key={item.id}
          className={clsx(
            "md:p-7 p-4 border border-[#ededed] rounded-[10px]",
            {
              "lg:col-span-1": item.cols === "col-span-1",
              "lg:col-span-2": item.cols === "col-span-2",
            }
          )}
        >
          <img className='w-8 h-8 mb-4' src={item.img} alt="" />
          <p className='text-[#373F50] font-rubik text-[16px]'>{item.title}</p>
        </div>
      ))}
    </div>
  )
}

export default Information
