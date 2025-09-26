import { comments, options } from '@/constans'
import Link from 'next/link'
import React from 'react'
import { IoIosArrowForward } from 'react-icons/io'
import { MdOutlinePhone } from "react-icons/md";
import { HiOutlineDevicePhoneMobile } from "react-icons/hi2";
import { CgMail } from "react-icons/cg";
const About = () => {
  return (
    <div className='min-h-[75vh] w-full py-5 pt-22 lg:pt-54 bg-[#f5f5f6]'>
         <div className='container'>
                <div className='flex  font-rubik gap-x-1 items-center'>
                  <Link className='text-[#939393] hover:text-[#EA5E20] transition-transform duration-300 text-[12px]' href={'/'}>
                  Главная  
                </Link>
                <IoIosArrowForward className='text-[12px] text-[#939393]'/>
                <span className='text-[#000] text-[12px]'>О компании</span>
              </div>

           
                <div className=''>
                    <p className='text-[18px] lg:text-[25px] my-5 text-[#EA5E20] font-medium mb-5 font-rubik'>
                      О компании
                    </p>
                    <div className='lg:flex block items-start gap-x-5'>
                      <div className='lg:w-[60%] w-full'>
                        <video src="https://www.2000koles.ru/storage/img-4709-eff4842d-1_be1202b5.mp4" width="100%" autoPlay="" loop="" muted="">
                      Ваш браузер не поддерживает тег <code>video</code>.
                    </video>
                        <div className='mt-6'>
                              <p className='font-rubik text-[16px] mb-2 md:mb-4 text-black font-medium'>История</p>
                              <p className='text-[#373F50] font-rubik text-sm md:text-[16px] leading-[23px] md:leading-[25px] mb-3'>Интернет-магазин шин и дисков "2000колес" г. Екатеринбург - это не только продажа летних и зимних шин и автодисков, но и шиномонтажная мастерская с полным комплексом услуг: шиномонтаж, реставрация, восстановление, правка и покраска дисков, аргоновая сварка и ремонт дисков любой сложности.</p>
                                                  <p className='font-rubik text-[16px] mb-2 md:mb-4 text-black font-medium'>Миссия</p>
                              <p className='text-[#373F50] leading-[23px] md:leading-[25px] font-rubik text-sm md:text-[16px] mb-3'>Из года в год мы развиваемся, для того, чтобы предоставлять только качественные услуги всем тем, кто нам доверяет. Обратившись в наш интернет-магазин шин и дисков впервые, Вы услышите много вопросов. Ответы на них помогут нам порекомендовать шины, которые соответствуют не только марке Вашего автомобиля или мотоцикла, но и Вашему характеру, манере езды, условиям эксплуатации и хранения и предпочтениям в дизайне. У нас Вы всегда сможете подобрать и купить шины и диски с доставкой, которые подходят Вашему автомобилю. Интернет-магазин шин и дисков "2000колес" – это место, где Вас слышат, Вашим мнением интересуются и учитывают его. На сегодняшний день это Ваши возможности: подобрать и купить шины и диски по низкой цене с доставкой; заказать уникальные диски, выяснить, что редкая авторезина может быть доставлена быстро и по хорошей цене; купить автопокрышки самостоятельно, используя подбор шин и дисков по марке автомобиля, параметрам или воспользовавшись консультацией специалиста нашего интернет-магазина; подобрать альтернативный типоразмер колес, используя шинный калькулятор; на месте, сразу после покупки, воспользоваться услугами нашего шиномонтажа; при необходимости отремонтировать шины или воспользоваться услугой правка дисков; приобрести аккумуляторы известных производителей; по лояльным ценам наши клиенты могут воспользоваться такими видами услуг, как: аргоновая сварка, алмазная проточка лицевой части диска, гидроабразивная и пескоструйная очистка металлов, порошковая покраска дисков, покраска кенгурятников, силовых бамперов и фаркопов.</p>
                                                  <p className='font-rubik text-[16px] mb-2 md:mb-4 text-black font-medium'>Руководство</p>
                              <p className='text-[#373F50] leading-[23px] md:leading-[25px] font-rubik text-sm md:text-[16px] mb-2'>Цель нашего интернет-магазина шин и дисков – выполнить работу таким образом, чтобы клиент, обратившийся первые, остался с нами надолго. Разбираясь в деле, которое любим, мы способны избавить Вас от затрат времени и сил на поиск дисков или автошин, сравнения цен, выяснения деталей. Наши специалисты внимательно отслеживают все новинки на рынке, следят за тестами и обзорами, проходят обучение и постоянно повышают квалификацию. Они участвуют в специализированных мероприятиях и отслеживают обратную связь, общаясь с клиентами, которые приобрели у нас автошины или моторезину.</p>
                              <p className='text-[#373F50] leading-[23px] md:leading-[25px] font-rubik text-sm md:text-[16px]'>Благодаря нашему многолетнему опыту мы можем предложить Вам низкие цены, по которым Вы сможете приобрести авторезину, автодиски и мотошины. Огромный ассортимент летних, зимних шин и дисков (более 50 000 товаров) позволяет подобрать варианты от бюджетных до самых дорогих. В числе клиентов компании – владельцы автомобилей для семьи, для спорта, для поездок на дачу или на охоту, мотоциклисты и скутеристы. Обладатели самых дорогих машин приезжают в 2000 колес, чтобы заказать эксклюзивные автодиски, подобрать шины. Все услуги могут идти в комплексе: авторезина, диски, порошковая покраска различных деталей, покраска дисков, аргоновая сварка и многое другое.</p>
                        </div>
                      </div>

                      <div className='lg:w-[40%] w-full'>
                        <p className='text-[#000] text-[16px] font-medium mb-4 font-rubik'>Отзывы о компании 2000 колес</p>
                        <div className='p-5 rounded-[10px] w-full border border-[#ededed]'>
                            <div className='flex justify-between items-center'>
                                <Link href={'https://yandex.uz/maps/org/2000_koles/18384588790/?ll=60.636929%2C56.883711&utm_content=org-name&utm_medium=reviews&utm_source=maps-reviews-widget&z=16'} className='text-[20px] hover:text-blue-600 text-[#000] font-medium cursor-pointer hover: font-rubik'>2000 Колес</Link>
                                <Link className='text-[14px] text-gray-400 hover:text-[#1f1f1f] font-medium cursor-pointer hover: font-rubik' href={'https://yandex.uz/maps/10331/karshi/?ll=65.789979%2C38.841605&utm_content=logo&utm_medium=reviews&utm_source=maps-reviews-widget&z=7'}>
                                    Яндекс Карты
                                </Link>
                            </div>

                            <div className='flex items-center gap-x-2'>
                                <p className='text-black text-[40px] font-rubik'>5,0</p>
                                <div>
                                    <p className='flex'>
                                      <img src="https://yastatic.net/s3/front-maps-static/maps-front-org-badge-api/22/out/assets/_/178df0f18f6025c2e764130c7d1ac463.svg" alt="" />
                                      <img src="https://yastatic.net/s3/front-maps-static/maps-front-org-badge-api/22/out/assets/_/178df0f18f6025c2e764130c7d1ac463.svg" alt="" />
                                      <img src="https://yastatic.net/s3/front-maps-static/maps-front-org-badge-api/22/out/assets/_/178df0f18f6025c2e764130c7d1ac463.svg" alt="" />
                                      <img src="https://yastatic.net/s3/front-maps-static/maps-front-org-badge-api/22/out/assets/_/178df0f18f6025c2e764130c7d1ac463.svg" alt="" />
                                      <img src="https://yastatic.net/s3/front-maps-static/maps-front-org-badge-api/22/out/assets/_/178df0f18f6025c2e764130c7d1ac463.svg" alt="" />
                                    </p>
                                    <Link href={'https://yandex.uz/maps/org/2000_koles/18384588790/reviews/?ll=60.636929%2C56.883711&utm_content=rating&utm_medium=reviews&utm_source=maps-reviews-widget&z=16'} className='text-[#999999] text-[14px] cursor-pointer hover:text-blue-500'>347 отзывов • 793 оценки</Link>
                                </div>
                            </div>

                            <div className='bg-[#F6F6F6] flex items-center justify-center gap-x-2 rounded-[10px] p-2.5 w-full'>

                              <p className='text-[16px] font-medium text-black'>Поставьте нам оценку</p>
                              <Link href={'https://yandex.uz/maps/org/2000_koles/18384588790/reviews/?ll=60.636929%2C56.883711&utm_content=add_review&utm_medium=reviews&utm_source=maps-reviews-widget&z=16'} className='py-3 px-4 rounded-[14px] cursor-pointer bg-[#258FFB] text-white'>Оставить отзыв</Link>
                            </div>

                            <div className='mt-6 flex flex-col gap-y-3'>
                                {comments && comments.map((comment)=>{
                                    return <div key={comment.id}>
                                        <div className='flex gap-x-2 mb-2'>
                                            <img className='w-10 h-10 rounded-full' src={comment.img} alt="" />
                                            <div>
                                                <span className='text-black text-[16px] font-medium'>{comment.title}</span>
                                                <p className='text-sm -mt-1 text-[#999999]'>{comment.date}</p>
                                            </div>
                                        </div>
                                        <p className='flex mb-2'>
                                      <img src="https://yastatic.net/s3/front-maps-static/maps-front-org-badge-api/22/out/assets/_/178df0f18f6025c2e764130c7d1ac463.svg" alt="" />
                                      <img src="https://yastatic.net/s3/front-maps-static/maps-front-org-badge-api/22/out/assets/_/178df0f18f6025c2e764130c7d1ac463.svg" alt="" />
                                      <img src="https://yastatic.net/s3/front-maps-static/maps-front-org-badge-api/22/out/assets/_/178df0f18f6025c2e764130c7d1ac463.svg" alt="" />
                                      <img src="https://yastatic.net/s3/front-maps-static/maps-front-org-badge-api/22/out/assets/_/178df0f18f6025c2e764130c7d1ac463.svg" alt="" />
                                      <img src="https://yastatic.net/s3/front-maps-static/maps-front-org-badge-api/22/out/assets/_/178df0f18f6025c2e764130c7d1ac463.svg" alt="" />
                                    </p>
                                    <p className='leading-5 text-[16px]'>{comment.subtitle.length > 180 
                                          ? comment.subtitle.slice(0, 180) + " ... ещё" 
                                          : comment.subtitle}</p>
                                    </div>
                                })}
                            </div>
                        </div>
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
                    <button className='py-2.5 px-[20px] text-[16px] text-white font-medium cursor-pointer bg-[#ea5e20] rounded-[10px] h-9 flex items-center justify-center font-rubik'>            
                       Напишите нам</button>
                 </div>
               </div>
         </div>
    </div>
  )
}

export default About
