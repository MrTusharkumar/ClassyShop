import React from 'react'
import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { Pagination, Navigation } from 'swiper/modules';
import Button from '@mui/material/Button';

const HomeBannerV2 = () => {
  return (
    <Swiper
      slidesPerView={1}

      spaceBetween={30}

      pagination={{
        clickable: true,
      }}
      loop={true}
      navigation={true}
      modules={[Pagination, Navigation]}>
      <SwiperSlide>
        <div className="items  w-full rounded-md overflow-hidden relative">
          <img className='w-full' src="HomeSliderV2/1.jpg" alt="" />

          <div className="info absolute top-0 right-0 w-[50%] h-[100%] z-50 !p-8 flex items-center flex-col justify-center ">
            <h4 className='text-[18px] font-[500] !mb-3 text-left w-full'>Big Saving Days Sale</h4>
            <h2 className='text-[35px] font-[700] w-full'>
              Women Solid Round Green T-Shirt</h2>
            <h3 className='text-[18px] font-[500] !mt-3 !mb-3 text-left w-full'>Starting At Only <span className='text-[var(--primary)] text-[40px] !pl-2 font-[700] '> $59.00</span></h3>
            <div className="w-full">
              <Button className='btn-org' >SHOP NOW</Button>
            </div>
          </div>
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="item w-full rounded-md overflow-hidden">

          <img className='w-full' src="HomeSliderV2/2.jpg" alt="" />
             <div className="info absolute top-0 right-0 w-[50%] h-[100%] z-50 !p-8 flex items-center flex-col justify-center ">
            <h4 className='text-[18px] font-[500] !mb-3 text-left w-full'>Big Saving Days Sale</h4>
            <h2 className='text-[35px] font-[700] w-full'>
              Buy Modern Chair In Black Color</h2>
            <h3 className='text-[18px] font-[500] !mt-3 !mb-3 text-left w-full'>Starting At Only <span className='text-[var(--primary)] text-[40px] !pl-2 font-[700] '> $99.00</span></h3>
            <div className="w-full">
              <Button className='btn-org ' >SHOP NOW</Button>
            </div>
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
  )
}

export default HomeBannerV2