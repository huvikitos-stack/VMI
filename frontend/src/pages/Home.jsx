import React, { useState } from 'react'

export default function Home() {
  const intro_text = "Welcome to VMI (Visual Maxxing IT). In this site you can explore ideas for your site, learn different new things about styling, create your own ideas and post them here."
  let intro_text_formap = intro_text.split(/\s+/)
  const [ activatedWords, setActivatedWords ] = useState([])
  const handleWords = (index) => {
    if (!activatedWords.includes(index)) {
      setActivatedWords([...activatedWords, index])
    }
  }

  return (
    <React.Fragment>
      <main>
        <section className='bg-[#252b2b]'>
          <div className="container mx-auto px-20">
            <div className="py-20">
              <p className='text-[100px] text-center text-[#efdfc5] select-none tracking-[20px]' style={{ fontFamily: "Playfair, sans-serif" }}>HELLO EVERYONE</p>
              <div className="relative flex justify-center perspective-near overflow-hidden -translate-y-20">
                <p className='text-[110px] text-[#202020] select-none tracking-[20px] transform-3d rotate-x-50 font-bold scale-y-200' style={{ fontFamily: "Playfair, sans-serif" }}>HELLO EVERYONE</p>
              </div>
              <div className="flex flex-wrap perspective-near">
                {intro_text_formap.map((value, index) => {
                  return (
                    <span key={index}  onMouseEnter={() => handleWords(index)} className={` ${activatedWords.includes(index) ? 'text-shadow-[0px_10px_0px_#202020] font-light' : 'font-semibold'} text-3xl text-justify relative text-[#efdfc5] select-none duration-200 p-2 hover:tracking-[4px] hover:sclae-110`} style={{ fontFamily: "Roboto, sans-serif" }}>{value}</span>              
                  )
                })}
              </div>
            </div>
          </div>
        </section>
      </main>
    </React.Fragment>
  )
}
