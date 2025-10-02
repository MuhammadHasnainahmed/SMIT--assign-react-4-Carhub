import React from 'react'
import { bigmatter } from './mocks.js'
function Bigmatter() {
  return (
   <>
     <div className='bg-[#F9FBFC] flex justify-around '>
         <div className='w-1/4'>
            <h1 className='text-4xl font-semibold  m-8 mt-20'>We're BIG on what
matters to you</h1>
         </div>


         <div className='grid grid-cols-1 md:grid-cols-2 w-1/2 gap-4 p-6'>
 {

     bigmatter.map((item) => (
           
        <>
          
          <div className=' flex flex-col items-start gap-2 shadow-xl  p-10 rounded-lg bg-white cursor-pointer'>
           

             <img src={item.icon} alt={item.icon} />
             <h1>{item.heading}</h1>
             <p>{item.description}</p>
            </div>
          
        </>
                
         
    )
    
    
)
}


         </div>
     </div>
   </>
  )
}

export default Bigmatter
