"use client"

import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, Pagination, Navigation } from "swiper/modules"
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
export default function Carousel() {
  const slides = [
    {
     img:'https://www.2000koles.ru/api/storage/image/740598_fit-crop_loading-lazy_w-1110_h-766.webp'
    },
    {
      img: "https://www.2000koles.ru/api/storage/image/734182_fit-crop_loading-lazy_w-1110_h-766.webp",
    },
    {
      img: "https://www.2000koles.ru/api/storage/image/734181_fit-crop_loading-lazy_w-1110_h-766.webp",
    },
     {
      img:"https://www.2000koles.ru/api/storage/image/736057_fit-crop_loading-lazy_w-1110_h-766.webp"
     },
     {
      img:'https://www.2000koles.ru/api/storage/image/736060_fit-crop_loading-lazy_w-1110_h-766.webp'
     }, {
      img:'https://www.2000koles.ru/api/storage/image/520762_fit-crop_loading-lazy_w-1110_h-766.webp'
     },{
      img:'https://www.2000koles.ru/api/storage/image/520768_fit-crop_loading-lazy_w-1110_h-766.webp'
     }
  ]

  return (
    <div className="w-full max-w-xl mx-auto rounded-xl overflow-hidden">
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        {slides.map((item, index) => (
          <SwiperSlide key={index}>
            <div
              className="md:h-[350px] h-[239px] flex lg:w-[600px] flex-col items-start justify-center px-10 text-white bg-cover lg:bg-contain rounded-[10px] bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${item.img})` }}
            >
              
              {/* <button className="mt-40 px-6 py-2 bg-[#ea5e20] rounded-lg shadow-lg hover:bg-orange-600 transition">
                Жми...
              </button> */}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}
