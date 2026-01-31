import React from 'react'

export default function Explore() {
  return (
    <React.Fragment>
        <main>
            <section className='bg-[#252b2b] py-20'>
                <div className="container mx-auto px-20">
                    <form>
                        <label>
                            <input className='border-2 border-[#dc2011] rounded-md text-[#dc2011] text-xl py-2 px-10 w-full' type="text" placeholder='Search for ideas' />
                        </label>
                    </form>
                    <div className="py-5 flex justify-evenly">
                        <select className='select-none border-2 border-[#dc2011] rounded-md text-[#dc2011] text-xl py-1 px-5 w-fit' style={{ fontFamily: "Pixelify Sans, sans-serif" }}>
                            <option className='bg-[#252b2b]' style={{ fontFamily: "Pixelify Sans, sans-serif" }}  disabled selected hidden>Display</option>
                            <option className='bg-[#252b2b]' style={{ fontFamily: "Pixelify Sans, sans-serif" }} >New Ideas</option>
                            <option className='bg-[#252b2b]' style={{ fontFamily: "Pixelify Sans, sans-serif" }} >Old Ideas</option>
                            <option className='bg-[#252b2b]' style={{ fontFamily: "Pixelify Sans, sans-serif" }} >Popular Ideas</option>
                        </select>
                    </div>
                </div>
            </section>
        </main>
    </React.Fragment>
  )
}
