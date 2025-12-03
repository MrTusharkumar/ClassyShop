import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// import required modules
import { Link } from "react-router-dom";
import { Navigation, Autoplay, Pagination } from "swiper/modules";

const HomeCatSlider = () => {
  return (
    <div className="homeCatSlider py-8 !pt-6 !pb-8 ">
      <div className="container">
        <Swiper
          slidesPerView={8}
          spaceBetween={10}
          
          pagination={{
          clickable: true, }}
           navigation={true}
          modules={[Navigation, Autoplay]}
          autoplay={{
            delay:2500,
            disableOnInteraction: false,
          }}
          className="mySwiper  "
        >
          <SwiperSlide>
            <Link to="/">
              <div className="item py-8 px-3 h-[125px] bg-white rounded-sm text-center flex items-center justify-center flex-col">

                <img
                  src="HomeCatSlider/Fashion.png"
                  className="w-[60px] transition-all"
                />
                <h3 className="text-[15px] font-[500] mt-3">Fashion</h3>
              </div>
            </Link>
          </SwiperSlide>
          <SwiperSlide>
            <Link to="/">
              <div className="item py-4 px-3 h-[125px] bg-white rounded-sm text-center flex items-center justify-center flex-col">
                <img
                  src="HomeCatSlider/Electronics.png"
                  className="w-[60px] transition-all"
                />
                <h3 className="text-[15px] font-[500] mt-3">Electronics</h3>
              </div>
            </Link>
          </SwiperSlide>
          <SwiperSlide>
            <Link to="/">
              <div className="item py-4 px-3 h-[125px] bg-white rounded-sm text-center flex items-center justify-center flex-col">
                <img
                  src="HomeCatSlider/Bags.png"
                  className="w-[60px] transition-all"
                />
                <h3 className="text-[15px] font-[500] mt-3">Bags</h3>
              </div>
            </Link>
          </SwiperSlide>
          <SwiperSlide>
            <Link to="/">
              <div className="item py-4 px-3 h-[125px] bg-white rounded-sm text-center flex items-center justify-center flex-col">
                <img
                  src="HomeCatSlider/Footwear.png"
                  className="w-[60px] transition-all"
                />
                <h3 className="text-[15px] font-[500] mt-3">Footwear</h3>
              </div>
            </Link>
          </SwiperSlide>
          <SwiperSlide>
            <Link to="/">
              <div className="item py-4 px-3 h-[125px] bg-white rounded-sm text-center flex items-center justify-center flex-col">
                <img
                  src="HomeCatSlider/Groceries.png"
                  className="w-[60px] transition-all"
                />
                <h3 className="text-[15px] font-[500] mt-3">Groceries</h3>
              </div>
            </Link>
          </SwiperSlide>
          <SwiperSlide>
            <Link to="/">
              <div className="item py-4 px-3 h-[125px] bg-white rounded-sm text-center flex items-center justify-center flex-col">
                <img
                  src="HomeCatSlider/Beauty.png"
                  className="w-[60px] transition-all"
                />
                <h3 className="text-[15px] font-[500] mt-3">Beauty</h3>
              </div>
            </Link>
          </SwiperSlide>
          <SwiperSlide>
            <Link to="/">
              <div className="item py-4 px-3 h-[125px] bg-white rounded-sm text-center flex items-center justify-center flex-col">
                <img
                  src="HomeCatSlider/Wellness.png"
                  className="w-[60px] transition-all"
                />
                <h3 className="text-[15px] font-[500] mt-3">Wellness</h3>
              </div>
            </Link>
          </SwiperSlide>
          <SwiperSlide>
            <Link to="/">
              <div className="item py-4 px-3 h-[125px] bg-white rounded-sm text-center flex items-center  justify-center flex-col">
                <img
                  src="HomeCatSlider/Jewellery.png"
                  className="w-[60px] transition-all"
                />
                <h3 className="text-[15px]  font-[500] mt-3">Jewellery</h3>
              </div>
            </Link>
          </SwiperSlide>
          
        </Swiper>
      </div>
    </div>
  );
};

export default HomeCatSlider;
