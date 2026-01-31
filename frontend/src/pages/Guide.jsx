import React from 'react'
 
export default function Guide() {
  return (
    <React.Fragment>
        <main>
            <section className='bg-[#252b2b]'>
                <div className="container mx-auto px-20">
                  <div className='pt-20 justify-self-center text-[100px] cursor-default gap-5 text-[#efdfc5] flex'>
                    {"GUIDES".split("").map((val, ind) => {
                      return (
                        <div className='leading-20 duration-300 w-20 text-center hover:text-transparent hover:bg-clip-text bg-black select-none' key={ind} style={{ fontFamily: "Playfair, sans-serif" }}>{val}</div>
                      )
                    })}
                  </div>
                    <div className="pt-5 h-fit flex w-full justify-between text-[#efdfc5]">
                      <div className="bg-[#252b2b] w-fit selection:text-[#252b2b] selection:bg-[#efdfc5] border-b-0 border-[#202020] hover:border-b-4 hover:border-r-4 border-r-0 relative group overflow-hidden py-2 px-3 rounded-sm font-bold hover:-rotate-y-20 hover:rotate-x-20 duration-400 cursor-default">
                        <p>hover:</p>
                        <div className="bg-white h-30 w-5 rotate-45 opacity-70 absolute -top-8 -left-15 group-hover:left-30 duration-400"></div>
                      </div>
                      <div className="bg-[#252b2b] w-fit selection:text-[#252b2b] selection:bg-[#efdfc5] border-b-0 border-[#202020] hover:border-b-4 hover:border-r-4 border-r-0 relative group overflow-hidden py-2 px-3 rounded-sm font-bold hover:-rotate-y-20 hover:rotate-x-20 duration-400 cursor-default">
                        <p>group:</p>
                        <div className="bg-white h-30 w-5 rotate-45 opacity-70 absolute -top-8 -left-15 group-hover:left-30 duration-400"></div>
                      </div>
                      <div className="bg-[#252b2b] w-fit selection:text-[#252b2b] selection:bg-[#efdfc5] border-b-0 border-[#202020] hover:border-b-4 hover:border-r-4 border-r-0 relative group overflow-hidden py-2 px-3 rounded-sm font-bold hover:-rotate-y-20 hover:rotate-x-20 duration-400 cursor-default">
                        <p>peer:</p>
                        <div className="bg-white h-30 w-5 rotate-45 opacity-70 absolute -top-8 -left-15 group-hover:left-30 duration-400"></div>
                      </div>
                      <div className="bg-[#252b2b]  w-fit selection:text-[#252b2b] selection:bg-[#efdfc5] border-b-0 border-[#202020] hover:border-b-4 hover:border-r-4 border-r-0 relative group overflow-hidden py-2 px-3 rounded-sm font-bold hover:-rotate-y-20 hover:rotate-x-20 duration-400 cursor-default">
                        <p>after:</p>
                        <div className="bg-white h-30 w-5 rotate-45 opacity-70 absolute -top-8 -left-15 group-hover:left-30 duration-400"></div>
                      </div>
                      <div className="bg-[#252b2b] w-fit selection:text-[#252b2b] selection:bg-[#efdfc5] border-b-0 border-[#202020] hover:border-b-4 hover:border-r-4 border-r-0 relative group overflow-hidden py-2 px-3 rounded-sm font-bold hover:-rotate-y-20 hover:rotate-x-20 duration-400 cursor-default">
                        <p>selection:</p>
                        <div className="bg-white  h-30 w-5 rotate-45 opacity-70 absolute -top-8 -left-15 group-hover:left-30 duration-400"></div>
                      </div>
                      <div className="bg-[#252b2b] w-fit selection:text-[#252b2b] selection:bg-[#efdfc5] border-b-0 border-[#202020] hover:border-b-4 hover:border-r-4 border-r-0 relative group overflow-hidden py-2 px-3 rounded-sm font-bold hover:-rotate-y-20 hover:rotate-x-20 duration-400 cursor-default">
                        <p>focus:</p>
                        <div className="bg-white h-30 w-5 rotate-45 opacity-70 absolute -top-8 -left-15 group-hover:left-30 duration-400"></div>
                      </div>
                      <div className="bg-[#252b2b] w-fit selection:text-[#252b2b] selection:bg-[#efdfc5] border-b-0 border-[#202020] hover:border-b-4 hover:border-r-4 border-r-0 relative group overflow-hidden py-2 px-3 rounded-sm font-bold hover:-rotate-y-20 hover:rotate-x-20 duration-400 cursor-default">
                        <p>active:</p>
                        <div className="bg-white h-30 w-5 rotate-45 opacity-70 absolute -top-8 -left-15 group-hover:left-30 duration-400"></div>
                      </div>
                      <div className="bg-[#252b2b] w-fit selection:text-[#252b2b] selection:bg-[#efdfc5] border-b-0 border-[#202020] hover:border-b-4 hover:border-r-4 border-r-0 relative group overflow-hidden py-2 px-3 rounded-sm font-bold hover:-rotate-y-20 hover:rotate-x-20 duration-400 cursor-default">
                        <p>visited:</p>
                        <div className="bg-white h-30 w-5 rotate-45 opacity-70 absolute -top-8 -left-15 group-hover:left-30 duration-400"></div>
                      </div>
                      <div className="bg-[#252b2b] w-fit selection:text-[#252b2b] selection:bg-[#efdfc5] border-b-0 border-[#202020] hover:border-b-4 hover:border-r-4 border-r-0 relative group overflow-hidden py-2 px-3 rounded-sm font-bold hover:-rotate-y-20 hover:rotate-x-20 duration-400 cursor-default">
                        <p>disabled:</p>
                        <div className="bg-white h-30 w-5 rotate-45 opacity-70 absolute -top-8 -left-15 group-hover:left-30 duration-400"></div>
                      </div>
                      <div className="bg-[#252b2b] w-fit selection:text-[#252b2b] selection:bg-[#efdfc5] border-b-0 border-[#202020] hover:border-b-4 hover:border-r-4 border-r-0 relative group overflow-hidden py-2 px-3 rounded-sm font-bold hover:-rotate-y-20 hover:rotate-x-20 duration-400 cursor-default">
                        <p>before:</p>
                      <div className="bg-white h-30 w-5 rotate-45 opacity-70 absolute -top-8 -left-15 group-hover:left-30 duration-400"></div>
                      </div>
                      <div className="bg-[#252b2b] w-fit selection:text-[#252b2b] selection:bg-[#efdfc5] border-b-0 border-[#202020] hover:border-b-4 hover:border-r-4 border-r-0 relative group overflow-hidden py-2 px-3 rounded-sm font-bold hover:-rotate-y-20 hover:rotate-x-20 duration-400 cursor-default">
                        <p>responsive:</p>
                      <div className="bg-white h-30 w-5 rotate-45 opacity-70 absolute -top-8 -left-15 group-hover:left-30 duration-400"></div>
                      </div>
                      <div className="bg-[#252b2b] w-fit selection:text-[#252b2b] selection:bg-[#efdfc5] border-b-0 border-[#202020] hover:border-b-4 hover:border-r-4 border-r-0 relative group overflow-hidden py-2 px-3 rounded-sm font-bold hover:-rotate-y-20 hover:rotate-x-20 duration-400 cursor-default">
                        <p>formstate:</p>
                      <div className="bg-white h-30 w-5 rotate-45 opacity-70 absolute -top-8 -left-15 group-hover:left-30 duration-400"></div>
                      </div>
                      <div className="bg-[#252b2b] w-fit selection:text-[#252b2b] selection:bg-[#efdfc5] border-b-0 border-[#202020] hover:border-b-4 hover:border-r-4 border-r-0 relative group overflow-hidden py-2 px-3 rounded-sm font-bold hover:-rotate-y-20 hover:rotate-x-20 duration-400 cursor-default">
                        <p>structural:</p>
                      <div className="bg-white h-30 w-5 rotate-45 opacity-70 absolute -top-8 -left-15 group-hover:left-30 duration-400"></div>
                      </div>
                      <div className="bg-[#252b2b] w-fit selection:text-[#252b2b] selection:bg-[#efdfc5] border-b-0 border-[#202020] hover:border-b-4 hover:border-r-4 border-r-0 relative group overflow-hidden py-2 px-3 rounded-sm font-bold hover:-rotate-y-20 hover:rotate-x-20 duration-400 cursor-default">
                        <p>aria states:</p>
                      <div className="bg-white h-30 w-5 rotate-45 opacity-70 absolute -top-8 -left-15 group-hover:left-30 duration-400"></div>
                      </div>
                      <div className="bg-[#252b2b] w-fit selection:text-[#252b2b] selection:bg-[#efdfc5] border-b-0 border-[#202020] hover:border-b-4 hover:border-r-4 border-r-0 relative group overflow-hidden py-2 px-3 rounded-sm font-bold hover:-rotate-y-20 hover:rotate-x-20 duration-400 cursor-default">
                        <p>data:</p>
                      <div className="bg-white h-30 w-5 rotate-45 opacity-70 absolute -top-8 -left-15 group-hover:left-30 duration-400"></div>
                      </div>
                      <div className="bg-[#252b2b] w-fit selection:text-[#252b2b] selection:bg-[#efdfc5] border-b-0 border-[#202020] hover:border-b-4 hover:border-r-4 border-r-0 relative group overflow-hidden py-2 px-3 rounded-sm font-bold hover:-rotate-y-20 hover:rotate-x-20 duration-400 cursor-default">
                        <p>responsive:</p>
                      <div className="bg-white h-30 w-5 rotate-45 opacity-70 absolute -top-8 -left-15 group-hover:left-30 duration-400"></div>
                      </div>
                    </div>
                    <div className="relative w-full h-180 flex justify-center items-center ">
                      <div className="bg-white w-20 h-20 rounded-full absolute shadow-[0_0_10px_1px_#efdfc5] z-5 peer/menu flex justify-center items-center cursor-default">examples</div>
                      <div className="bg-[#efdfc5]  w-10 h-10 rounded-4xl absolute z-4 hover:w-full hover:h-full overflow-hidden peer-hover/menu:h-40 peer-hover/menu:w-40 duration-600 ease-in-out">
                        
                      </div>
                    </div>
                    
                </div>
            </section>
        </main>
    </React.Fragment>
  )
}
