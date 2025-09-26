import Link from 'next/link'
import React from 'react'
import { navbarMenu } from '@/constans'
import { FaWhatsapp } from 'react-icons/fa6'
import { FiCompass } from 'react-icons/fi'
import { FaTelegramPlane } from 'react-icons/fa'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion'
const Footer = () => {
  return (
    <div className='w-full bg-[#373F50] py-6 md:py-[60px]'>
      <div className="container">
          <Link href={'/'}>
                     <img className='lg:w-[197px] mb-6 w-[140px] mx-auto h-12 md:-mt-6 cursor-pointer' src="https://www.2000koles.ru/_nuxt/static/images/header-logo.svg?v=1758211070892" alt="" />
                  </Link>
          <div className='lg:flex hidden justify-between items-start mb-8'>
              {navbarMenu && navbarMenu.map((item)=>{
                return <div key={item.id}>
                    <p className='text-white mb-4 cursor-pointer font-rubik font-semibold hover:text-[#ea5e20]'>{item.title}</p>
                    <p className='flex flex-col gap-y-2 max-w-[140px]'>
                      {item.subtitles && item.subtitles.map((item)=>{
                       return  <Link href={item} key={item} className='text-[#F5F5F6] transition-transform duration-300 font-rubik cursor-pointer text-[15px] text-sm hover:text-[#ea5e20]'>{item}</Link>
                      })}
                    </p>
                </div>
              })}
               <div className='lg:flex hidden gap-x-2 ml-3 items-center '>
                  <div className='flex gap-y-1'>
                      <div className='flex flex-col gap-y-1'>
                          <p className='text-white text-[14px] cursor-pointer'>
                        <span className='hover:underline font-rubik'>+7 (922) 180 5262</span> <br />
                        <span className='ml-2'>Магазин</span>
                      </p>

                      </div>
                      <div>
                          <FaWhatsapp className='w-5 h-5 hover:scale-120 transition-transform duration-300 cursor-pointer text-white'/>
                          <FaTelegramPlane className='w-5 h-5 hover:scale-120 transition-transform duration-300 cursor-pointer text-white'/>
                      </div>
                      
                  </div>
                  <div className='flex flex-col gap-y-1'>
                      
                     {/* <Link href={'https://api.whatsapp.com/send?phone=79045406061'}>
                         <FaWhatsapp className='w-5 h-5 hover:scale-120 transition-transform duration-300 cursor-pointer text-white'/>
                     </Link>
                      <Link href={'https://api.whatsapp.com/send?phone=79506381313'}>
                        <FaWhatsapp className='w-5 h-5 hover:scale-120 transition-transform duration-300 cursor-pointer text-white'/>
                      </Link>
                      <FiCompass className='w-5 h-5 hover:scale-120 transition-transform duration-300 cursor-pointer text-white'/> */}
                     
                    
                  </div>
              </div>
          </div>
            <Accordion  type="single" collapsible className="w-full lg:hidden px-4 flex flex-col -gap-y-[4px]" defaultValue="item-1">
                   {navbarMenu && navbarMenu.map((item)=>{
                     return <AccordionItem className="border-none" key={item.id} value={item.id}>
                            <AccordionTrigger className={'text-white cursor-pointer text-[15px] font-rubik'}>{item.title}</AccordionTrigger>
                            {item.subtitles && <AccordionContent className="flex flex-col gap-4 text-balance">
                              <p className='flex flex-col gap-y-2'>
                                {item.subtitles && item.subtitles.map((item)=>{
                                  return <span className='text-white text-[15px] font-rubik cursor-pointer hover:text-[#EA4E20]'>{item}</span>
                                })}
                              </p>
                            </AccordionContent>}
                            
                          </AccordionItem>
                    })}
              </Accordion>
          <Link href={'/'} className='text-[#939393] block text-center font-rubik text-[12px] transition-transform hover:text-[#EA5E20] mb-4 duration-300 cursor-pointer'>Политика конфиденциальности и пользовательское соглашение</Link>
          <Link href={'/'} className='text-[#939393] block text-center font-rubik text-[12px] transition-transform hover:text-[#EA5E20] duration-300 cursor-pointer'>Представленная на данном сайте информация не является публичной офертой</Link>
          <p className='text-[#F5F5F6] text-[12px] text-center mt-4 font-rubik'>Copyright © 2000 колес 2005-2025</p>

          <div className='flex items-center gap-x-3 mt-5 justify-center'>
              <img className='md:w-[50px] w-6 h-6 md:h-[50px]' src="https://www.2000koles.ru/storage/mir_82b01591.png" alt="" />
              <img className='md:w-[50px] w-6 h-6 md:h-[50px]' src="https://www.2000koles.ru/storage/nal_5fabc707.png" alt="" />
              <img className='md:w-[50px] w-6 h-6 md:h-[50px]' src="https://www.2000koles.ru/storage/beznal_5eef06db.png" alt="" />
              <img className='md:w-[50px] w-6 h-6 md:h-[50px]' src="https://www.2000koles.ru/storage/visa_ae012071.png" alt="" />
              <img className='md:w-[50px] w-6 h-6 md:h-[50px]' src="https://www.2000koles.ru/storage/mastercard_a9545e31.png" alt="" />
              <img className='md:w-[50px] w-6 h-6 md:h-[50px]' src="	https://www.2000koles.ru/storage/doljami_6adcbd47.png" alt="" />
          </div>
      </div>
    </div>
  )
}

export default Footer
