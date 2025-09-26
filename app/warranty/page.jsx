"use client"
import { Dialog,DialogContent,DialogTrigger,DialogTitle } from '@/components/ui/dialog'
import React, { useState } from 'react'
import { CgMail } from 'react-icons/cg'
import { HiOutlineDevicePhoneMobile } from 'react-icons/hi2'
import { MdOutlinePhone } from 'react-icons/md'
import Link from 'next/link'
import { requirements,carInsurance } from '@/constans'
const Warranty = () => {
  const [ischecked,setIsChecked]=useState(true)
  return (
    <Dialog>
      <div className='min-h-[75vh] w-full py-5 pt-22 lg:pt-52'>
        <div className="container">
           <p className='text-[18px] mb-4  lg:mb-7 lg:text-[25px] text-[#EA5E20] font-medium font-rubik'>Гарантии</p>
           <p className='text-[16px] font-medium font-rubik mb-4 text-black'>Основные условия гарантии и требования к эксплуатации  результатов работ</p>
           <div className='flex flex-col gap-y-2'>
             {requirements && requirements.map((item)=>{
               return <p className='md:text-[16px] text-sm md:leading-[25px] leading-[22px] font-rubik text-[#373F50]' key={item}>{item}</p>
           })}
           </div>
            <p className='text-[16px] font-medium font-rubik my-4 text-[#373F50]'>Основные условия гарантии для автодисков и автошин</p>
            <p className='text-[14px]  font-rubik my-2 text-[#373F50]'>Колесное ателье информирует Покупателя  о специфических  условиях гарантии и требованиях к эксплуатации автомобильных дисков и автомобильных шин:</p>
            {carInsurance && carInsurance.map((item)=>{
              return <p className='text-[14px] md:leading-[25px] leading-[23px] flex gap-x-1 font-rubik my-2 text-[#373F50]' key={item}>
                <span className='w-[6px] h-[6px] bg-[#EA5E20] rounded-full'></span>
                <span>{item}</span></p>
            })}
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

export default Warranty
