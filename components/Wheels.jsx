import { comments, options } from '@/constans'
import Link from 'next/link'
import React from 'react'

const Wheels = () => {
  return (
    <div className='w-full bg-white py-2'>
       <div className='container'>
          <p className='text-[18px] lg:text-[25px] my-3 text-[#EA5E20] font-medium mb-5 font-rubik'>
            Магазин шин и дисков 2000колес г. Екатеринбург
          </p>
          <div className='lg:flex block items-start gap-x-5'>
            <div className='lg:w-[60%] w-full'>
              <p className='text-[#373F50] font-rubik text-[16px] mb-5'>
                Наш магазин - это не только продажа летних и зимних шин и автодисков, 
                но и шиномонтажная мастерская с полным комплексом услуг: шиномонтаж, 
                реставрация, восстановление, правка и покраска дисков, аргоновая сварка 
                и ремонт дисков любой сложности. Из года в год мы развиваемся, для того, 
                чтобы предоставлять только качественные услуги всем тем, кто нам доверяет.
              </p>
              <p className='text-[#373F50] font-rubik text-[16px] mb-3'>
                Обратившись в наш интернет-магазин шин и дисков впервые, Вы услышите много 
                вопросов. Ответы на них помогут нам порекомендовать шины, которые соответствуют 
                не только марке Вашего автомобиля или мотоцикла, но и Вашему характеру, 
                манере езды, условиям эксплуатации и хранения и предпочтениям в дизайне. 
                У нас Вы всегда сможете подобрать и купить шины и диски с доставкой, 
                которые подходят Вашему автомобилю.
              </p>
              <p className='text-[#373F50] font-rubik text-[16px] mb-3'>
                Интернет-магазин шин и дисков "2000колес" – это место, где Вас слышат, 
                Вашим мнением интересуются и учитывают его.
              </p>
              <div className='p-5 rounded-[10px] w-full border border-[#ededed]'>
                    <p className='text-[#373F50] text-[18px] font-rubik font-semibold mb-3'>На сегодняшний день это Ваши возможности:</p>
                    <div>
                      {options && options.map((item)=>{
                        return <div className='flex items-start gap-x-3 mb-2' key={item}>
                             <span className='w-[8px] h-[8px] rounded-full mt-2 bg-[#EA5E20]'></span>
                             <span className='text-[#373F50] font-rubik text-[16px]'>{item}</span>
                        </div>
                      })}
                    </div>
              </div>
            </div>

            <div className='lg:w-[40%] w-full'>
              <p className='text-[#000] text-[16px] font-medium mb-4 font-rubik'>Отзывы клиентов</p>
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
    </div>
  )
}

export default Wheels
