import { Link } from "react-router-dom";
import Search from "../Search";
import { Button } from "@mui/material";
import { MdOutlineShoppingCart } from "react-icons/md";
import Badge from "@mui/material/Badge";
import { styled } from "@mui/material/styles";
import IconButton from "@mui/material/IconButton";
import { IoIosGitCompare } from "react-icons/io";
import { FaRegHeart } from "react-icons/fa6";
import Tooltip from '@mui/material/Tooltip';
import Navigation from "./Navigation/index";

const StyledBadge = styled(Badge)(({ theme }) => ({
  "& .MuiBadge-badge": {
    right: -3,
    top: 13,
    border: `2px solid ${(theme.vars ?? theme).palette.background.paper}`,
    padding: "0 4px",
  },
}));

const Header = () => {
  return (
<>
    <header className="bg-[#ffffff]"> 

   
      <div className="top-strip py-4 border-gray-250 border-t-[1px] border-b-[1px]">
        <div className="container">
          <div className="flex items-center justify-between">
            <div className="columns-1 w-[50%]">
              <p className="text-[14px] font-[12px]">
                Get up to 50% off new season styles, limited time only
              </p>
            </div>

            <div className="flex items-center justify-end col2 ">
              <ul className="flex items-center gap-3">
                <li className="list-none">
                  <Link
                    className="text-[12px] link font-[500] transition"
                    to="/help-center"
                  >
                    Help Center
                  </Link>
                </li>
                <li className="list-none">
                  <Link
                    className="text-[12px] link font-[500] transition"
                    to="/order-tracking"
                  >
                    Order Tracking
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>


{/* Navbar */}
      <div
     
        className="header p-2.5 py-4 border-gray-250 border-t-[1px] border-b-[1px]"
      >
        <div className="container flex items-center justify-between gap-3 ">
          <div className="col1 w-[25%] !py-3 ">
            <Link to={"/"}>
              {" "}
              <img className="w-72" src="logo.svg" />{" "}
            </Link>
          </div>

          <div className="col2 w-[45%] gap-3">
            <Search />
          </div>

          <div className="col3 w-[30%] items-center">
            <ul className="flex w-full items-center justify-end gap-3">
              <li className="list-none">
                <Link
                  to="/login"
                  className="link transition text-[15px] font-[500]"
                >
                  Login
                </Link>
                &nbsp; / &nbsp;
                <Link
                  to="/register"
                  className="link transition text-[15px] font-[500]"
                >
                  Register
                </Link>
              </li>
              <li>
                <Tooltip title="Campare" placement="top">

                <IconButton aria-label="cart">
                  <StyledBadge badgeContent={4} color="secondary">
                    <IoIosGitCompare />
                  </StyledBadge>
                </IconButton>
                </Tooltip>
              </li>
              <li>

                  <Tooltip title="Wishlist" placement="top">
                <IconButton aria-label="cart">
                  <StyledBadge badgeContent={4} color="secondary">
                   <FaRegHeart />
                  </StyledBadge>
                </IconButton>
                  </Tooltip>
              </li>
              <li>
                <Tooltip title='Cart' placement="top">

                <IconButton aria-label="cart">
                  <StyledBadge badgeContent={4} color="secondary">
                    <MdOutlineShoppingCart />
                  </StyledBadge>
                </IconButton>
                </Tooltip>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <Navigation/>

     </header>
    
      </>
  );
};

export default Header;
