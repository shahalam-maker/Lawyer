import React from 'react'
import Logo from '../assets/Logo.png';
import Arrow from  '../assets/Arrow.png';
import Footer from './Footer';

function Login() {
  return (
    <div className=' bg-black'>
      <div className='flex justify-between items-center py-[16px] px-[120px]'>
        <img src={Logo} alt="" />
         <div className='flex gap-8 text-[#FEFCE1] text-[16px]'>
              <a href="#">Home</a>
                     <a href="#">About Us</a>
                     <a href="#">OurTeam</a>
                     <a href="#">PracticeArea</a>
                     <a href="/contact" className='text-white'>Contacts</a> 
         </div>
         <div className='flex items-center gap-5'>
          <a href="/login" className='text-white'>LogIn</a>
          <a href="/signup" className='flex justify-center items-center gap-2 border rounded-4xl  px-[40px] py-[16px] text-white hover:text-[#FC8608] hover:border-[#FC8608]'>SignUp <span><img src={Arrow} alt="" /></span></a>
         </div>
      </div> 


      {/* hay login */}
          <div className=" inset-0 flex items-center justify-center bg-black/70 ">
      <div className="bg-[#1e1e1e] text-white rounded-xl p-8 w-[380px]  relative border-1 border-white  my-10">
        {/* Close Button */}
        <button className="absolute top-3 right-4 text-gray-400 hover:text-white text-xl">
          ✕
        </button>
        {/* User Icon */}
        <div className="flex justify-center mb-4">
          <div className="w-14 h-14 bg-gray-700 rounded-full flex items-center justify-center">
            <span className="text-3xl">🙍‍♂️</span>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-center text-xl font-semibold mb-2">
          Create an account
        </h2>
        <p className="text-center text-sm text-gray-400 mb-5">
          Already have an account?{" "}
          <span className="text-yellow-400 cursor-pointer hover:underline">
            Log in
          </span>
        </p>

        {/* Social Buttons */}
        <div className="space-y-3 mb-6">
          <button className="w-full bg-[#f9f5e6] text-black font-medium py-2 rounded-full hover:bg-[#f4f1dc] transition">
            Continue with Facebook
          </button>
          <button className="w-full bg-[#f9f5e6] text-black font-medium py-2 rounded-full hover:bg-[#f4f1dc] transition">
            Continue with Google
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center mb-6">
          <div className="flex-grow h-px bg-gray-600"></div>
          <span className="text-gray-400 text-sm mx-3">OR</span>
          <div className="flex-grow h-px bg-gray-600"></div>
        </div>

        {/* Email Input */}
        <div className="mb-5">
          <label className="text-sm text-gray-300">Your email</label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full mt-2 p-2 bg-black/40 border border-gray-600 rounded-md focus:outline-none focus:ring-1 focus:ring-yellow-400"
          />
        </div>

        {/* Submit Button */}
        <button className="w-full bg-yellow-400 text-black font-semibold py-2 rounded-full hover:bg-yellow-300 transition">
          Create an account
        </button>
      </div>
    </div>
        <div className='w-[1440px] h-[1px] bg-[#2c2c2c] mx-auto'></div>
    <Footer></Footer>
    </div>
  )
}

export default Login;