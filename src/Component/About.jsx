import React from 'react'
import Logo from '../assets/Logo.png'
import Arrow from '../assets/Arrow.png'
import Company1 from '../assets/company1.png';
import Company2 from '../assets/company2.png';
import Company3 from '../assets/company3.png';
import TrustedCompanies from '../Component/TrustedCompanies'
import Hello from '../assets/Hello.png'
import Content from '../assets/content.png'
import Image5 from '../assets/image5.png'
import Image6 from '../assets/image6.png'
import Image7 from '../assets/image7.png'
import PracticeAreas from '../assets/PracticeAreas.png'
import ContactSection from './ContactSection';
import Footer from './Footer';
import Icon2 from '../assets/icon2.png'
import Icon4 from '../assets/icon4.png'
import {Link} from 'react-router-dom'
function About() {
  return (
    <div>
        <section className='max-w-8xl h-[790px] bg-[#0E100F]'>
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
           <a href="/login" className='text-white'>LogIn</a>
           <a href="/signup" className='flex justify-center items-center gap-2 border rounded-4xl  px-[40px] py-[16px] text-white hover:[#FC8608] hover:border-[#FC8608]' >SignUp <span><img src={Arrow} alt="" /></span></a>
          </div>
       </div>
            <div className='w-[1440px] h-[154px] flex  flex-row justify-between  items-center text-white my-[60px] px-[140px]'>
                <div>
                    <p className='text-[#D1B06B]'>Law Firm</p>
                    <h1 className='text-[40px] font-bold'>About Us</h1>
                </div>

                <div>
                    <p className='text-[22px] font-light'>Your Legal Partners,<br /> Ensuring Justice and <br /> Peace of Mind</p>
                </div>
            </div>

            <div className='w-[1322px] h-[300px] border-amber-50 border-t-1 ml-[120px] mr-[-2px] flex gap-[42px] '>
                <div className='w-[430px] h-[200px] pt-8'>
                    <img  src={Company1} alt="" />
                </div>
                <div className='w-[430px] h-[200px] pt-8'>
                    <img src={Company2} alt="" />
                </div>
                <div className='pt-8' >
                    <img src={Company3} alt="" className='w-[430px] h-[230px] object-cover'/>
                </div>
            </div>
        </section>

        <TrustedCompanies></TrustedCompanies>
        <div className='py-[80px] px-[200px] bg-black text-white'>
        <div className='text-center'>
        <h1 className='text-[40px] font-bold'>20 Year Of Experience In Various Cases</h1>
        <p className='text-[15px] font-light'>We’re proud that our law firm offers top-notch legal service for a nationwide affordable price! With us you’ll never feel like the lawyers are just robbers in suits, besides, we win 98% of all cases. </p>
       </div>
         <div className='flex justify-center items-center py-10 gap-20'>
        <span className='flex flex-col gap-3 justify-center items-center'>
          <h1 className='text-[30px] font-bold'>1998</h1>
          <h4 className='text-[10px]'>YEAROF</h4>
          <p className='text-[10px]'>ESTABLISHMENT</p>
          
        </span>
        <span className='flex flex-col gap-3 justify-center items-center'>
          <h1 className='text-[30px] font-bold'>547</h1>
          <h4 className='text-[10px]'>CASE</h4>
          <p className='text-[10px]'>WON</p>
          
        </span>
        <span className='flex flex-col gap-3 justify-center items-center'>
          <h1 className='text-[30px] font-bold'>45+</h1>
          <h4 className='text-[10px]'>TRUSTING</h4>
          <p className='text-[10px]'>CLIENT</p>
          
        </span>
        <span className='flex flex-col gap-3 justify-center items-center'>
          <h1 className='text-[30px] font-bold'>1998</h1>
          <h4 className='text-[10px]'>BUSINESS</h4>
          <p className='text-[10px] font-light'>PARTNER</p>
        </span>
      </div>
      </div>

      {/* Our Story */}
      <section className='w-max-8dxl h-[528px] border-2 mx-auto bg-black'>
         <div className='my-[90px] mx-auto border-2 w-[900px] h-[400px] flex justify-center items-center'>
            <div >
                <img src={Hello} alt="" className='w-[406px] h-[400px] object-contain' />
            </div>
            <div>
               <img className='mt-12 h-[400px]' src={Content} alt="" />
            </div>
         </div>
      </section>

      {/* Related Attronous */}

      <section className='max-w-8xl h-[740px] bg-[#0E100F]'>
        <h1 className='text-white text-center text-[40px] font-bold pt-20'>Related Attorneys</h1>
          <div className='flex justify-center items-center gap-3 mt-20'>
              <img src={Image5} alt="" className='w-[370px] h-[400px] object-contain border-white border-1' />
              <img src={Image6} alt="" className='w-[370px] h-[400px] object-contain border-white border-1'/>
              <img src={Image7} alt="" className='w-[370px] h-[400px] object-contain border-white border-1' />
          </div>
      </section>

      {/* Practice Area */}
      {/* <section className='w-[1440px] h-[600px] bg-[#0E100F]'>
        <div className='pb-18'>
           <img src={PracticeAreas} alt="" />
        </div>
      </section> */}
      <section className="max-w-8xl h-[678px] gap-10 flex justify-center items-center  bg-black">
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
              <a href="" className="text-[#FC8608]">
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

      <ContactSection></ContactSection>
      <Footer></Footer>
    </div>
  )
}

export default About
