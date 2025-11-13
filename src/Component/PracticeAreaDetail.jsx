import React from 'react'
import Logo from '../assets/Logo.png'
import Arrow from '../assets/Arrow.png'
import Icon from '../assets/icon.png'
import Image9 from '../assets/image9.png'
import Image12 from '../assets/image12.png'
import PracticeAreas from '../assets/PracticeAreas.png'
import ContactSection from './ContactSection'
import Footer from './Footer'
import Testimonials from '../Component/Testimonials'

import Icon2 from '../assets/icon2.png'
import Icon3 from '../assets/icon3.png'
import Icon4 from '../assets/icon4.png'
import { Link } from 'react-router-dom'

function PracticeAreaDetail() {
  return (
    <div>
        <section className='w-full h-[500px]  bg-[#0E100FF7]'>
            <div className='flex justify-between items-center py-[16px] px-[120px]'>
                   <img src={Logo} alt="" />
                     <div className='flex gap-8 text-[#FEFCE1] text-[16px]'>
                    <Link to="/">Home</Link>
                    <Link to="/contact">AboutUs</Link>
                    <Link to="/ourteam">Our Team</Link>
                    <Link to="/practice-areas">PracticeArea</Link>
                    <Link to="/contact">Contacts</Link>
                       </div>
                     <div className='flex items-center gap-5'>
                      <a href="#" className='text-white'>LogIn</a>
                      <a className='flex justify-center items-center gap-2 border rounded-4xl  px-[40px] py-[16px] text-white hover:text-white hover:border-[#FC8608]' href="#">SignUp <span><img src={Arrow} alt="" /></span></a>
                     </div>
                  </div>

          <div className='w-full h-[200px]  px-[120px] mt-20 flex justify-between items-center font-normal  text-white'>
            <div className='mb-18'>
                <img src={Icon} alt="" />
                <h3 className='text-[#D1B06B] font-semibold mt-3'>Legal Service</h3>
                <h1 className='text-[76px] font-bold'>Business Law</h1>
            </div>
             <div className=''>
                <p className='font-extralight'>Explanation of business law as it pertains to individuals, businesses, and <br />
                   governments. Differences between common law and civil law systems, <br />
                   and their applications in business.
                </p>
            </div>
          </div>

          <div className='w-[1600px] h-[1px] bg-[#2c2c2c] mt-8 ml-30'></div>
        </section>

        {/* hello */}
       <section className="bg-black text-white p-8 md:p-16 font-sans">
      <div className="mx-auto px-[120px]">
        
        {/* Main Content Area: Left Text and Right Sidebar */}
        <div className="flex flex-col lg:flex-row gap-20 lg:gap-20">
          
          {/* Left Text Content */}
          <div className="flex-1 lg:max-w-4xl">
            
            {/* About This Service */}
            <h1 className="text-4xl md:text-5xl font-bold mb-8">
              About this service
            </h1>
            
            <p className="text-gray-300 mb-6 leading-relaxed">
              At **business law**, we believe in the power of **innovation**, **collaboration**, and **dedication** to create lasting value for our clients, partners, and the community. Since our founding, we have committed ourselves to pushing the boundaries of what's possible, **transforming industries**, and making a meaningful impact through the solutions we provide. With **decades of experience** in [industry], we strive to be more than just a business—we aim to be a trusted partner in the growth and success of those we serve.
            </p>
            
            <p className="text-gray-300 mb-12 leading-relaxed">
              Our mission is to empower businesses by providing them with **cutting-edge business law** that drive efficiency and growth. We strive to be at the **forefront of innovation**, constantly evolving to meet the needs of our clients.
            </p>
            
            {/* Business Overview */}
            <h2 className="text-3xl md:text-4xl font-bold mb-8 mt-12">
              Business Overview
            </h2>
            
            <p className="text-gray-300 mb-12 leading-relaxed">
              We believe that our success is built on a **foundation of core values** that guide every decision we make. These values are not just words on a page—they are the principles that **define who we are** and how we do business. We operate with **honesty**, **transparency**, and **ethical standards** in all aspects of our work. Trust is the cornerstone of our relationships with clients, partners, and employees. We are always looking for new and better ways to serve our clients. By staying ahead of industry trends and investing in research and development, we ensure that our solutions are at the **cutting edge of technology and business practices**.
            </p>

            {/* Business Overview Image (Black and White) */}
            <div className="w-full h-80 overflow-hidden">
                <img
                  src={Image12}
                  alt="Man standing in a formal setting"
                  className="w-full h-full object-cover filter grayscale"
                  // Note: filter grayscale adds the black and white effect
                />
            </div>
          </div>
          
          {/* Right Sidebar (Fixed/Sticky on large screens, optional) */}
          {/* For simplicity, I'm making it a regular element here. */}
          <div className="lg:w-80 p-6 bg-[#1a1a1a] border border-gray-800 rounded-lg lg:mt-24 shadow-lg"> 
            
            {/* Profile Info */}
            <div className="flex items-center mb-6">
              <img
                src={Image9}
                alt="Gems Haward"
                className="w-12 h-12 rounded-full object-cover mr-4"
              />
              <div>
                <p className="text-xl font-semibold">Gems Haward</p>
                <p className="text-sm text-gray-400">Business Law</p>
              </div>
            </div>
            
            {/* Stats */}
            <div className="flex justify-between py-6 border-t border-b border-gray-700">
              <div className="text-center">
                <p className="text-3xl font-bold">12+</p>
                <p className="text-gray-400 text-sm">Years of</p>
                <p className="text-gray-400 text-sm -mt-1">Experience</p>
              </div>
              <div className="text-center border-l border-r border-gray-700 px-4">
                <p className="text-3xl font-bold">30+</p>
                <p className="text-gray-400 text-sm">Partners</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold">30+</p>
                <p className="text-gray-400 text-sm">Customers</p>
              </div>
            </div>
            
            {/* Services List */}
            <ul className="mt-6 space-y-3">
              {[
                'Legal documents',
                'Attorney services',
                'Tax Services',
                'Vat Services'
              ].map((service, index) => (
                <li key={index} className="flex items-center text-gray-300">
                  <svg
                    className="w-5 h-5 text-green-500 mr-3 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    ></path>
                  </svg>
                  {service}
                </li>
              ))}
            </ul>
            
            {/* Hire Now Button */}
            <a
              href="#"
              className="mt-8 flex items-center text-orange-500 hover:text-orange-400 font-semibold"
            >
              Hire Now
              <svg
                className="w-5 h-5 ml-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                ></path>
              </svg>
            </a>
            
          </div>
        </div>
      </div>
    </section>


      {/* <section className='w-[1440px] h-[600px] bg-[#0E100F]'>
            <div className='pb-18'>
               <img src={PracticeAreas} alt="" />
            </div>
      </section> */}
       <section className="w-full h-[500px] gap-60 flex justify-center items-center  bg-black">
        
                <div className="px-10 border border-[#FEFCE1] w-[373px] h-[340px]  p-10">
                  <img src={Icon2} alt="" className="mb-10" />
                  <span className="text-[#FEFCE1] font-bold mb-10">
                    Insurance defence
                  </span>
                  <p className="text-[#FEFCE1]">
                    We’re proud that our law firm offers top-notch legal service for a
                    nationwide affordable price!
                  </p>
                  <div className="flex py-2 mr-40 ">
                    {" "}
                    <a href="" className="text-[#FC8608] ">
                      Learn More
                    </a>
                    <img src={Arrow} alt="" className="p-2" />
                  </div>
                </div>
      
                <div className="px-10 border border-[#FEFCE1] w-[373px] h-[340px] p-10">
                  <img src={Icon4} alt="" className="mb-10" />
                  <span className="text-[#FEFCE1] font-bold mb-10">
                    Land & assets
                  </span>
                  <p className="text-[#FEFCE1]">
                    We’re proud that our law firm offers top-notch legal service for a
                    nationwide affordable price!
                  </p>
                  <div className="flex py-2 mr-40">
                    {" "}
                    <a href="" className="text-[#FC8608]">
                      Learn More
                    </a>
                    <img src={Arrow} alt="" className=" p-2" />
                  </div>
                </div>
      
                <div className="px-10 border border-[#FEFCE1] w-[373px] h-[340px] p-10">
                  <img src={Icon2} alt="" className="mb-10" />
                  <span className="text-[#FEFCE1] font-bold mb-10">
                    Financial Law
                  </span>
                  <p className="text-[#FEFCE1]">
                    We’re proud that our law firm offers top-notch legal service for a
                    nationwide affordable price!
                  </p>
                  <div className="flex  justify-start py-2 mr-4">
                    {" "}
                    <a href="" className="text-[#FC8608]">
                      Learn More
                    </a>
                    <img src={Arrow} alt="" className="p-2" />
                  </div>
                </div>
       
              </section>
      <Testimonials></Testimonials>
     <ContactSection></ContactSection>
     <Footer></Footer>
    </div>
  )
}

export default PracticeAreaDetail