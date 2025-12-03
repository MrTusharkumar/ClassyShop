
import React from 'react'
import { IoMdTime } from "react-icons/io";
import { Link } from 'react-router-dom';
import { IoIosArrowForward } from "react-icons/io";
const BlogItem = () => {
  return (
    <div className='blogItem group '>
      <div className="imgWraper overflow-hidden rounded-md cursor-pointer">
        <img className='w-full transition-all group-hover:scale-105 group-hover:rotate-1 ' src="BlogItem/1.jpg" alt="blog image" /></div>
        <div className="info py-4">

          <span className="flex absolute bottom-[15px] right-[15px] z-50 bg-primary rounded-md !p-1 items-center justify-center font-[500] text-[11px] gap-1 text-white">
            <IoMdTime className='text-[16px]' /> 9 August 2025
          </span>
        </div>

        <div className="info !py-4">
          <h2 className='text-[15px] font-[600] text-black '><Link className="link" to='/'>
          
          Lorem ipsum dolor sit adipisicing elit.</Link></h2>
          <p className='text-[12px] font-[400] text-[rgba(0,0,0,8)] '> Lorem ipsum dolor sit amet consectetur adipisifcing elit. Vel earum maxime autem.......</p>

          <Link className="link font-[500] decoration-clone flex items-center gap-1">Read More <IoIosArrowForward /> </Link>
        </div>
    </div>
  )
}

export default BlogItem