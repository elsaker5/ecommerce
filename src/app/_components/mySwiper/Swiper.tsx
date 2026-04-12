"use client"
import { Autoplay, Navigation, Pagination} from 'swiper/modules';

import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function MYswiper({imageList,spaceBetween=50,slidesPerView=1}:{imageList:string[];spaceBetween?:number;slidesPerView?:number}) {
  return (
    <Swiper
      modules={[Navigation, Pagination,Autoplay]}
      spaceBetween={spaceBetween}
      slidesPerView={slidesPerView}
      navigation
      loop
      autoplay={{delay:3000}}
      pagination={{ clickable: true ,bulletActiveClass:"w-10! bg-white! opacity-100! rounded-xl!"}}
    >
      {imageList.map(img=><SwiperSlide>
        <img  src={img} alt="" className='w-full  h-100' />
        </SwiperSlide>)}
    </Swiper>
  );
};