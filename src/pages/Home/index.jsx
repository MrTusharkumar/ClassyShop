import HomeSlider from "../../components/HomeSilder/index";
import HomeCatSlider from "../../components/HomeCatSlider";
import { FaShippingFast } from "react-icons/fa";
import AdsBannerSlider from "../../components/AdsBannerSlider";
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { useState } from "react";
import ProductsSlider from "../../components/ProductsSlider";
import Header from "../../components/Header/index";
import BlogItem from "../../components/BlogItem";
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css/navigation";

// import required modules
import { Navigation } from "swiper/modules";
import Footer from "../../components/Footer";
import HomeBannerV2 from "../../components/HomeBannerV2";
const Home = () => {
  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <>
      <Header />
      <HomeSlider />
{/* 
      <section className="!py-5">
        <div className="container flex items-center">
          <div className="part1 w-[75%]">
      <HomeBannerV2 />
          </div>
        </div>
      </section> */}
      <HomeCatSlider />

      <section className="bg-white !py-5">
        <div className="container">
          <div className="flex items-center justify-between">
            <div className="leftSec">
              <h2 className="text-[20px] font-[600]">Popular Products</h2>
              <p className="text-[14px] font-[400]">Do not miss the current offers until the end of March</p>
            </div>

            <div className="rightSec w-[60%]">

              <Tabs
                value={value}
                onChange={handleChange}
                variant="scrollable"
                scrollButtons="auto"
                aria-label="scrollable auto tabs example"
              >
                <Tab label="Fashion" />
                <Tab label="Electronics" />
                <Tab label="Bags" />
                <Tab label="Footwear" />
                <Tab label="Groceries" />
                <Tab label="Beauty" />
                <Tab label="Wellness" />
                <Tab label="Jewellery" />
              </Tabs>

            </div>
          </div>
          <ProductsSlider items={6} />
        </div>
      </section>


      <section className="!py-16 !pt-2 !pb-4 bg-white">
        <div className="container flex flex-col items-center">
          <div
            className="freeShipping w-[80%] m-auto !p-4 border-2 
        border-[#ff5252] !flex !items-center justify-between rounded-md !mb-5 "
          >
            <div className="col1 flex items-center gap-4  ">
              <FaShippingFast className="text-[50px]" />
              <span className="text-[20px] font-[600]">Free Shipping</span>
            </div>

            <div className="col2">
              <p>Free Delivery Now on Your First Order and Over $200</p>
            </div>
            <p className="font-bold text-[25px]">- Only $200*</p>
          </div>


          <AdsBannerSlider items={4} />
        </div>
      </section>

      <section className="!py-5  bg-white">
        <div className="container ">
          <h2 className="text-[20px] font-[600]">Latest Products </h2>
          <ProductsSlider items={6} />


          <img src="AdsBannerSlider/Banner.png" alt="" className="!m-8 w-full" />
          <AdsBannerSlider items={4} />
        </div>
      </section>

      <section className="!py-5  bg-white">
        <div className="container ">
          <h2 className="text-[20px] font-[600] ">Featured Products </h2>
          <ProductsSlider items={6} />
          <AdsBannerSlider items={4} />


        </div>
      </section>

      <section className="!py-5  bg-white">
        <div className="container ">
          <h2 className="text-[20px] font-[600] !mb-4">Form The Blog</h2>
          <Swiper

            slidesPerView={4}
            spaceBetween={10}
            navigation={true}
            modules={[Navigation]}>
            <SwiperSlide>
              <BlogItem />

            </SwiperSlide>
            <SwiperSlide>
              <BlogItem />

            </SwiperSlide>
            <SwiperSlide>
              <BlogItem />

            </SwiperSlide>
            <SwiperSlide>
              <BlogItem />

            </SwiperSlide>
          </Swiper>

        </div>
      </section>

      <Footer />


     
    </>
  );
};

export default Home;
