// General
import React from 'react'
import { Link } from 'react-router-dom'
// Icons
import { IoClose } from "react-icons/io5";
import { CiCompass1 } from "react-icons/ci";

export default function Header() {
  return (
    <React.Fragment>
      <header className='fixed top-0 w-full z-999 select-none'>
        <div className="container mx-auto px-5 py-2">
          <nav className='w-full justify-between flex items-center relative'>
            <div className="w-10 shadow-[gray_0px_4px_4px] h-10 bg-[#252b2b] flex justify-center items-center text-2xl text-[#efdfc5] rounded-full"><IoClose/></div>
            <div className="w-10 shadow-[gray_0px_4px_4px] h-10 z-2 peer/header cursor-pointer bg-[#252b2b] flex justify-center items-center text-2xl text-[#efdfc5] rounded-full hover:bg-[#efdfc5] hover:text-[#252b2b]"><CiCompass1/></div>
            <ul className="origin-left shadow-[gray_0px_2px_2px] overflow-hidden w-0 hover:w-50 peer-hover/header:w-50 duration-400 ease-in-out h-10 z-1 flex items-center text-[#efdfc5] rounded-tr-full rounded-br-full justify-around bg-[#252b2b] absolute left-[50%]">
              <li><Link to={'/guide'} className='text-transparent bg-clip-text overflow-hidden duration-200 bg-linear-to-r from-[#efdfc5] to-[#dc2011] cursor-pointer hover:font-bold hover:text-xl hover:brightness-125' style={{ fontFamily: "Pixelify Sans, sans-serif" }}>Guide</Link></li>
              <li><Link to={'/explore'} className='text-transparent bg-clip-text overflow-hidden duration-200 bg-linear-to-r from-[#efdfc5] to-[#dc2011] cursor-pointer hover:font-bold hover:text-xl hover:brightness-125' style={{ fontFamily: "Pixelify Sans, sans-serif" }}>Explore</Link></li>
            </ul>
            <ul className="origin-right shadow-[gray_0px_2px_2px] overflow-hidden w-0 hover:w-50 peer-hover/header:w-50 duration-400 ease-in-out h-10 z-1 flex items-center text-[#efdfc5] rounded-tl-full rounded-bl-full justify-around bg-[#252b2b] absolute right-[50%]">
              <li><Link to={'/about'} className='text-transparent bg-clip-text overflow-hidden duration-200 bg-linear-to-r from-[#dc2011] to-[#efdfc5] cursor-pointer hover:font-bold hover:text-xl hover:brightness-125' style={{ fontFamily: "Pixelify Sans, sans-serif" }}>About</Link></li>
              <li><Link to={'/'} className='text-transparent bg-clip-text overflow-hidden duration-200 bg-linear-to-r from-[#dc2011] to-[#efdfc5] cursor-pointer hover:font-bold hover:text-xl hover:brightness-125' style={{ fontFamily: "Pixelify Sans, sans-serif" }}>Home</Link></li>
            </ul>
            <div className="w-10 shadow-[gray_0px_4px_4px]   h-10 bg-[#252b2b] flex justify-center items-center text-2xl text-[#efdfc5] rounded-full"><IoClose/></div>
          </nav>
        </div>
      </header>
    </React.Fragment>
  )
}
