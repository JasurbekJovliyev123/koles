import React from 'react'
import { Tabs,TabsList,TabsTrigger,TabsContent } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectSeparator, SelectTrigger, SelectValue } from '@/components/ui/select'
import Carousel from '@/components/Carusel'
import { Separator } from '@/components/ui/separator'
import Tires from '@/components/Tires'
import Services from '@/components/Services'
import PopularTires from '@/components/PopularTires'
import Brends from '@/components/Brends'
import Information from '@/components/Information'
import Wheels from '@/components/Wheels'
const HomePage = () => {
  return (
    <div>
      <div className='w-full lg:bg-[linear-gradient(277.54deg,#fff0e9_45.19%,#ebedee_97.5%)] pt-[68px] md:pt-24 lg:pt-54'>
         <div className='max-w-[1240px]  mx-auto flex lg:flex-row flex-col-reverse gap-x-5'>
              <div className='flex- px-5 min-w-[50%]'>
                        <Tabs defaultValue="Подбор шин" className="w-auto bg-white pt-0 rounded-2xl">
                              <TabsList className={'w-full py-7 bg-[#F5F5F6]'}>
                                <TabsTrigger className={' md:text-[18px] text-sm shadow-none w-full ring-0 focus:shadow-none focus:ring-0 cursor-pointer text-[#373F50] py-7 hover:text-[#EA5E20]'} value="Подбор шин">Подбор шин</TabsTrigger>
                                <TabsTrigger className={'md:text-[18px] text-sm  py-7 cursor-pointer text-[#373F50] hover:text-[#EA5E20]'}  value="Подбор дисков">Подбор дисков</TabsTrigger>
                                <TabsTrigger className={'md:text-[18px] text-sm  py-7 cursor-pointer text-[#373F50] hover:text-[#EA5E20]'}  value="Подбор по авто">Подбор по авто</TabsTrigger>
                              </TabsList>
                              <TabsContent className={'bg-white relative p-5 shadow-none grid gap-y-5 gap-x-7 md:grid-cols-2 grid-cols-1 pb-20'} value="Подбор шин">
                                   <div className='flex flex-col gap-y-3'>
                                        <Select className='cursor-pointer'>
                                      <SelectTrigger className="border-[#ededed] h-[40px] w-full hover:border-1 hover:border-[#EA5E20] cursor-pointer">
                                        <SelectValue className='text-[#373F50] placeholder:text-gray-100' placeholder="Ширина" />
                                      </SelectTrigger>
                                      <SelectContent className={'bg-white'}>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="12.5">12.5</SelectItem> 
                                        
                                        <hr className='text-gray-500'/>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="dark">10</SelectItem><hr className='text-gray-500'/>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="system">10.5</SelectItem><hr className='text-gray-500'/>
                                      </SelectContent>
                                    </Select>
                                    <Select className='cursor-pointer'>
                                      <SelectTrigger className="border-[#ededed] w-full  hover:border-1 hover:border-[#EA5E20] cursor-pointer">
                                        <SelectValue className='text-[#373F50] placeholder:text-gray-100' placeholder="Профиль" />
                                      </SelectTrigger>
                                      <SelectContent className={'bg-white'}>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="12.5">12</SelectItem> 
                                        
                                        <hr className='text-gray-500'/>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="dark">13</SelectItem><hr className='text-gray-500'/>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="system">14</SelectItem><hr className='text-gray-500'/>
                                      </SelectContent>
                                    </Select>
                                    <Select className='cursor-pointer'>
                                      <SelectTrigger className="border-[#ededed] w-full hover:border-1 hover:border-[#EA5E20] cursor-pointer">
                                        <SelectValue className='text-[#373F50] placeholder:text-gray-100' placeholder="Диаметр" />
                                      </SelectTrigger>
                                      <SelectContent className={'bg-white'}>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="12.5">12</SelectItem> 
                                        
                                        <hr className='text-gray-500'/>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="dark">13</SelectItem><hr className='text-gray-500'/>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="system">14</SelectItem><hr className='text-gray-500'/>
                                      </SelectContent>
                                    </Select>
                                    <Select className='cursor-pointer'>
                                      <SelectTrigger className="border-[#ededed] w-full hover:border-1 hover:border-[#EA5E20] cursor-pointer">
                                        <SelectValue className='text-[#373F50] placeholder:text-gray-100' placeholder="Производитель" />
                                      </SelectTrigger>
                                      <SelectContent className={'bg-white'}>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="12.5">AVATRYE</SelectItem> 
                                        
                                        <hr className='text-gray-500'/>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="dark">Accelera</SelectItem><hr className='text-gray-500'/>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="system">Achiles</SelectItem><hr className='text-gray-500'/>
                                      </SelectContent>
                                    </Select>
                                   </div>
                                    <div className='flex flex-col gap-y-3'>
                                      <Select className='cursor-pointer'>
                                      <SelectTrigger className="border-[#ededed] w-full hover:border-1 hover:border-[#EA5E20] cursor-pointer">
                                        <SelectValue className='text-[#373F50] placeholder:text-gray-100' placeholder="Сезон" />
                                      </SelectTrigger>
                                      <SelectContent className={'bg-white'}>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="12.5">Всесезонная</SelectItem> 
                                        
                                        <hr className='text-gray-500'/>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="dark">Зима</SelectItem><hr className='text-gray-500'/>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="system">Лето</SelectItem><hr className='text-gray-500'/>
                                      </SelectContent>
                                    </Select>
                                    <Select className='cursor-pointer'>
                                      <SelectTrigger className="border-[#ededed] w-full hover:border-1 hover:border-[#EA5E20] cursor-pointer">
                                        <SelectValue className='text-[#373F50] placeholder:text-gray-100' placeholder="Шипы" />
                                      </SelectTrigger>
                                      <SelectContent className={'bg-white'}>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="12.5">Без шипов</SelectItem> 
                                        
                                        <hr className='text-gray-500'/>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="dark">Шипованные</SelectItem><hr className='text-gray-500'/>
                                        
                                      </SelectContent>
                                    </Select>
                                    <Select className='cursor-pointer'>
                                      <SelectTrigger className="border-[#ededed] w-full hover:border-1 hover:border-[#EA5E20] cursor-pointer">
                                        <SelectValue className='text-[#373F50] placeholder:text-gray-100' placeholder="Тип шины" />
                                      </SelectTrigger>
                                      <SelectContent className={'bg-white'}>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="12.5">AT (All Terrain)</SelectItem> 
                                        
                                        <hr className='text-gray-500'/>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="dark">MT (Mud Terrain)</SelectItem><hr className='text-gray-500'/>
                                        
                                      </SelectContent>
                                    </Select>
                                    </div>
                                    <button className='py-2 w-[252px] absolute right-5 bottom-5 px-[10px] text-[16px] font-sans text-white font-medium cursor-pointer bg-[#ea5e20] rounded-[10px] h-9 font-rubik'>            
                                            Найти шины
                                        </button>
                              </TabsContent>
                              <TabsContent className={'bg-white relative p-5 shadow-none grid gap-y-5 gap-x-7 md:grid-cols-2 grid-cols-1 pb-20'} value="Подбор дисков">
                                   <div className='flex flex-col gap-y-3'>
                                        <Select className='cursor-pointer'>
                                      <SelectTrigger className="border-[#ededed] h-[40px] w-full hover:border-1 hover:border-[#EA5E20] cursor-pointer">
                                        <SelectValue className='text-[#373F50] placeholder:text-gray-100' placeholder="Ширина" />
                                      </SelectTrigger>
                                      <SelectContent className={'bg-white'}>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="12.5">12.5</SelectItem> 
                                        
                                        <hr className='text-gray-500'/>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="dark">10</SelectItem><hr className='text-gray-500'/>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="system">10.5</SelectItem><hr className='text-gray-500'/>
                                      </SelectContent>
                                    </Select>
                                    <Select className='cursor-pointer'>
                                      <SelectTrigger className="border-[#ededed] w-full  hover:border-1 hover:border-[#EA5E20] cursor-pointer">
                                        <SelectValue className='text-[#373F50] placeholder:text-gray-100' placeholder="Профиль" />
                                      </SelectTrigger>
                                      <SelectContent className={'bg-white'}>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="12.5">12</SelectItem> 
                                        
                                        <hr className='text-gray-500'/>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="dark">13</SelectItem><hr className='text-gray-500'/>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="system">14</SelectItem><hr className='text-gray-500'/>
                                      </SelectContent>
                                    </Select>
                                    <Select className='cursor-pointer'>
                                      <SelectTrigger className="border-[#ededed] w-full hover:border-1 hover:border-[#EA5E20] cursor-pointer">
                                        <SelectValue className='text-[#373F50] placeholder:text-gray-100' placeholder="ET (вылет)" />
                                      </SelectTrigger>
                                      <SelectContent className={'bg-white'}>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="12.5">12</SelectItem> 
                                        
                                        <hr className='text-gray-500'/>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="dark">13</SelectItem><hr className='text-gray-500'/>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="system">14</SelectItem><hr className='text-gray-500'/>
                                      </SelectContent>
                                    </Select>
                                    
                                   </div>
                                    <div className='flex flex-col gap-y-3'>
                                      <Select className='cursor-pointer'>
                                      <SelectTrigger className="border-[#ededed] w-full hover:border-1 hover:border-[#EA5E20] cursor-pointer">
                                        <SelectValue className='text-[#373F50] placeholder:text-gray-100' placeholder="СеPCD (разболтовка)" />
                                      </SelectTrigger>
                                      <SelectContent className={'bg-white'}>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="12.5">Всесезонная</SelectItem> 
                                        
                                        <hr className='text-gray-500'/>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="dark">Зима</SelectItem><hr className='text-gray-500'/>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="system">Лето</SelectItem><hr className='text-gray-500'/>
                                      </SelectContent>
                                    </Select>
                                    <Select className='cursor-pointer'>
                                      <SelectTrigger className="border-[#ededed] w-full hover:border-1 hover:border-[#EA5E20] cursor-pointer">
                                        <SelectValue className='text-[#373F50] placeholder:text-gray-100' placeholder="Производитель" />
                                      </SelectTrigger>
                                      <SelectContent className={'bg-white'}>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="12.5">Без шипов</SelectItem> 
                                        
                                        <hr className='text-gray-500'/>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="dark">Шипованные</SelectItem><hr className='text-gray-500'/>
                                        
                                      </SelectContent>
                                    </Select>
                                    <Select className='cursor-pointer'>
                                      <SelectTrigger className="border-[#ededed] w-full hover:border-1 hover:border-[#EA5E20] cursor-pointer">
                                        <SelectValue className='text-[#373F50] placeholder:text-[#888698]' placeholder="DIA (ДЦО)" />
                                      </SelectTrigger>
                                      <SelectContent className={'bg-white'}>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="12.5">AT (All Terrain)</SelectItem> 
                                        
                                        <hr className='text-gray-500'/>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="dark">MT (Mud Terrain)</SelectItem><hr className='text-gray-500'/>
                                        
                                      </SelectContent>
                                    </Select>
                                    </div>
                                    <button className='py-2 w-[252px] absolute right-5 bottom-5 px-[10px] text-[16px] font-rubik flex items-center justify-center text-white font-medium cursor-pointer bg-[#ea5e20] rounded-[10px] h-9 font-rubik'>            
                                            Найти диски
                                        </button>
                              </TabsContent>
                              <TabsContent className={'bg-white relative p-5 shadow-none grid gap-y-5 gap-x-7 md:grid-cols-2 grid-cols-1 pb-20'} value="Подбор по авто">
                                   <div className='flex flex-col gap-y-3'>
                                        <Select className='cursor-pointer'>
                                      <SelectTrigger className="border-[#ededed] h-[40px] w-full hover:border-1 hover:border-[#EA5E20] cursor-pointer">
                                        <SelectValue className='text-[#373F50] placeholder:text-gray-100' placeholder="Марка" />
                                      </SelectTrigger>
                                      <SelectContent className={'bg-white'}>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="12.5">12.5</SelectItem> 
                                        
                                        <hr className='text-gray-500'/>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="10">10</SelectItem><hr className='text-gray-500'/>
                                        <SelectItem className={'hover:text-[#EA5E20] m-0 py-[2px] cursor-pointer'} value="10.5">10.5</SelectItem><hr className='text-gray-500'/>
                                      </SelectContent>
                                    </Select>
                                    <Select className='cursor-pointer'>
                                  
                                      <input className="border-[#ededed] border-1 rounded-[10px] px-3 h-[40px] w-full hover:border-1 outline-none focus:border-[#EA5E20] hover:border-[#EA5E20] cursor-pointer"  type="email" placeholder="Год" />
                                    </Select>
                                   </div>
                                    <div className='flex flex-col gap-y-3'>
                                      <Select className='cursor-pointer'>
                                      <input className="border-[#ededed] border-1 rounded-[10px] px-3 h-[40px] w-full hover:border-1 outline-none focus:border-[#EA5E20] hover:border-[#EA5E20] cursor-pointer"  type="email" placeholder="Модель" />
                                    </Select>
                                    <Select className='cursor-pointer'>
                                        <input className="border-[#ededed] border-1 rounded-[10px] px-3 h-[40px] w-full hover:border-1 outline-none focus:border-[#EA5E20] hover:border-[#EA5E20] cursor-pointer"  type="email" placeholder="Модификация" />
                                    </Select>
                                   
                                    </div>
                                    

                                     <div className='lg:w-[580px] mt-3 md:mt-8 flex gap-y-3 flex-col md:flex-row justify-between gap-x-8 items-center'>
                                      <button className='flex w-full flex-1 py-2.5 h-[44px] rounded-[10px] items-center gap-x-3 justify-center cursor-pointer bg-[#EA5E20]'>
                                        <img className='' src="https://www.2000koles.ru/_nuxt/assets/img/svg/common/car-disk-white.svg?v=1758211070892"/>
                                        <span className='text-white text-rubik font-medium'> Найти диски</span>
                                      </button>
                                       <button className='flex w-full py-2.5 flex-1 h-[44px] rounded-[10px] items-center gap-x-3 cursor-pointer justify-center bg-[#373F50]'>
                                        <img className='' src="https://www.2000koles.ru/_nuxt/assets/img/svg/common/car-tire-white.svg?v=1758211070892"/>
                                        <span className='text-white text-rubik font-medium'>Найти шины</span>
                                      </button>
                                   </div>
                              </TabsContent>
                             
                            </Tabs>
              </div>
              <div className='flex-1'>
               <Carousel/>
              </div>
         </div>
      </div>
      <Tires/>
      <Services/>
              <div className='container mb-24'>

          <video className='lg:h-[675px]' src="https://www.2000koles.ru/storage/img-4709-eff4842d-1_be1202b5.mp4" width="100%" autoPlay="" loop="" muted="">
  Ваш браузер не поддерживает тег <code>video</code>.
</video>
              </div>
      <PopularTires/>
      <Brends/>
      <Wheels/>
      <Information/>
    </div>
  )
}

export default HomePage
