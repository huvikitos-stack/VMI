// General
import React from 'react'
// Icons
import { IoLogoYoutube } from "react-icons/io5";

export default function Footer() {
  return (
    <React.Fragment>
      <footer className='bg-[#dc2011]'>
        <div className="container mx-auto px-5 relative py-5">
          <div className="w-full flex justify-between">
          </div>
          <div className="py-10 w-full ">
            <div className="flex gap-2 items-center text-[#252b2b]">
              <IoLogoYoutube className='text-4xl'/>
              <a href='https://www.youtube.com/@Mifustandcoding' target='_blank' className='text-4xl cursor-pointer' style={{ fontFamily: "Pixelify Sans, sans-serif" }}>My YouTube channel</a>
            </div>
          </div>
          <div className=""></div>
        </div>
      </footer>
    </React.Fragment>
  )
}
