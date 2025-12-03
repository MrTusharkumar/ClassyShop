import React from "react";
import { Link } from "react-router-dom";
import Rating from "@mui/material/Rating";
import Button from "@mui/material/Button";
import { FaRegHeart } from "react-icons/fa6";
import { IoIosGitCompare } from "react-icons/io";
import { MdZoomOutMap } from "react-icons/md";

const ProductsItems = () => {
  return (
    <div className="productsItems !shadow-lg   rounded-sm overflow-hidden border-1 border-[rgba(0,0,0,0.1)]">
      <div className="group imgWrapper w-[100%] h-[220px] overflow-hidden relative">
        <Link to='/'>
        <div className="img h-[220px] overflow-hidden">

        <img
          src="ProductsItems/1.webp"
          className="w-full"
          alt=""
          />
        <img
          src="ProductsItems/2.webp"
          className="w-full absolute top-0 left-0 opacity-0 
          group-hover:opacity-100 group-hover:scale-105 transition-all duration-700
          "
          alt=""
          />
          </div>
          </Link>
        <span className="discount flex items-center absolute top-[10px] left-[10px] z-50 bg-[var(--primary)] text-white rounded-lg !p-1 text-[12px] font-[500]  ">
          10%
        </span>
        <div className="actions absolute top-[-200px] right-[5px] z-50 flex items-center gap-2 flex-col w-[50px]   group-hover:top-[15px] transition-all delay-300 opacity-0 group-hover:opacity-100 ">


          <Button className="!w-[35px] !h-[35px] !min-w-[35px] !rounded-full  !bg-white !text-black hover:!bg-[#ff5252] hover:!text-white group">
            <FaRegHeart className="text-[18px] !text-black group-hover:text-white hover:!text-white" />
          </Button>
          <Button className="!w-[35px] !h-[35px] !min-w-[35px] !rounded-full  !bg-white !text-black hover:!bg-[#ff5252] hover:!text-white group ">
            <IoIosGitCompare className="text-[18px] !text-black group-hover:text-white hover:!text-white" />
          </Button>
          <Button className="!w-[35px] !h-[35px] !min-w-[35px] !rounded-full  !bg-white !text-black hover:!bg-[#ff5252] hover:!text-white group ">
            <MdZoomOutMap className="text-[18px] !text-black group-hover:text-white hover:!text-white" />
          </Button>
        </div>
      </div>

      <div className="info !p-3 !py-5 ">
        <h6 className="text-[14px]  ">
          <Link to="/" className="link">
            Soylent Green
          </Link>
        </h6>
        <h3 className="text-[14px] mb-1 text-black title leading-[20px] font-[500] mt-1 ">
          <Link to="/" className="link transition-all ">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit
          </Link>
        </h3>
        <Rating readOnly name="size-small" defaultValue={4} size="small" />

        <div className="flex items-center gap-3">
          <span className="oldPrice line-through text-gray-500 text-[15px] font-[500]">
            $58.00
          </span>
          <span className="price text-[#ff5252] font-bold ">$58.00</span>
        </div>
      </div>
    </div>
  );
};

export default ProductsItems;
