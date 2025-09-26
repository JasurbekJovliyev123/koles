"use client"
import Link from 'next/link'
import React, { useState } from 'react'
import { CgMail } from 'react-icons/cg'
import { HiOutlineDevicePhoneMobile } from 'react-icons/hi2'
import { MdOutlinePhone } from 'react-icons/md'
import { FaWhatsapp } from "react-icons/fa6";
import { FaTelegramPlane } from "react-icons/fa";
import { Dialog,DialogContent,DialogTrigger,DialogOverlay } from '@/components/ui/dialog'
import { DialogTitle } from '@radix-ui/react-dialog'
const ContactPage = () => {
  const [ischecked,setIsChecked]=useState(true)
  return (
    <Dialog>
        <div className='min-h-[75vh] w-full py-5 pt-22 lg:pt-52' >
       <div className="container">
          <h3 className='text-[18px] mb-7 lg:text-[25px] text-[#EA5E20] font-medium font-rubik'>Контакты</h3>
          <div className='w-full p-[30px] bg-[#373F50] my-4 md:my-7 rounded-[10px] font-rubik'>
                 <div className='w-full flex md:flex-row flex-col gap-y-4 justify-between'>
                    <div className='md:flex block items-center gap-x-4'>
                        <Link className='flex gap-x-1 items-center' href={'/'}>
                          <MdOutlinePhone className='text-white w-5 h-5'/>
                          <span className='text-white text-[16px] font-rubik hover:underline transition-transform duration-300'>+7 (343) 328 6262</span>
                         </Link>
                         <Link className='flex gap-x-1 items-center' href={'/'}>
                          <HiOutlineDevicePhoneMobile className='text-white w-5 h-5'/>
                          <span className='text-white text-[16px] font-rubik hover:underline transition-transform duration-300'>+7 (904) 540 6061</span>
                         </Link>
                         <Link className='flex gap-x-1 items-center' href={'/'}>
                          <CgMail className='text-white w-5 h-5'/>
                          <span className='text-white text-[16px] font-rubik hover:underline transition-transform duration-300'>2000koles@mail.ru</span>
                         </Link>
                    </div>
                    <DialogTrigger>
                       <button className='py-2.5 px-[20px] text-[16px] text-white font-medium cursor-pointer bg-[#ea5e20] rounded-[10px] h-9 flex items-center justify-center font-rubik'>            
                       Напишите нам</button>
                    </DialogTrigger>
                 </div>
               </div>
          <p className='text-[#373F50] font-normal font-rubik mb-[2px]'>Смотрите <Link  href={'/najti-nas'} className='text-[#EA5E20] hover:underline'> видео</Link> с заездом со стороны ул. Фронтовых Бригад и ул. Старых Большевиков.</p>

          <div className='border gap-x-4 border-[#ededed] flex lg:flex-row flex-col-reverse mt-3 rounded-[10px] py-[30px] pl-5 '>
            <div className='lg:w-[40%] w-full'>
               <div className='flex items-center gap-x-3'>
                   <img className='w-6 h-6' src="https://www.2000koles.ru/api/storage/image/16544_w-60_h-60_fit-contain.webp" alt="" />
                   <p className='text-[#EA5E20] text-[18px] cursor-pointer font-medium'>Офис, склад, шиномонтаж</p>
               </div>
               <div className='flex items-center my-2 gap-x-2'>
                  <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICAgIDxwYXRoIGQ9Ik0xNi42NjczIDkuOTk5OTJDMTYuNjY3MyAxMy42Nzk5IDEzLjY4MDYgMTYuNjY2NiAxMC4wMDA3IDE2LjY2NjZDNi4zMjA2NSAxNi42NjY2IDMuMzMzOTggMTMuNjc5OSAzLjMzMzk4IDkuOTk5OTJDMy4zMzM5OCA2LjMxOTkyIDYuMzIwNjUgMy4zMzMyNSAxMC4wMDA3IDMuMzMzMjVDMTMuNjgwNiAzLjMzMzI1IDE2LjY2NzMgNi4zMTk5MiAxNi42NjczIDkuOTk5OTJaIiBzdHJva2U9ImJsYWNrIiBzdHJva2Utd2lkdGg9IjEuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+CiAgICA8cGF0aCBkPSJNMTIuNDczOSAxMi4xMTk5TDEwLjQwNzIgMTAuODg2NkMxMC4wNDcyIDEwLjY3MzMgOS43NTM5MSAxMC4xNTk5IDkuNzUzOTEgOS43Mzk5MlY3LjAwNjU5IiBzdHJva2U9ImJsYWNrIiBzdHJva2Utd2lkdGg9IjEuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=" alt="" />
                  <div>
                      <p className='text-[#373F50] font-medium font-rubik'>с 9.00 до 21.00 каждый день</p>
                      <p className='text-[#373F50] -mt-[6px] font-normal font-rubik mb-[2px]'>(без выходных и перерывов)</p>
                  </div>
               </div>
               <div className='flex items-center my-2 gap-x-2'>
                  <img className='w-6 h-6' src="https://www.2000koles.ru/_nuxt/assets/img/svg/common/map-pin.svg?v=1758211070892" alt="" />
                  <p className='text-[#373F50] font-medium font-rubik'>г. Екатеринбург, ул. Старых Большевиков, 1</p>
               </div>
               <div className='flex items-center my-2 gap-x-2'>
                  <MdOutlinePhone className='w-5 h-5 text-[#373F50]'/>
                  <Link href={'/'} className='text-[#373F50] cursor-pointer hover:text-[#EA5E20] font-medium font-rubik'>+7 (343) 328 6262</Link>
               </div>
               <div className='flex items-center my-2 gap-x-2'>
                   <div className='flex gap-x-1 items-center'>
                        <HiOutlineDevicePhoneMobile className='w-5 h-5'/>
                        
                         <Link href={'https://api.whatsapp.com/send?phone=79506381313'}><FaWhatsapp className='w-5 h-5'/></Link>
                         <Link href={'https://t.me/+79045406061'}><FaTelegramPlane className='w-5 h-5'/></Link>
                         
                   </div>
                  <div>
                      <Link href={'/'} className='text-[#373F50] hover:text-[#EA5E20] font-medium font-rubik'>+7 (904) 540 6061</Link>
                      <p className='text-[#373F50] -mt-[6px] font-normal font-rubik mb-[2px]'> Интернет магазин
          </p>
                  </div>
               </div>
               <div className='flex items-center my-2 gap-x-2'>
                   <div className='flex gap-x-1 items-center'>
                        <HiOutlineDevicePhoneMobile className='w-5 h-5'/>
                        
                         <Link href={'https://api.whatsapp.com/send?phone=79506381313'}><FaWhatsapp className='w-5 h-5'/></Link>                    
                   </div>
                  <div>
                      <Link href={'/'} className='text-[#373F50] hover:text-[#EA5E20] font-medium font-rubik'>+7 (953) 052 1919</Link>
                      <p className='text-[#373F50] -mt-[6px] leading-5 font-normal font-rubik mb-[2px]'>
            Отдел выкупа и продажи б/у автошин и автодисков
          </p>
                  </div>
               </div>
               <div className='flex items-center my-2 gap-x-2'>
                   <div className='flex gap-x-1 items-center'>
                        <HiOutlineDevicePhoneMobile className='w-5 h-5'/>
                        
                         <Link href={'https://api.whatsapp.com/send?phone=79506381313'}><FaWhatsapp className='w-5 h-5'/></Link>                    
                   </div>
                  <div>
                      <Link href={'/'} className='text-[#373F50] hover:text-[#EA5E20] font-medium font-rubik'>+7 (953) 043 0033</Link>
                      <p className='text-[#373F50] -mt-[6px] leading-5 font-normal font-rubik mb-[2px]'>Отдел датчиков давления в шинах </p>
                  </div>
               </div>
               <div className='flex items-center my-2 gap-x-2'>
                  <MdOutlinePhone className='w-5 h-5 text-[#373F50]'/>
                  <Link href={'/'} className='text-[#373F50] cursor-pointer hover:text-[#EA5E20] font-medium font-rubik'>+7 (343) 201 1313</Link>
               </div>
               <div className=''>
                 <Link className='text-[#373F50] underline text-[15px] mr-2 cursor-pointer font-medium font-rubik' href={'/'}>Шины,диски новые и б/у</Link>
                  <Link className='text-[#373F50] underline text-[15px] mr-2 cursor-pointer font-medium font-rubik' href={'/'}>Покупка б/у</Link>
                  <Link className='text-[#373F50] underline text-[15px] cursor-pointer font-medium font-rubik' href={'/'}>Шиномонтаж</Link>
                  <Link className='text-[#373F50] underline text-[15px] mr-2 cursor-pointer font-medium font-rubik' href={'/'}>Ремонт дисков</Link>
                  <Link className='text-[#373F50] underline text-[15px] mr-2 cursor-pointer font-medium font-rubik' href={'/'}>Ремонт шин</Link>
                  <Link className='text-[#373F50] underline text-[15px] cursor-pointer font-medium font-rubik' href={'/'}>Хранение</Link>
                  <Link href='/' className='text-[#373F50] underline text-[15px] cursor-pointer font-medium font-rubik'>Окраска дисков</Link>
               </div>
            </div>
            <div className='lg:w-[60%] w-full'>
                      <div className='w-full'>

      <iframe
        title="Yekaterinburg — Yandex Maps"
        src="https://yandex.uz/map-widget/v1/?from=mapframe&ll=60.598570%2C56.878605&mode=usermaps&source=mapframe&um=constructor%3A1d8e1aaa73c8012be8a226de754e2e4ee9c134b6aa94e815e8b196b4c4490b33&utm_source=mapframe&z=11"
        width="100%"
        height="400"
        frameBorder="1"
        allowFullScreen
        style={{ position: "relative" }}
      />
                      </div>
                      <div className="flex items-center mt-4 gap-x-4">
                            <img className='rounded-[10px]' src="https://www.2000koles.ru/api/storage/image/50_w-64_h-50_fit-crop.webp" width="64" height="50" loading="lazy"/>
                            <img className='rounded-[10px]' src="https://www.2000koles.ru/api/storage/image/42_w-64_h-50_fit-crop.webp" width="64" height="50" loading="lazy"/>
                            <img className='rounded-[10px]' src="https://www.2000koles.ru/api/storage/image/17_w-64_h-50_fit-crop.webp" width="64" height="50" loading="lazy"/>
                            <img className='rounded-[10px]' src="https://www.2000koles.ru/api/storage/image/19_w-64_h-50_fit-crop.webp" width="64" height="50" loading="lazy"/>
                        </div>
            </div>
          </div>

          <div className='border border-[#ededed] rounded-[10px] p-5 md:p-7 mt-5'>
              <p className='text-[#EA5E20] text-[18px] mb-4'>Юридические реквизиты:</p>
              <div className='w-full grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 justify-between'>
                  <div>
                     <p className='text-[#373F50] font-medium font-rubik mb-3'>ООО «РМаркет»</p>
                     <p className='text-[#373F50] font-normal font-rubik mb-3'><span>ИНН/КПП:</span> <span className='text-[#373F50] font-medium font-rubik mb-3'>6658462580/667801001</span></p>
                     <p className='text-[#373F50] font-normal font-rubik mb-3'><span>ОГРН:</span> <span className='text-[#373F50] font-medium font-rubik mb-3'>1146658016262</span></p>
                     <p className='text-[#373F50] font-normal font-rubik mb-3'><span>ОКПО:</span> <span className='text-[#373F50] font-medium font-rubik mb-3'>35156951</span></p>
                  </div>
                  <div>
                     <p className='text-[#373F50] font-medium font-rubik mb-3'>ООО «2000 КОЛЕС»</p>
                     <p className='text-[#373F50] font-normal font-rubik mb-3'><span>ИНН/КПП:</span> <span className='text-[#373F50] font-medium font-rubik mb-3'>6686045155/668601001</span></p>
                     <p className='text-[#373F50] font-normal font-rubik mb-3'><span>ОГРН:</span> <span className='text-[#373F50] font-medium font-rubik mb-3'>1146686005817</span></p>
                     <p className='text-[#373F50] font-normal font-rubik mb-3'><span>ОКПО:</span> <span className='text-[#373F50] font-medium font-rubik mb-3'>15050417</span></p>
                  </div>
                  <div>
                     <p className='text-[#373F50] font-medium font-rubik mb-3'>ИП Граур А.Е.</p>
                     <p className='text-[#373F50] font-normal font-rubik mb-3'><span>ИНН/КПП:</span> <span className='text-[#373F50] font-medium font-rubik mb-3'>667354849039</span></p>
                     <p className='text-[#373F50] font-normal font-rubik mb-3'><span>ОГРН:</span> <span className='text-[#373F50] font-medium font-rubik mb-3'>324665800125301</span></p>
                  </div>
              </div>
          </div>

          <div className='w-full p-[30px] bg-[#373F50] my-4 md:my-7 rounded-[10px] font-rubik'>
                 <p className='text-white text-[16px] md:text-[18px] mb-7'>У вас есть замечания или вопросы?</p>
                 <div className='w-full flex md:flex-row flex-col gap-y-4 justify-between'>
                    <div className='md:flex block items-center gap-x-4'>
                        <Link className='flex gap-x-1 items-center' href={'/'}>
                          <MdOutlinePhone className='text-white w-5 h-5'/>
                          <span className='text-white text-[16px] font-rubik hover:underline transition-transform duration-300'>+7 (343) 328 6262</span>
                         </Link>
                         <Link className='flex gap-x-1 items-center' href={'/'}>
                          <HiOutlineDevicePhoneMobile className='text-white w-5 h-5'/>
                          <span className='text-white text-[16px] font-rubik hover:underline transition-transform duration-300'>+7 (904) 540 6061</span>
                         </Link>
                         <Link className='flex gap-x-1 items-center' href={'/'}>
                          <CgMail className='text-white w-5 h-5'/>
                          <span className='text-white text-[16px] font-rubik hover:underline transition-transform duration-300'>2000koles@mail.ru</span>
                         </Link>
                    </div>
                    <DialogTrigger>
                       <button className='py-2.5 px-[20px] text-[16px] text-white font-medium cursor-pointer bg-[#ea5e20] rounded-[10px] h-9 flex items-center justify-center font-rubik'>            
                       Напишите нам</button>
                    </DialogTrigger>
                 </div>
               </div>
       </div>
    </div>
      <DialogContent className={'absolute top-48 py-8 min-w-[900px]'}>
         <DialogTitle></DialogTitle>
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
  )
}

export default ContactPage
