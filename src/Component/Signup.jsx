import React from "react";
import { FaUserAlt } from "react-icons/fa";
import Navbar from "./Navbar";
import Footer from "./Footer";
import  { useState } from "react";
import Logo from '../assets/Logo.png'
import Arrow from '../assets/Arrow.png'

import {Link} from 'react-router-dom'



function Signup(){
  const [visible, setVisible] = useState(true);

  return(
    <>
 <div className="w-full bg-cover bg-center min-h-screen flex justify-center flex-col items-center bg-black bg-opacity-90">
      <div className='flex justify-between items-center py-[16px] px-[120px] gap-100'>
                <img src={Logo} alt="" />
                  <div className='flex gap-8 text-white font-light text-[16px]'>
                       <Link to="/">Home</Link>
                    <Link to="/contact">AboutUs</Link>
                    <Link to="/teamsingel">Our Team</Link>
                    <Link to="/practice-areas">PracticeArea</Link>
                    <Link to="/contact">Contacts</Link>
                  </div>
                  <div className='flex items-center gap-5'>
                   <a href="/login" className='text-white'>LogIn</a>
                   <a className='flex justify-center items-center gap-2 border rounded-4xl  px-[40px] py-[16px] text-white hover:text-[#FC8608] hover:border-[#FC8608]' href="#">SignUp <span><img src={Arrow} alt="" /></span></a>
                  </div>
        </div>
{visible && (

      <div className=" mt-20 border-1 border-[#FEFCE1] bg-neutral-900 text-white  h-[800px] max-w-md rounded-md p-8 shadow-lg relative ">
        {/* Close Button */}
        <button  onClick={() => setVisible(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl">
          ✕
        </button>

        {/* Avatar Icon */}
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center text-3xl">
            <FaUserAlt />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-semibold text-center">Create an account</h2>
        <p className="text-center text-sm mt-1 text-gray-400">
          Don't  have an account?{" "}
          <a href="/login" className="text-[#FC8608] hover:underline">
           Login
          </a>
        </p>

        {/* Social Buttons */}
        <div className="mt-6 flex flex-col space-y-3">
          <button className="flex w-full h-12 items-center justify-center space-x-2 rounded-full bg-yellow-100 text-black shadow hover:bg-yellow-200">
            <span className="text-lg">ⓕ</span>
            <span className="text-sm font-medium">Continue with Facebook</span>
          </button>

          <button className="flex w-full h-12 items-center justify-center space-x-2 rounded-full bg-yellow-100 text-black shadow hover:bg-yellow-200">
            <span className="text-lg">Ⓖ</span>
            <span className="text-sm font-medium">Continue with Google</span>
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center my-10">
          
          <div className="flex-grow border-t border-gray-700"></div>
          <span className="px-3 text-gray-500 text-sm">OR</span>
          
          <div className="flex-grow border-t border-gray-700"></div>
          
         
        </div>

        

        {/* Email Input */}
        <label className="block text-sm mb-2 p-1 text-[#FEFCE1]">Your email</label>
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full h-12 rounded-full bg-transparent border border-[#FEFCE1] px-4 focus:outline-none focus:ring-2 focus:ring-[#FEFCE1]"
        />

            <label className="block text-sm mb-2 p-2 text-[#FEFCE1]">Your Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          className="w-full h-12 rounded-full bg-transparent border border-[#FEFCE1] px-4 focus:outline-none focus:ring-2 focus:ring-[#FEFCE1]"
        />
            <label className="block text-sm mb-2 p-2 text-[#FEFCE1]">Confirm Password</label>
        <input
          type="password"
          placeholder="Confirm Password "
          className="w-full h-12 rounded-full bg-transparent border border-[#FEFCE1] px-4 focus:outline-none focus:ring-2 focus:ring-[#FEFCE1]"
        />

        {/* Create Account Button */}
        <button className="w-full h-12 mt-6 rounded-full border border-[#FEFCE1] hover:bg-[#FEFCE1] text-gray-500">
          Get started
        </button>
             <label className="flex items-start text-sm text-gray-400">
            <input type="checkbox" className="mr-2" />
            I hereby agree to the Terms & Conditions of Dotch
          </label>
      </div>
)}
    </div>

   <Footer />

    </>
  )
  
}
export default Signup