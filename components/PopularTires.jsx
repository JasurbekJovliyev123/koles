"use client"
import React, { useRef } from 'react'
import { popularTires } from '@/constans'
import { FaChevronRight } from 'react-icons/fa'
import { FaChevronLeft } from 'react-icons/fa6'
const PopularTires = () => {
  
  const scrollRef = useRef(null);
  const scroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -300 : 300,
        behavior: "smooth",
      });
    }}
  
  return (
   <div>
         <div className='w-full bg-[linear-gradient(277.54deg,#fff0e9_45.19%,#ebedee_97.5%)] p-0 lg:py-4'>
      <div className='container'>
          <p className='text-[18px] text-[#EA5E20] mb-5 font-rubik'>Популярные шины</p>
           <div className="relative">
          
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md p-2 rounded-full"
          >
            <FaChevronLeft />
          </button>

         
          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto scrollbar-hide scroll-smooth px-10"
          >
            {popularTires.map((item, idx) => (
              <div
                key={idx}
                className="w-[260px] cursor-pointer bg-white shadow-md rounded-xl p-4 flex-shrink-0"
              >
                <div className='w-full  flex items-center justify-between'>
                    <p className="text-sm border border-gray-100 bg-white w-32 p-1 rounded-[10px] text-[#373F50] font-semibold mb-1">
                  <span className='text-[#373F50] font-semibold'>{item.count} шт</span> <br />
                   <span className='text-[#373F50] text-[12px] font-normal'>{item.time}</span>
                </p>
                <button className='bg-green-600 uppercase text-[12px] py-2 px-4 rounded-[10px] text-white'>Акция</button>
                </div>
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-32 object-contain -mt-1"
                />
                <p className="text-[#373F50] font-medium font-rubik text-sm">Код товара: {item.productCod}</p>
                <div className='flex items-start mt-1'>
                   <img className='w-4 h-4 mt-[3px]' src="https://www.2000koles.ru/api/storage/image/51_w-80_h-80_fit-contain.webp" alt="" />
                    <span className="text-[15px] text-[#373F50] font-medium ml-1"> {item.title}</span>
                </div>
                

                <div className="my-3 text-sm text-gray-700">
                  <p>Ширина: {item.width}</p>
                  <p>Профиль: {item.profil}</p>
                  <p>Диаметр: {item.diametr}</p>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2">
                  <button className='bg-green-600 uppercase text-[12px] py-2 px-4 rounded-[10px] text-white'>{item.price}</button>
                  <span className="text-[#373F50] line-through">{item.oldPrice}</span>
                </div>
                 <button className='py-2 my-5 px-[10px] w-full justify-center group text-[15px] text-white font-semibold cursor-pointer bg-[#ea5e20] rounded-[10px] flex gap-x-2 items-center h-9 font-rubik'>
                    <img className='group-hover:scale-120 transition-transform duration-300' src="https://www.2000koles.ru/_nuxt/static/images/header-cart.svg?v=1758211070892" alt="" />
                   <span>В корзину</span>
                    
                 </button>
                <button className='text-[#ea5e20] w-full border py-[2px] cursor-pointer border-[#ea5e20] font-rubik font-semibold rounded-[10px] flex justify-center'>Заказать в 1 клик</button>
              </div>
            ))}
          </div>

          
          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md p-2 rounded-full"
          >
            <FaChevronRight />
          </button>
        </div>
      </div>
    </div>

    <div className='container  bg-white '>
           <p className='md:text-[25px] text-[18px] my-6 text-[#EA5E20] font-normal md:font-medium mb-5 font-rubik'>Популярные размеры шин</p>
           <div className='grid lg:grid-cols-2 grid-cols-1 gap-x-6 gap-y-4'>
               <div className='md:pl-5 pb-5 shadow-lg flex md:flex-row flex-col-reverse justify-between rounded-[10px]'>
               <div className='p-4 md:p-0'>
                   <div className='flex items-center gap-x-2'> 
                  <img src="https://www.2000koles.ru/api/storage/image/49_w-20_h-20.webp" alt="" />
                  <p className='text-[18px] my-6 text-[#EA5E20] font-medium mb-5 font-rubik'>Лето</p>
                </div>
                 <div className='grid md:grid-cols-2 grid-cols-3 text-[16px] font-rubik text-[#373F50] gap-y-2 gap-x-2 md:gap-x-6'>
                    <span className='cursor-pointer hover:text-[#EA5E20]'>175/70 R13</span>
                    <span className='cursor-pointer hover:text-[#EA5E20]'>215/65 R16</span>
                    <span className='cursor-pointer hover:text-[#EA5E20]'>185/65 R15</span>
                    <span className='cursor-pointer hover:text-[#EA5E20]'>225/60 R17</span>
                    <span className='cursor-pointer hover:text-[#EA5E20]'>195/50 R15</span>
                    <span className='cursor-pointer hover:text-[#EA5E20]'>225/65 R17</span>
                    <span className='cursor-pointer hover:text-[#EA5E20]'>195/65 R15</span>
                    <span className='cursor-pointer hover:text-[#EA5E20]'>265/60 R18</span>
                    <span className='cursor-pointer hover:text-[#EA5E20]'>195/65 R16</span>
                    <span className='cursor-pointer hover:text-[#EA5E20]'>255/50 R19</span>
                    <span className='cursor-pointer hover:text-[#EA5E20]'>205/55 R16</span>
                    <span className='cursor-pointer hover:text-[#EA5E20]'>275/40 R20</span>
                 </div>
               </div>
                 <img className='h-[285px] rounded-t-[10px] md:rounded-r-[10px] w-full md:w-[220px]' src="https://www.2000koles.ru/api/storage/image/42_w-280_h-360_fit-crop.webp" alt="" />
                 
               </div>
               <div className='md:pl-5 pb-5 shadow-lg flex md:flex-row flex-col-reverse justify-between rounded-[10px]'>
               <div className='p-4 md:p-0'>
                   <div className='flex items-center gap-x-2'> 
                  <img src="https://www.2000koles.ru/api/storage/image/51_w-20_h-20.webp" alt="" />
                  <p className='text-[18px] my-6 text-[#1E62F3] font-medium mb-5 font-rubik'>Зима</p>
                </div>
                 <div className='grid md:grid-cols-2 grid-cols-3  text-[16px] font-rubik text-[#373F50] gap-y-2 gap-x-2 md:gap-x-6'>
                    <span className='cursor-pointer hover:text-[#EA5E20]'>175/65 R14</span>
                    <span className='cursor-pointer hover:text-[#EA5E20]'>185/65 R15</span>
                    <span className='cursor-pointer hover:text-[#EA5E20]'>195/65 R15</span>
                    <span className='cursor-pointer hover:text-[#EA5E20]'>185/75 R16</span>
                    <span className='cursor-pointer hover:text-[#EA5E20]'>205/55 R16</span>
                    <span className='cursor-pointer hover:text-[#EA5E20]'>205/60 R16</span>
                    <span className='cursor-pointer hover:text-[#EA5E20]'>215/65 R16</span>
                    <span className='cursor-pointer hover:text-[#EA5E20]'>215/50 R17</span>
                    <span className='cursor-pointer hover:text-[#EA5E20]'>225/65 R17</span>
                    <span className='cursor-pointer hover:text-[#EA5E20]'>225/55 R18</span>
                    <span className='cursor-pointer hover:text-[#EA5E20]'>235/60 R18</span>
                    <span className='cursor-pointer hover:text-[#EA5E20]'>225/55 R19</span>
                 </div>
               </div>
                 <img className='h-[285px] rounded-t-[10px] md:rounded-r-[10px] w-full md:w-[220px]' src="https://www.2000koles.ru/api/storage/image/50_w-280_h-360_fit-crop.webp" alt="" />
                 
               </div>
           </div>
    </div>
   </div>
  )
}

export default PopularTires
