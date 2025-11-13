import React from 'react'
import Logo from '../assets/Logo.png'
import Arrow from '../assets/Arrow.png'
import Help from '../assets/Help.png'
import Image14 from '../assets/image14.png'
import Footer from './Footer'
import {Link} from 'react-router-dom'
function ContactUs() {
  return (
    <div className=' h-[552px] bg-[#0E100F]'>
        <div className='flex justify-between items-center py-[16px] px-[120px]'>
                <img src={Logo} alt="" />
                  <div className='flex gap-8 text-white font-light text-[16px]'>
                     <Link to="/">Home</Link>
                    <Link to="/contact">AboutUs</Link>
                    <Link to="/ourteam">Our Team</Link>
                    <Link to="/practice-areas">PracticeArea</Link>
                    <Link to="/contact">Contacts</Link>
                  
                  </div>
                  <div className='flex items-center gap-5'>
                   <a href="/login" className='text-white'>LogIn</a>
                   <a className='flex justify-center items-center gap-2 border rounded-4xl  px-[40px] py-[16px] text-white hover:text-[#FC8608] hover:border-[#FC8608]' href="#">SignUp <span><img src={Arrow} alt="" /></span></a>
                  </div>
        </div>

        <div className='flex justify-center items-center h-[400px]  mt-10 mx-auto'>
           <img src={Help} alt="" />
        </div>

        {/* <div className='w-full h-[1px] bg-[#2c2c2c] '></div> */}
        {/* hello */}
     
         <div className="min-h-screen bg-black text-white flex items-center justify-center px-4">
       
      <div className="max-w-[1200px] w-full grid md:grid-cols-2 gap-40 mt-20">
        {/* Left side - Image */}
        <div className="hidden md:block">
          <img
            src={Image14}
            alt="Consultation"
            className="w-[400px] h-[450px] object-cover rounded-lg border-1 border-white"
          />
        </div>

        {/* Right side - Form */}
        <div className="flex flex-col justify-center">
          <h2 className="text-3xl font-bold mb-2">Request a Free Consultation</h2>
          <p className="text-sm text-gray-300 mb-6">
            Save money by bundling Litigation Services, Legal Process Services, and Criminal Defense and make your home into an energy saving machine!
          </p>

          <form className="space-y-4">
            <div className="flex gap-4">
              <input
                type="text"
                placeholder="First Name*"
                className="w-full px-4 py-2 bg-transparent border border-gray-600 rounded-md focus:outline-none focus:border-yellow-400"
              />
              <input
                type="email"
                placeholder="Email*"
                className="w-full px-4 py-2 bg-transparent border border-gray-600 rounded-md focus:outline-none focus:border-yellow-400"
              />
            </div>

            <div className="flex gap-4">
              <input
                type="tel"
                placeholder="Phone Number*"
                className="w-full px-4 py-2 bg-transparent border border-gray-600 rounded-md focus:outline-none focus:border-yellow-400"
              />
              <select className="w-full px-4 py-2 bg-transparent border border-gray-600 text-white rounded-md focus:outline-none focus:border-yellow-400">
                <option className="bg-black" value="">Services</option>
                <option className="bg-black" value="solar">Judicial Precedents</option>
                <option className="bg-black" value="battery">property law</option>
                <option className="bg-black" value="roofing">family law</option>
              </select>
            </div>

            <textarea
              placeholder="Write your message here..."
              className="w-full px-4 py-2 h-24 bg-transparent border border-gray-600 rounded-md focus:outline-none focus:border-yellow-400"
            ></textarea>

            <div className="flex items-center space-x-2">
              <input type="checkbox" id="terms" className="accent-yellow-500" />
              <label htmlFor="terms" className="text-sm text-gray-300">
                I hereby agree to the Terms & Conditions of Dotch
              </label>
            </div>

            <button
              type="submit"
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-2 px-6 rounded-full transition"
            >
              Send Message →
            </button>
          </form>
        </div>
      </div>
    </div>
    <div className='w-[1440px] h-[1px] bg-[#2c2c2c] mx-auto'></div>
    <Footer></Footer>
    </div>
  )
}

export default ContactUs

