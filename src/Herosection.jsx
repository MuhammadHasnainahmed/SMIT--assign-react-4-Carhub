import React from 'react'
import Typewriter from 'typewriter-effect'

function Herosection() {
  return (
    <div 
      className="h-[750px] rounded-3xl bg-cover bg-center" 
      style={{ backgroundImage: "url('/heroimage.png')" }}
    >
      <div className="flex flex-col gap-7 items-center justify-center h-full text-white ">
        <p className="text-2xl">The World's Largest Used Car Dealership</p>
        <h1 className="text-6xl font-bold">
          <Typewriter
            options={{
              strings: ['Find Your Perfect Vehicle Online', 'Shop from Home', 'Fast & Free Delivery', 'Lowest Price Guarantee'],
              autoStart: true,
              loop: true, 
            }}
          />
        </h1>
      </div>
    </div>
  )
}

export default Herosection
