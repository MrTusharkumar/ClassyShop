import * as React from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Button from "@mui/material/Button";
import { IoClose } from "react-icons/io5";
import { FaRegSquarePlus } from "react-icons/fa6";
import { Link } from "react-router-dom";
import "./style.css";
import { useState } from "react";
import { FaRegSquareMinus } from "react-icons/fa6";

const CategoryPanel = (props) => {
  const toggleDrawer = (newOpen) => () => {
    props.setIsOpenCatPanel(newOpen);
  };

  const [submenuIndex, setsubmenuIndex] = useState(null);
  const [InnersubmenuIndex, setInnersubmenuIndex] = useState(null);

  const openSubmenu = (index) => {
    if (submenuIndex === index) {
      setsubmenuIndex(null);
    } else {
      setsubmenuIndex(index);
    }
  };

  const openInnerSubmenu = (index) => {
    if (InnersubmenuIndex === index) {
      setInnersubmenuIndex(null);
    } else {
      setInnersubmenuIndex(index);
    }
  };

  const DrawerList = (
    <Box sx={{ width: 250 }} role="presentation" className="categoryPanel  ">
      <h3 className="p-[20px] text-[16px] font-[500] flex items-center justify-between">
        Shop by Catagories{" "}
        <IoClose
          onClick={toggleDrawer(false)}
          className="cursor-pointer text-[20px] "
        />
      </h3>

      <div className="scroll">
        <ul className="w-full">
          {/* li 1 */}
          <li className="list-none flex items-center flex-col justify-between relative">
            <Link to="/" className="w-full ">
              <Button
                className="w-full !text-left flex !capitalize
              !justify-start !px-3 !text-[rgba(0,0,0,0.8)] "
              >
                Fashion
              </Button>
            </Link>

            {submenuIndex === 0 ? (
              <FaRegSquareMinus
                className="absolute top-[10px] right-[15px] cursor-pointer"
                onClick={() => openSubmenu(0)}
              />
            ) : (
              <FaRegSquarePlus
                className="absolute top-[10px] right-[15px] cursor-pointer"
                onClick={() => openSubmenu(0)}
              />
            )}

            {submenuIndex === 0 && (
              <ul className="submenu  w-full !pl-3  ">
                <li className="list-none relative">
                  <Link to="/" className="w-full ">
                    <Button
                      className="w-full !text-left flex !capitalize
                  !justify-start !px-3 !text-[rgba(0,0,0,0.8)] "
                    >
                      Apparel
                    </Button>
                  </Link>

                  {
                    InnersubmenuIndex===0 ? 
                    
                    <FaRegSquareMinus
                      onClick={() => openInnerSubmenu(0)}
                      className="absolute top-[10px] right-[15px] cursor-pointer"
                    />
                    :
                    <FaRegSquarePlus
                      onClick={() => openInnerSubmenu(0)}
                      className="absolute top-[10px] right-[15px] cursor-pointer"
                    />
                  }

                  {InnersubmenuIndex === 0 && (
                    <ul className="inner_submenu  w-full !pl-3  ">
                      <li className="list-none relative !mb-1 ">
                        <Link
                          to="/"
                          className="link w-full !text-left flex !capitalize
                          !justify-start !px-3 transition text-[14px]"
                        >
                          Smart Tablet
                        </Link>
                      </li>
                      <li className="list-none relative !mb-1">
                        <Link
                          to="/"
                          className="link w-full !text-left flex !capitalize
                          !justify-start !px-3 transition text-[14px]"
                        >
                          Crepe T-Shirt
                        </Link>
                      </li>
                      <li className="list-none relative !mb-1">
                        <Link
                          to="/"
                          className="link w-full !text-left flex !capitalize
                          !justify-start !px-3 transition text-[14px]"
                        >
                          Leather Watch
                        </Link>
                      </li>
                      <li className="list-none relative !mb-1">
                        <Link
                          to="/"
                          className="link w-full !text-left flex !capitalize
                          !justify-start !px-3 transition text-[14px]"
                        >
                          Rolling Diamond
                        </Link>
                      </li>
                    </ul>
                  )}
                </li>
              </ul>
            )}
          </li>
          {/*li 2 */}
          <li className="list-none flex-col flex items-center justify-between relative">
            <Link to="/" className="w-full ">
              <Button
                className="w-full !text-left flex !capitalize
              !justify-start !px-3 !text-[rgba(0,0,0,0.8)] "
              >
                Outwear
              </Button>
            </Link>

            {submenuIndex === 1 ? (
              <FaRegSquareMinus
                className="absolute top-[10px] right-[15px] cursor-pointer"
                onClick={() => openSubmenu(1)}
              />
            ) : (
              <FaRegSquarePlus
                className="absolute top-[10px] right-[15px] cursor-pointer"
                onClick={() => openSubmenu(1)}
              />
            )}

            {submenuIndex === 1 && (
              <ul className="submenu w-full !pl-3  ">
                <li className="list-none relative">
                  <Link to="/" className="w-full ">
                    <Button
                      className="w-full !text-left flex !capitalize
                  !justify-start !px-3 !text-[rgba(0,0,0,0.8)] "
                    >
                      Apparel
                    </Button>
                  </Link>

                  {
                    InnersubmenuIndex===1 ? 
                    
                    <FaRegSquareMinus
                      onClick={() => openInnerSubmenu(1)}
                      className="absolute top-[10px] right-[15px] cursor-pointer"
                    />
                    :
                    <FaRegSquarePlus
                      onClick={() => openInnerSubmenu(1)}
                      className="absolute top-[10px] right-[15px] cursor-pointer"
                    />
                  }

                  {InnersubmenuIndex === 1 && (
                    <ul className="inner_submenu w-full !pl-3  ">
                      <li className="list-none relative !mb-1 ">
                        <Link
                          to="/"
                          className="link w-full !text-left flex !capitalize
                          !justify-start !px-3 transition text-[14px]"
                        >
                          Smart Tablet
                        </Link>
                      </li>
                      <li className="list-none relative !mb-1">
                        <Link
                          to="/"
                          className="link w-full !text-left flex !capitalize
                          !justify-start !px-3 transition text-[14px]"
                        >
                          Crepe T-Shirt
                        </Link>
                      </li>
                      <li className="list-none relative !mb-1">
                        <Link
                          to="/"
                          className="link w-full !text-left flex !capitalize
                          !justify-start !px-3 transition text-[14px]"
                        >
                          Leather Watch
                        </Link>
                      </li>
                      <li className="list-none relative !mb-1">
                        <Link
                          to="/"
                          className="link w-full !text-left flex !capitalize
                          !justify-start !px-3 transition text-[14px]"
                        >
                          Rolling Diamond
                        </Link>
                      </li>
                    </ul>
                  )}
                </li>
              </ul>
            )}
          </li>
        </ul>
      </div>
    </Box>
  );

  return (
    <>
      <Drawer open={props.IsOpenCatPanel} onClose={toggleDrawer(false)}>
        {DrawerList}
      </Drawer>
    </>
  );
};

export default CategoryPanel;
