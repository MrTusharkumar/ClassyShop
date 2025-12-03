import Reac  from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css/navigation";

// import required modules
import { Navigation } from "swiper/modules";
import BannerBox from '../BannerBox';

const AdsBannerSlider = (props) => {
  return (
    <div className=' w-full '>
        <Swiper
        
        slidesPerView={props.items}
        spaceBetween={10}
        navigation={true}
        modules={[ Navigation ]}
         
              className="smlBtn SwiperSlide-horizontal" > 
              <SwiperSlide>
                  <BannerBox img={'AdsBannerSlider/banner1.webp'} link="/" />
              </SwiperSlide>
              <SwiperSlide>
                  <BannerBox img={'AdsBannerSlider/banner2.webp'} link="/" />
              </SwiperSlide>
              <SwiperSlide>
                  <BannerBox img={'AdsBannerSlider/banner3.webp'} link="/" />
              </SwiperSlide>
              <SwiperSlide>
                  <BannerBox img={'AdsBannerSlider/banner4.webp'} link="/" />
              </SwiperSlide>
             
              </Swiper>
    </div>
  )
}



export default AdsBannerSlider