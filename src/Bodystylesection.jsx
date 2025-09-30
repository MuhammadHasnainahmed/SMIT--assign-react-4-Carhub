import React from 'react'
import {bodystyle} from './mocks.js'
function Bodystylesection() {
  return (
    <div>
        <h1 className='text-4xl font-semibold text-center m-8 mt-20' >Select a Body Style</h1>


        <div className='grid grid-cols-3 md:grid-cols-6 gap-4 p-4'>
           {
            bodystyle.map((item)=>(
                <div key={item.name} className='flex flex-col items-center gap-2 shadow-xl  p-4 rounded-lg bg-white cursor-pointer'>
                    <img src={item.image} alt={item.name} />
                    <p>{item.name}</p>
                </div>
            ))
           }
        </div>
    </div>
  )
}

export default Bodystylesection
