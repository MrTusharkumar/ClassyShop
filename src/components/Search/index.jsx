import React from 'react'
import "./style.css"
import { Button } from '@mui/material'
import { IoSearch } from "react-icons/io5";

const Search = () => {
  return (
    <div className="searchBox w-[100%] p-2 relative h-[50px] bg-[#e5e5e5] rounded-[5px]">
<input type="text" placeholder='Search For Product...' className='w-full h-[35px] focus:outline-none bg-inherit p-2 text-[15px]' />

<Button className='!absolute top-[5px] right-[5px] z-50 !w-[37px] !min-w-[37px] h-[37px] !rounded-full !text-black'> <IoSearch className='text-[#484848] text-[22px]'/> </Button>

    </div>
  )
}

export default Search; 