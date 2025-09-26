import React from 'react'

const Search = () => {
  return (
    <div className='min-h-[75vh] w-full py-5 pt-22 lg:pt-52'>
       <div className="container">
           <h3 className='text-[18px] mb-7 lg:text-[25px] text-[#EA5E20] font-medium font-rubik'>Найти нас</h3>
           <p className='text-[#373F50] font-medium font-rubik mb-3'>Как добраться к нам?</p>
           <p className='text-[#373F50] font-normal font-rubik mb-[2px]'>Ориентир — угол улиц Старых большевиков и Фронтовых бригад, автозаправка Tamic.</p>
           <p className='text-[#373F50] font-normal font-rubik mb-8'>Въезд с территории заправки, проезжаете мимо колонок — с правой стороны наше стеклянное двухэтажное здание и серые ворота.</p>
           <p className='text-[#373F50] font-medium font-rubik mb-1' >Как проехать со стороны ул. <span className='text-[#EA5E20]'>Фронтовых Бригад:</span></p>
           <iframe className='md:w-[720px] w-full h-[300px] md:h-[405px] mb-4' src="https://www.youtube.com/embed/WmG1-k4Fjtg?si=e4v4STSDb6cl2q-k" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
           <p className='text-[#373F50] font-medium font-rubik mb-1' >Как проехать со стороны ул. <span className='text-[#EA5E20] mb-1'>Фронтовых Бригад:</span></p>
           <iframe className='md:w-[720px] w-full h-[300px] md:h-[405px]' src="https://www.youtube.com/embed/8fy5sMcArQU?si=phxqX_dH0KHSMXOL" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
       </div>
    </div>
  )
}

export default Search
