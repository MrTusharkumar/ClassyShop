import { Button } from "@mui/material";
import React from "react";
import { RiMenu2Fill } from "react-icons/ri";
import { LiaAngleDownSolid } from "react-icons/lia";
import { Link } from "react-router-dom";
import { GoRocket } from "react-icons/go";
import CategoryPanel from "./CategoryPanel"
import { useState } from "react";

function Navigation() {
const [IsOpenCatPanel, setIsOpenCatPanel] = useState(false)

const openCategoryPanel =()=>{
  setIsOpenCatPanel(true);
  
}

  return (
<>

    <nav >
      <div className="container flex items-center justify-start gap-5">
        <div className="col_1 w-[20%] ">
          <Button className="!text-black font-[900] w-[100%] gap-2" onClick={openCategoryPanel}>
            <RiMenu2Fill className="text-[18px] relative right-[10px]" />
            Shop by Catagories
            <LiaAngleDownSolid className="relative text-[13px] ml-auto font-bold left-[20px]" />
          </Button>
        </div>
        <div className="col_2 w-[60%]">
          <ul className="flex items-center gap-4 nav">
            <li className="list-none">
              <Link to="/" className="link transition text-[14px] font-[500]">
              <Button className="link transition !text-[14px] hover:!text-[#ff5252] !text-[rgba(0,0,0,0.7)] !font-[500]">
                 Home
                </Button> 
              </Link>
            </li>
            <li className="list-none relative ">
              <Link to="/" className="link transition text-[14px] font-[500]">
               <Button className="link !py-4  transition !text-[14px] hover:!text-[#ff5252] !text-[rgba(0,0,0,0.7)] !font-[500]">
                Fashion
                 </Button> 
              </Link>

              <div className="submenu absolute top-[120%] left-[0] min-w-[150px] bg-white shodow-md opacity-0 transition-all ">
                <ul>
                  <li className="list-none relative">
                    <Link to="/" className="w-full">
                    <Button className=" text-[rgba(0,0,0,0.8)]">
                      Men
                    </Button>
                   <div className="submenu absolute top-[120%] left-[0] min-w-[150px] bg-white !shodow-md opacity-0 transition-all">
                <ul className="">
                  <li className="list-none ">
                    <Link to="/" className="w-full">
                    <Button className="text-[rgba(0,0,0,0.8)]">
                      T-Shrit
                    </Button>
                    </Link>
                  </li>
                  <li className="list-none ">
                    <Link to="/" className="w-full">
                    <Button className="text-[rgba(0,0,0,0.8)]">
                      Jeans
                    </Button>
                    </Link>
                  </li>
                  <li className="list-none ">
                    <Link to="/" className="w-full">
                    <Button className="text-[rgba(0,0,0,0.8)]">
                      Footwaear
                    </Button>
                    </Link>
                  </li>
                  <li className="list-none ">
                    <Link to="/" className="w-full">
                    <Button className="text-[rgba(0,0,0,0.8)]">
                     Watch
                    </Button>
                    </Link>
                  </li>
                </ul>
              </div>

                    </Link>
                  </li>
                  <li className="list-none ">
                    <Link to="/" className="w-full">
                    <Button className="text-[rgba(0,0,0,0.8)]">
                      Women
                    </Button>
                    </Link>
                  </li>
                  <li className="list-none ">
                    <Link to="/" className="w-full">
                    <Button className="text-[rgba(0,0,0,0.8)]">
                      Kids
                    </Button>
                    </Link>
                  </li>
                  <li className="list-none ">
                    <Link to="/" className="w-full">
                    <Button className="text-[rgba(0,0,0,0.8)]">
                     Girls
                    </Button>
                    </Link>
                  </li>
                  <li className="list-none ">
                    <Link to="/" className="w-full">
                    <Button className="text-[rgba(0,0,0,0.8)]">
                      Boys
                    </Button>
                    </Link>
                  </li>
                </ul>
              </div>

            </li>
            <li className="list-none">
              <Link to="/" className="link transition text-[14px] font-[500]">
               <Button className="link !py-4  transition !text-[14px] hover:!text-[#ff5252] !text-[rgba(0,0,0,0.7)] !font-[500]">
                Electronics
                </Button> 
              </Link>
            </li>
            <li className="list-none">
              <Link to="/" className="link transition text-[14px] font-[500]">
                <Button className="link !py-4  transition !text-[14px] hover:!text-[#ff5252] !text-[rgba(0,0,0,0.7)] !font-[500]">
                    Bags
                    </Button>
              </Link>
            </li>
            <li className="list-none">
              <Link to="/" className="link transition text-[14px] font-[500]">
               <Button className="link !py-4  transition !text-[14px] hover:!text-[#ff5252] !text-[rgba(0,0,0,0.7)] !font-[500]">
                Footwear
                </Button> 
              </Link>
            </li>
            <li className="list-none">
              <Link to="/" className="link transition text-[14px] font-[500]">
               <Button className="link !py-4  transition !text-[14px] hover:!text-[#ff5252] !text-[rgba(0,0,0,0.7)] !font-[500]">
                Groceries
                </Button> 
              </Link>
            </li>
            <li className="list-none">
              <Link to="/" className="link !py-4  transition text-[14px] font-[500]">
               <Button className="link transition !text-[14px] hover:!text-[#ff5252] !text-[rgba(0,0,0,0.7)] !font-[500]">
                Beauty
                </Button> 
              </Link>
            </li>
            <li className="list-none">
              <Link to="/" className="link transition text-[14px] font-[500]">
               <Button className="link transition !py-4  !text-[14px] hover:!text-[#ff5252] !text-[rgba(0,0,0,0.7)] !font-[500]">
                Willness
                </Button> 
              </Link>
            </li>
            <li className="list-none">
              <Link to="/" className="link transition text-[14px] font-[500]">
               <Button className="link transition !py-4  !text-[14px] hover:!text-[#ff5252] !text-[rgba(0,0,0,0.7)] !font-[500]">
                Jewellery
                </Button> 
              </Link>
            </li>
          </ul>
        </div>
        <div className="col_3 w-[20]" >
            <p className="text-[13px] font-[500] flex items-center gap-3 mb-0 mt-0"><GoRocket className="text-[18px]" />Free International Delivery</p>
        </div>
      </div>
    </nav>

    <CategoryPanel setIsOpenCatPanel={setIsOpenCatPanel} 
    IsOpenCatPanel={IsOpenCatPanel}  />
</>

  );
}

export default Navigation;
