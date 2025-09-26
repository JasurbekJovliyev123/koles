"use client"
import React from 'react'
import { IoMdClose } from "react-icons/io";
import { SheetClose,Sheet } from './ui/sheet';
import { Accordion,AccordionContent,AccordionItem,AccordionTrigger, } from './ui/accordion';
import Link from 'next/link';
import { HiOutlineDevicePhoneMobile } from 'react-icons/hi2'
import { MdOutlinePhone } from 'react-icons/md'
import { FaWhatsapp } from "react-icons/fa6";
import { FaTelegramPlane } from "react-icons/fa";
import { navbarMenu } from '@/constans';
import { Separator } from './ui/separator';
const MobileNavbar = () => {
  return (
          <div>
              <Accordion  type="single" collapsible className="w-full lg:hidden px-4 flex flex-col -gap-y-[4px]" defaultValue="item-1">
                   {navbarMenu && navbarMenu.map((item)=>{
                     return <AccordionItem className="border-none" key={item.id} value={item.id}>
                            <AccordionTrigger className={'text-black cursor-pointer text-[15px] font-rubik'}>{item.title}</AccordionTrigger>
                            {item.subtitles && <AccordionContent className="flex flex-col gap-4 text-balance">
                              <p className='flex flex-col gap-y-2'>
                                {item.subtitles && item.subtitles.map((item)=>{
                                  return <span className='text-[#373F50] text-[15px] font-rubik cursor-pointer hover:text-[#EA4E20]'>{item}</span>
                                })}
                              </p>
                            </AccordionContent>}
                            
                          </AccordionItem>
                    })}
              </Accordion> 
              <Separator/>
             <div className="container">
               <div className='mb-2'>
                  <p className='text-[#373F50] font-rubik text-[16px]'>Интернет магазин</p>
                  <div className='flex gap-x-2 items-center'>
                      <p className='text-[#373F50] font-rubik hover:underline cursor-pointer text-[16px]'>+7 (922) 180 5262</p>
                      <Link href={'/'}><FaWhatsapp className='w-5 h-5 cursor-pointer transition-transform duration-300 hover:scale-120'/></Link>
                      <Link href={'/'}><FaTelegramPlane className='w-5 h-5 transition-transform cursor-pointer duration-300 hover:scale-120'/></Link>
                  </div>
               </div>

               <div>
                  <p className='text-[#373F50] font-rubik text-[16px]'>Шиномонтаж и услуги</p>
                  <div className='flex gap-x-2 items-center'>
                      <p className='text-[#373F50] font-rubik hover:underline cursor-pointer text-[16px]'>+7 (922) 180 5480</p>
                      <Link href={'/'}><FaWhatsapp className='w-5 h-5 cursor-pointer transition-transform duration-300 hover:scale-120'/></Link>
                  </div>
               </div>

               <div className="flex items-center my-2 gap-x-2">
                <img className="w-6 h-6" alt="" src="https://www.2000koles.ru/_nuxt/assets/img/svg/common/map-pin.svg?v=1758211070892"/><p className="text-[#373F50] text-sm font-rubik">г. Екатеринбург, ул. Старых Большевиков, 1</p></div>
                <Link href={'https://vk.com/kolesa2000'}> <img src="https://www.2000koles.ru/_nuxt/assets/img/svg/socials/vk.svg?v=1758211070892" alt="" />
                </Link>
             </div>
                
          </div>
  )
}

export default MobileNavbar
