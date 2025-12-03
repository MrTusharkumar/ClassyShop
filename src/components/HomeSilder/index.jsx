import React from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

// import required modules
import { Autoplay, Pagination, Navigation } from "swiper/modules";

const HomeSlider = () => {
  return (
    <div className="homeSlider py-4">
      <div className="container">
        <Swiper
          spaceBetween={10}
          navigation={true}
          loop={true}
          modules={[Autoplay, Pagination, Navigation]}
          centeredSlides={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          className="mySwiper sliderHome !p-3"
        >
          <SwiperSlide>
            <img
              src="HomeSlider/Slider-1.jpg"
              alt="Banner slider"
              className="w-full item rounded-[30px] overflow-hidden"
            />
          </SwiperSlide>
          <SwiperSlide>
            <img
              src="HomeSlider/Slider-2.jpg"
              alt="Banner slider"
              className="w-full item rounded-[30px] overflow-hidden"
            />
          </SwiperSlide>
          <SwiperSlide>
            <img
              src="HomeSlider/Slider-3.jpg"
              alt="Banner slider"
              className="w-full item rounded-[30px] overflow-hidden"
            />
          </SwiperSlide>
          <SwiperSlide>
            <img
              src="HomeSlider/Slider-4.jpg"
              alt="Banner slider"
              className="w-full item rounded-[30px] overflow-hidden"
            />
          </SwiperSlide>
          <SwiperSlide>
            <img
              src="HomeSlider/Slider-5.jpg"

              alt="Banner slider"
              className="w-full item rounded-[30px] overflow-hidden"
            />
          </SwiperSlide>
          <SwiperSlide>
            <img
              src="HomeSlider/Slider-6.jpg"

              alt="Banner slider"
              className="w-full item rounded-[30px] overflow-hidden"
            />
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
};

export default HomeSlider;
