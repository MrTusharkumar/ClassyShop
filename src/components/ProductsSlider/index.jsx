import React from 'react'
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

// import required modules
import {  Navigation } from "swiper/modules";
import ProductsItems from '../ProductsItems';



const ProductsSlider = (props) => {
  return (
    <div className="productsSlider py-3">
         <Swiper
                  slidesPerView={props.items}
                  spaceBetween={10}
                  navigation={true}
                  modules={[Navigation]}
                 
                 
                  className="mySwiper sliderHome  "
                >
           
           
                  <SwiperSlide>
                <ProductsItems />
                </SwiperSlide>
                  <SwiperSlide>
                <ProductsItems />
                </SwiperSlide>
                  <SwiperSlide>
                <ProductsItems />
                </SwiperSlide>
                  <SwiperSlide>
                <ProductsItems />
                </SwiperSlide>
                  <SwiperSlide>
                <ProductsItems />
                </SwiperSlide>
                  <SwiperSlide>
                <ProductsItems />
                </SwiperSlide>
                  <SwiperSlide>
                <ProductsItems />
                </SwiperSlide>
                  <SwiperSlide>
                <ProductsItems />
                </SwiperSlide>
                  <SwiperSlide>
                <ProductsItems />
                </SwiperSlide>
                  
                
                  </Swiper>
        
    </div>
  )
}

export default ProductsSlider