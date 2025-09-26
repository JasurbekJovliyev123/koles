"use client"
import Link from 'next/link'
import React, { useState } from 'react'
import { IoIosArrowForward } from "react-icons/io";
const Korzina = () => {
  const [products,setProducts]=useState([])
  return (
    <div className='w-full py-6 pt-22  lg:pt-54 bg-[#f5f5f6]'>
        <div className='min-h-[75vh] container'>
        <div className='flex  font-rubik gap-x-1 items-center'>
          <Link className='text-[#939393] hover:text-[#EA5E20] transition-transform duration-300 text-[12px]' href={'/'}>
           Главная  
        </Link>
         <IoIosArrowForward className='text-[12px] text-[#939393]'/>
         <span className='text-[#000] text-[12px]'>Корзина</span>
     </div>

      {products.length==0 && <div>
         <p className='text-[18px] lg:text-[25px] mt-5 text-[#EA5E20] font-medium mb-5 font-rubik'>Корзина пуста</p>
         <div className='p-8 rounded-[10px] shadow-xl bg-white'>
            <p className='lg:text-[20px] md:text-[16px] text-[14px] text-black font-rubik mb-5'>Воспользуйтесь поиском или перейдите в каталог товаров.</p>
            <Link href={'/ka'} className='py-2.5 w-full lg:w-auto px-20 text-[16px] text-white font-medium cursor-pointer bg-[#ea5e20] rounded-[10px] h-9 font-rubik'>            
                       Каталог</Link>
         </div>
        </div>}

    </div>
    </div>
  )
}

export default Korzina
