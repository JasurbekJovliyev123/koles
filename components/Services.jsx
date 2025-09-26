import { services } from '@/constans'
import React from 'react'

const Services = () => {
  return (
    <div className='bg-white w-full py-8'>
       <div className="container">
          <p className='text-[18px] text-[#EA5E20] mb-5 font-rubik'>Сервис и услуги</p>
          <div className='grid md:grid-cols-4 grid-cols-1 lg:grid-cols-6 gap-4'>
              {services && services.map((service)=>{
                return <div key={service.id} className='border flex items-center gap-x-2 px-[15px] py-5 hover:shadow-md transition-transform duration-300 cursor-pointer border-[#f3f3f3] rounded-[10px]'>
                    <img className='w-6 h-6' src={service.icon} alt="" />
                    <span className='text-[16px] leading-[18px] font-rubik text-[#373F50] font-medium'>{service.title}</span>
                </div>
              })}
          </div>
       </div>
    </div>
  )
}

export default Services
