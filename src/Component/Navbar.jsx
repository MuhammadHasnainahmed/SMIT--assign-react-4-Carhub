import React from 'react'
import { IoPhonePortraitOutline } from "react-icons/io5";
import { CgProfile } from "react-icons/cg";

function Navbar() {
  return (
    <>
      
      <nav className='flex justify-between items-center p-7 font-sans font-semibold'>
         

         <div className='flex gap-11 items-center'>
            <img src="/logo.png" alt="logo" className='w-24' />
            <ul className='flex gap-7 list-none'>
                <li>Home</li>
                <li>Listings</li>
                 <li>Blogs</li>
                 <li>About</li>
                 <li>Contact</li>
                 <div className='flex gap-2 items-center'>
                 <IoPhonePortraitOutline />
                 <li>+92 123 456 789</li>
                 </div>
            </ul>


         </div>

            <div className='flex gap-4'>
                <div className='flex gap-2 items-center '>
                     <CgProfile />
                <button > Sign In</button>
                </div>
                <button className=' border-2 border-solid border-black rounded-2xl px-8 py-4'>Submit Listings</button>
            </div>
      </nav>

    </>
  )
}

export default Navbar
