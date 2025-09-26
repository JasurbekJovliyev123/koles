"use client"
import React, { useState } from 'react'
import Link from 'next/link'
import { FiCompass } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa6";
import { FaTelegramPlane } from "react-icons/fa";
import { IoIosArrowDown, IoMdClose } from "react-icons/io";
import { Dialog, DialogContent,DialogTitle,DialogTrigger, } from './ui/dialog';
import { HoverCard,  HoverCardContent,  HoverCardTrigger, } from './ui/hover-card';
import { navbarMenu } from '@/constans';
import { Sheet,SheetContent,SheetTrigger,SheetClose } from './ui/sheet';
import MobileNavbar from './MobileNavbar';
const Navbar = () => {
  const [ischecked,setIsChecked]=useState(true)
  return (
    <header className='bg-[#373f50] z-50 fixed top-0 right-0 left-0 py-2.5 md:py-5'>
        <div className="container flex md:items-start items-center justify-between">
              <div className='flex items-center md:gap-x-10'>
               <Sheet>
                  <SheetTrigger>
                     <img className='lg:hidden cursor-pointer block md:mb-5 mb-0' src="https://www.2000koles.ru/_nuxt/static/images/header-menu-icon.svg?v=1758211070892" alt="" />
                </SheetTrigger>
                <SheetContent  side="left" className={'w-full'}>
                    <div className='flex items-center px-4 py-2.5 bg-[#373f50] justify-baseline'>
                <SheetClose>
                    <IoMdClose className='text-xl text-white'/>
                </SheetClose>
                <SheetClose href={'/'}>
                          <img className='lg:w-[197px] w-[140px] h-12 md:-mt-6 ml-6 cursor-pointer' src="https://www.2000koles.ru/_nuxt/static/images/header-logo.svg?v=1758211070892" alt="" />
                        </SheetClose>
        </div>
                      <MobileNavbar/>
                      
                  </SheetContent>
               </Sheet>
                  <Link href={'/'}>
                     <img className='lg:w-[197px] md:ml-0 ml-4   w-[140px] h-12  cursor-pointer' src="https://www.2000koles.ru/_nuxt/static/images/header-logo.svg?v=1758211070892" alt="" />
                  </Link>
                 <Dialog>
                  <DialogTitle></DialogTitle>
                    <div className='relative'>
                    <DialogTrigger asChild>
                     <div>
                         <input className={'bg-white h-[46px] px-3 border border-[#f5f5f6] rounded-[10px] lg:w-[380px] md:w-[220px] md:block hidden placeholder:font-medium placeholder:font-rubik'}  type="email" placeholder="Поиск" />
                     <img className='absolute right-6 top-3' src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICAgIDxwYXRoIGQ9Ik0xMS41ODMzIDE5LjUwMDFDMTUuOTU1NiAxOS41MDAxIDE5LjUgMTUuOTU1NyAxOS41IDExLjU4MzRDMTkuNSA3LjIxMTE2IDE1Ljk1NTYgMy42NjY3NSAxMS41ODMzIDMuNjY2NzVDNy4yMTEwOCAzLjY2Njc1IDMuNjY2NjcgNy4yMTExNiAzLjY2NjY3IDExLjU4MzRDMy42NjY2NyAxNS45NTU3IDcuMjExMDggMTkuNTAwMSAxMS41ODMzIDE5LjUwMDFaIiBzdHJva2U9IiMwMDAwMDAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+CiAgICA8cGF0aCBkPSJNMjAuMzMzMyAyMC4zMzM0TDE4LjY2NjcgMTguNjY2NyIgc3Ryb2tlPSIjMDAwMDAwIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8L3N2Zz4K" alt="" />
                      </div>
                    </DialogTrigger>
                    
                 </div>

                 <DialogContent className={'absolute top-20 bg-transparent'}>
                     <div className='relative w-full'>
                         <input className={'bg-white h-[60px] mx-auto px-3 pl-14 rounded-[10px] w-[760px] placeholder:font-medium placeholder:font-rubik'}  type="email" placeholder="Поиск" />
                         <img className='absolute left-6 top-[17px]' src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICAgIDxwYXRoIGQ9Ik0xMS41ODMzIDE5LjUwMDFDMTUuOTU1NiAxOS41MDAxIDE5LjUgMTUuOTU1NyAxOS41IDExLjU4MzRDMTkuNSA3LjIxMTE2IDE1Ljk1NTYgMy42NjY3NSAxMS41ODMzIDMuNjY2NzVDNy4yMTEwOCAzLjY2Njc1IDMuNjY2NjcgNy4yMTExNiAzLjY2NjY3IDExLjU4MzRDMy42NjY2NyAxNS45NTU3IDcuMjExMDggMTkuNTAwMSAxMS41ODMzIDE5LjUwMDFaIiBzdHJva2U9IiMwMDAwMDAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+CiAgICA8cGF0aCBkPSJNMjAuMzMzMyAyMC4zMzM0TDE4LjY2NjcgMTguNjY2NyIgc3Ryb2tlPSIjMDAwMDAwIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8L3N2Zz4K" alt="image" /> 
                 </div>
                 </DialogContent>
                 </Dialog>

              </div>
              <div className='lg:flex hidden gap-x-5 items-center '>
                  <div className='flex flex-col gap-y-1'>
                      <p className='text-white text-[14px] cursor-pointer'>
                        <span className='hover:underline font-rubik'>+7 (922) 180 5262</span>
                        <span className='ml-2'>Магазин</span>
                      </p>
                      <p className='text-white text-[14px] cursor-pointer'>
                        <span className='hover:underline'>+7 (922) 180 5480</span>
                        <span className='ml-2'>Услуги</span>
                      </p>
                      <p className='text-white text-[14px] cursor-pointer hover:underline'>Найти нас</p>
                      <Link href={'https://t.me/KOLESA2000'} className='text-white text-[14px] cursor-pointer hover:underline'>Telegram-канал</Link>
                  </div>
                  <div className='flex flex-col gap-y-1'>
                     
                     <Link href={'https://api.whatsapp.com/send?phone=79045406061'}>
                         <FaWhatsapp className='w-5 h-5 hover:scale-120 transition-transform duration-300 cursor-pointer text-white'/>
                     </Link>
                      <Link href={'https://api.whatsapp.com/send?phone=79506381313'}>
                        <FaWhatsapp className='w-5 h-5 hover:scale-120 transition-transform duration-300 cursor-pointer text-white'/>
                      </Link>
                      <FiCompass className='w-5 h-5 hover:scale-120 transition-transform duration-300 cursor-pointer text-white'/>
                     
                      <Link href={'https://t.me/KOLESA2000'}>
                           <FaTelegramPlane className='w-5 h-5 hover:scale-120 transition-transform duration-300 cursor-pointer text-white'/>
                      </Link>
                  </div>
                  <Dialog>
                      <DialogTrigger asChild><button className='py-2 px-[10px] text-[13px] text-white font-medium cursor-pointer bg-[#ea5e20] rounded-[10px] h-9 font-rubik'>            
                       Напишите нам</button>
                  </DialogTrigger>

                  <DialogContent className={'absolute top-48 py-8 min-w-[900px]'}>
                       <p className='text-[#ea5e20] font-rubik text-[22px] mb-4 font-semibold'>Обратный звонок</p>
                       <div className='grid grid-cols-2 gap-x-6'>
                         <div className='flex flex-col gap-y-6'>
                           <input type="text" className='w-full border border-[#dcdcdc] rounded-[10px] hover:border-[#ea5e20] py-2 px-[15px] focus:border-[#ea5e20] outline-none' placeholder='Имя' />
                            <input type="email" className='w-full border border-[#dcdcdc] rounded-[10px] hover:border-[#ea5e20] py-2 px-[15px] focus:border-[#ea5e20] outline-none' placeholder='E-mail' />
                             <input type="text" className='w-full border border-[#dcdcdc] rounded-[10px] hover:border-[#ea5e20] py-2 px-[15px] focus:border-[#ea5e20] outline-none' placeholder='+7 (___) ___ __ __' />
                         </div>
                         <div>
                          <textarea className='w-full border h-[173px] border-[#dcdcdc] rounded-[10px] hover:border-[#ea5e20] py-2 px-[15px] focus:border-[#ea5e20] outline-none' name="" id=""></textarea>
                         </div>
                       </div>
                       <div className='flex items-center justify-between'>
                          <div className='w-[70%] flex items-start gap-x-3'>
                              <input onClick={()=>setIsChecked(!ischecked)} type="checkbox" className="w-12 h-6 block appearance-none border border-gray-300 rounded-md checked:bg-[#ea5e20] checked:after:content-['✓'] checked:after:text-white checked:after:flex checked:after:items-center checked:after:justify-center"  />
                              <Link href={'/'} className='text-[#551A8B] leading-[12px] font-rubik text-[12px] underline'>
                                Ставя отметку, я даю свое согласие на обработку моих персональных данных в соответствии с законом №152-ФЗ "О персональных данных от 27.07.2006 и принимаю условия Политики конфиденциальности</Link>
                          </div>
                          <button className='py-2.5 px-[18px] text-[18px] text-white font-medium cursor-pointer bg-[#ea5e20] rounded-[10px] font-rubik flex items-center justify-center disabled:cursor-not-allowed disabled:bg-[#bebebe]' disabled={ischecked}>Отправить</button>
                       </div>
                  </DialogContent>
                  </Dialog>
              </div>
              <div className='flex lg:hidden items-center gap-x-2'>
                  <img className='cursor-pointer' src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjUiIHZpZXdCb3g9IjAgMCAyNCAyNSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICAgIDxwYXRoIGQ9Ik0xMS41ODM0IDIwQzE1Ljk1NTYgMjAgMTkuNSAxNi40NTU2IDE5LjUgMTIuMDgzNEMxOS41IDcuNzExMSAxNS45NTU2IDQuMTY2NjkgMTEuNTgzNCA0LjE2NjY5QzcuMjExMSA0LjE2NjY5IDMuNjY2NjkgNy43MTExIDMuNjY2NjkgMTIuMDgzNEMzLjY2NjY5IDE2LjQ1NTYgNy4yMTExIDIwIDExLjU4MzQgMjBaIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgogICAgPHBhdGggZD0iTTIwLjMzMzQgMjAuODMzNEwxOC42NjY3IDE5LjE2NjciIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=" alt="" />
                  <img className='hover:scale-120 cursor-pointer  transition-transform duration-300' src="https://www.2000koles.ru/_nuxt/static/images/header-phone-white.svg?v=1758211070892" alt="" />
                  <Link href={'/cart'}>
                     <img className='hover:scale-120 cursor-pointer  transition-transform duration-300' src="https://www.2000koles.ru/_nuxt/static/images/header-cart.svg?v=1758211070892" alt="" />
                   </Link>
              </div>
        </div>
             
        <div className='container lg:flex hidden mt-6 w-full items-center justify-between'>
          {navbarMenu && navbarMenu.map((item)=>{
             return <HoverCard key={item.id}>
             <HoverCardTrigger className='text-[#f5f5f6] text-[15px] hover:text-[#ea5e20] transition-transform flex items-center gap-x-1 font-normal cursor-pointer'><span className='font-rubik'>{item.title}</span> {item.subtitles && <IoIosArrowDown/> }
             </HoverCardTrigger>
              <HoverCardContent  side="bottom" align="start" className={'bg-white flex flex-col gap-y-2 rounded-md w-auto border-none'}>
                 {item.subtitles && item.subtitles.map((i)=>{
                  return <p className='text-[#111111] font-rubik cursor-pointer text-[15px] hover:text-[#ea5e20]'>{i}
                 </p>
                 })}
              </HoverCardContent>
        </HoverCard>
          })}
             <Link href={'/cart'} className="flex items-center gap-x-2 group">
              <span className='text-white hover:underline transition-transform'>Корзина</span>
              <img className='group-hover:scale-120 transition-transform duration-300' src="https://www.2000koles.ru/_nuxt/static/images/header-cart.svg?v=1758211070892" alt="" />
             </Link>
        </div>
    </header>
  )
}

export default Navbar
