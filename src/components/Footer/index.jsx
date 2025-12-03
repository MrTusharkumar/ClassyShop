import React from 'react'
import { LiaShippingFastSolid } from "react-icons/lia";
import { PiKeyReturnLight } from "react-icons/pi";
import { BsWallet2 } from "react-icons/bs";
import { BiSupport } from "react-icons/bi";
import { LiaGiftSolid } from "react-icons/lia";
import { Link } from 'react-router-dom';
import { IoChatboxEllipsesOutline } from "react-icons/io5";
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import Button from "@mui/material/Button"
import { FaFacebookF } from "react-icons/fa";
import { AiOutlineYoutube } from "react-icons/ai";
import { FaPinterestP } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
const Footer = () => {
    return (
        <>

            <footer className='!py-5 bg-[#fafafa] '>
                <div className="container">
                    <div className="flex items-center justify-center  gap-2  !pt-8 !pb-8 ">

                        <div className="col flex items-center justify-center flex-col group w-[15%]">
                            <LiaShippingFastSolid className='text-[40px] transition-all duration-300 group-hover:text-[var(--primary)] group-hover:-translate-y-1 ' />
                            <h3 className='text-[16px] font-[600] !mt-3'>Free Shipping</h3>
                            <p className='text-[12px] font-[500]'>For all Order Over $100</p>
                        </div>
                        <div className="col flex items-center justify-center flex-col group w-[15%]">
                            <PiKeyReturnLight className='text-[40px] transition-all duration-300 group-hover:text-[var(--primary)] group-hover:-translate-y-1 ' />
                            <h3 className='text-[16px] font-[600] !mt-3'>30 Days Returns</h3>
                            <p className='text-[12px] font-[500]'>For an Exchange Product</p>
                        </div>
                        <div className="col flex items-center justify-center flex-col group w-[15%]">
                            <BsWallet2 className='text-[40px] transition-all duration-300 group-hover:text-[var(--primary)] group-hover:-translate-y-1 ' />
                            <h3 className='text-[16px] font-[600] !mt-3'>Secured Payment</h3>
                            <p className='text-[12px] font-[500]'>Payment Cards Accepted</p>
                        </div>
                        <div className="col flex items-center justify-center flex-col group w-[15%]">
                            <LiaGiftSolid className='text-[40px] transition-all duration-300 group-hover:text-[var(--primary)] group-hover:-translate-y-1 ' />
                            <h3 className='text-[16px] font-[600] !mt-3'>Special Gifts</h3>
                            <p className='text-[12px] font-[500]'>Our First Product Order</p>
                        </div>
                        <div className="col flex items-center justify-center flex-col group w-[15%]">
                            <BiSupport className='text-[40px] transition-all duration-300 group-hover:text-[var(--primary)] group-hover:-translate-y-1 ' />
                            <h3 className='text-[16px] font-[600] !mt-3'>Support 24/7</h3>
                            <p className='text-[12px] font-[500]'>Contact us Anytime</p>
                        </div>

                    </div>

                    <hr Style={'color: rgb(0, 0, 0, 0.1)'} />

                    <div className="footer flex !py-8">
                        <div className="part1 w-[25%] border-r border-[rgba(0,0,0,0.1)]">
                            <h2 className='text-[18px] font-[600] !mb-4'>Contect us</h2>
                            <p className='text-[13px] font-[400] !mb-5'>Classyshop - Mega Super Store
                                507-Union Trade Centre France</p>

                            <Link to='mailto:someone@example.com' className='link text-[13px]'>sales@yourcompany.com</Link>

                            <span className='text-[22px] w-full block !mt-3 text-[var(--primary)] font-[600] !mb-5' >(+92) 314-717725</span>


                            <div className="flex items-center gap-1 ">
                                <IoChatboxEllipsesOutline className='text-[40px]  text-[var(--primary)]' />
                                <span className='text-[16px] font-[600] !pl-3'>
                                    Online Chat <br />
                                    Get Expert Help
                                </span>
                            </div>
                        </div>

                        <div className="part2 w-[40%] flex ">

                            <div className="part2_col1 w-[50%] !pl-5">
                                <h2 className='text-[18px] font-[600] !mb-4'>Products</h2>

                                <ul className='list'>
                                    <li className='list-none w-full !mb-2'>
                                        <Link to='/' className='link text-[14px]' >Price Drop </Link>
                                    </li>
                                    <li className='list-none w-full !mb-2'>
                                        <Link to='/' className='link text-[14px]' >New products</Link>
                                    </li>
                                    <li className='list-none w-full !mb-2'>
                                        <Link to='/' className='link text-[14px]' >Best sales </Link>
                                    </li>
                                    <li className='list-none w-full !mb-2'>
                                        <Link to='/' className='link text-[14px]' >Contact us</Link>
                                    </li>
                                    <li className='list-none w-full !mb-2'>
                                        <Link to='/' className='link text-[14px]' >Sitemap </Link>
                                    </li>
                                    <li className='list-none w-full !mb-2'>
                                        <Link to='/' className='link text-[14px]' >Stores </Link>
                                    </li>

                                </ul>

                            </div>

                            <div className="part2_col2 w-[50%]">
                                <h2 className='text-[18px] font-[600] !mb-4'>Our Company</h2>

                                <ul className='list'>
                                    <li className='list-none w-full !mb-2'>
                                        <Link to='/' className='link text-[14px]' >Delivery
                                        </Link>
                                    </li>
                                    <li className='list-none w-full !mb-2'>
                                        <Link to='/' className='link text-[14px]' >Legal Notice
                                        </Link>
                                    </li>
                                    <li className='list-none w-full !mb-2'>
                                        <Link to='/' className='link text-[14px]' >Terms and conditions of use
                                        </Link>
                                    </li>
                                    <li className='list-none w-full !mb-2'>
                                        <Link to='/' className='link text-[14px]' >About us
                                        </Link>
                                    </li>
                                    <li className='list-none w-full !mb-2'>
                                        <Link to='/' className='link text-[14px]' >Secure payment
                                        </Link>
                                    </li>
                                    <li className='list-none w-full !mb-2'>
                                        <Link to='/' className='link text-[14px]' >Login
                                        </Link>
                                    </li>

                                </ul>

                            </div>
                        </div>
                        <div className="part2 w-[35%] flex !pl-8 flex-col !pr-8 ">
                            <h2 className='text-[18px] font-[600] !mb-4'>Subscribe to newsletter</h2>
                            <p className='text-[13px] font-[400] !mb-5'>Subscribe to our latest newsletter to get news about special discounts.</p>

                            <form className='!mt-5' action="">
                                <input type="text" placeholder='Your Email Address' className="w-full h-[45px] !pl-4 border-1 border-[rgba(0,0,0,0.3)] outline-none rounded-sm !mb-4 focus:border-[#000]" />

                                <Button className='btn-org !mt-3 !mb-3' >SUBSCRIBE</Button>
                            </form>

                            <FormGroup>
                                <FormControlLabel control={<Checkbox />} label="I agree to the terms and conditions and the privacy policy" />
                            </FormGroup>

                        </div>
                    </div>

                </div>
            </footer>

            <div className="bottomStrip !py-3 border-t border-[rgba(0,0,0,0.2)]  bg-white">
                <div className="container flex items-center justify-between">
                    <ul className='flex items-center justify-center gap-2'>
                        <li className="list-none ">
                            <Link to='/' className=' group hover:bg-[var(--primary)] transition-all duration-300 w-[35px] h-[35px] rounded-full border border-[rgba(0,0,0,0.1)]  flex items-center justify-center ' target='_blank' >
                                <FaFacebookF className='text-[15px] group-hover:text-white' />
                            </Link>
                        </li>
                        <li className="list-none ">
                            <Link to='/' className=' group hover:bg-[var(--primary)] transition-all duration-300 w-[35px] h-[35px] rounded-full border border-[rgba(0,0,0,0.1)]  flex items-center justify-center ' target='_blank' >
                                <AiOutlineYoutube className='text-[20px] group-hover:text-white' />
                            </Link>
                        </li>
                        <li className="list-none ">
                            <Link to='/' className=' group hover:bg-[var(--primary)] transition-all duration-300 w-[35px] h-[35px] rounded-full border border-[rgba(0,0,0,0.1)]  flex items-center justify-center ' target='_blank' >
                                <FaPinterestP className='text-[15px] group-hover:text-white' />
                            </Link>
                        </li>
                        <li className="list-none ">
                            <Link to='/' className=' group hover:bg-[var(--primary)] transition-all duration-300 w-[35px] h-[35px]  rounded-full border border-[rgba(0,0,0,0.1)]  flex items-center justify-center ' target='_blank' >
                                <FaInstagram className='text-[15px] group-hover:text-white' />
                            </Link>

                        </li>

                    </ul>
<div className='flex items-center justify-center text-[13px]'>
    
                    <p>© 2024 - Ecommerce Template</p>
</div>

<div className='flex items-center justify-center gap-2 w-[25px]'>

                    <img src="Footer/1.png" alt="" />
                    <img src="Footer/2.png" alt="" />
                    <img src="Footer/3.png" alt="" />
                    <img src="Footer/4.png" alt="" />
                    <img src="Footer/5.png" alt="" />
</div>
                </div>
            </div>

        </>
    )
}

export default Footer