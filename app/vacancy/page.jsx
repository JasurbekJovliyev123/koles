import Link from 'next/link'
import React from 'react'
import { IoIosArrowForward } from 'react-icons/io'

const Vacansy = () => {
  return (
    <div className='min-h-[75vh] w-full py-5 pt-22 lg:pt-54'>
          <div className="container">
              <div className='flex mb-8 font-rubik gap-x-1 items-center'>
                  <Link className='text-[#939393] hover:text-[#EA5E20] transition-transform duration-300 text-[12px]' href={'/'}>
                  Главная  
                </Link>
                <IoIosArrowForward className='text-[12px] text-[#939393]'/>
                <Link className='text-[#939393] hover:text-[#EA5E20] transition-transform duration-300 text-[12px]' href={'/about'}>О компании </Link>
                <IoIosArrowForward className='text-[12px] text-[#939393]'/>
                <span className='text-[#000] text-[12px]'>Наши вакансии</span>
              </div>

          <h3 className='text-[18px] mb-5 lg:text-[25px] text-[#EA5E20] font-medium font-rubik'>Открытые вакансии</h3>
          <p className='text-[18px] mb-5 ml-3 text-[#EA5E20] font-rubik'>Приглашаем вас стать частью нашей команды! Нам нужны:</p>
          <p className='text-[18px] mb-5 font-medium text-[#EA5E20] font-rubik'>Шиномонтажник  150 000 - 270 000 рублей</p>
          <p className='text-[#373F50] font-normal font-rubik mb-2.5'>Один из лучших колесных центров города (работаем с 2008 года) приглашает на <span className='font-medium'>СЕЗОННУЮ</span> или <span className='font-medium'>ПОСТОЯННУЮ</span> работу сотрудников шиномонтажа <span className='font-medium'>С ОПЫТОМ РАБОТЫ</span>.</p>
          <p className='text-[#373F50] font-normal font-rubik mb-2.5'>Удобное расположение, тёплое помещение, современные станки с лифтами.</p>
          <p className='text-[#373F50] font-normal font-rubik mb-4'>У нас всегда большой поток клиентов и собственная клиентская база, достойная оплата независимо от сезона.</p>
            <p className='text-[#373F50] font-normal font-rubik mb-2.5'>Мы предлагаем:</p>
          </div>
    </div>
  )
}

export default Vacansy
