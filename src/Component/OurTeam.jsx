import React from 'react'
import Logo from '../assets/Logo.png'
import Arrow from '../assets/Arrow.png'
import Image10 from '../assets/image10.png';
import Image5 from '../assets/image5.png'
import Image6 from '../assets/image6.png'
import Image7 from '../assets/image7.png'
import Flipcart1 from '../assets/flipcart1.png'
import Flipcart2 from '../assets/flipcart2.png'
import Testimonials from '../Component/Testimonials.jsx';
import ContactSection from './ContactSection';
import Footer from './Footer';
import { Link } from 'react-router-dom';

function OurTeam() {
  return (
    <>
    <section className='max-w-8xl h-[700px] bg-[#0E100F]'>
            <div className='flex justify-between items-center py-[16px] px-[120px]'>
                   <img src={Logo} alt=""/>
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

        <div className='max-w-8xl h-[473px]  ml-[120px] mt-[70px]'>
        
        <div className='flex flex-nowrap items-center justify-start gap-60 '>
          <div className='w-[500px] h-[300px] text-left pt-12 p-4'>
            <h1 className='text-white text-[40px] font-bold'>Meet Our Team</h1>
            <p className='text-white text-[15px] font-light'>Discover the faces behind our exceptional legal team. With a <br /> wealth of experience and a dedication to your success, our <br /> attorneys are not just legal professionals, but your trusted  <br /> partners on your legal journey</p>
          </div>
          <div className='ml-90'>
            <img src={Image10} alt="" className='w-[406px] h-[473px] object-contain0 border-1 border-white'/>
          </div>
        </div>
        </div>
         <hr className='text-white w-[1400px] ml-[120px] mt-10' />
    </section>


    {/* Our Attronous */}
 <section className='w-full h-[1871px] bg-[#0E100F] py-[100px] flex flex-nowrap justify-center'>

    
      <div className='w-[1700px] h-[1653px] text-3xl font-bold'>
              <h1 className='text-center text-white mb-10'>Our Attorneys</h1>
          <div className='flex flex-nowrap w-[1600px] h-[521px] justify-around gap-38 '>
            <img src={Image5} alt="" className='border-1 border-white w-[300px] h-[450px] object-cover'/>
            <img src={Image6} alt=""  className='border-1 border-white w-[300px] h-[450px] object-cover' />
            <img src={Image7} alt=""  className='border-1 border-white w-[300px] h-[450px] object-cover'/>
          </div>
          <div className='flex flex-nowrap w-[1600px] h-[521px] justify-around gap-38 '>
            <img src={Flipcart1} alt="" className='border-1 border-white w-[300px] h-[450px] object-cover'/>
            <img src={Flipcart2} alt=""  className='border-1 border-white w-[300px] h-[450px] object-cover' />
            <img src={Image7} alt=""  className='border-1 border-white w-[300px] h-[450px] object-cover'/>
          </div>
          <div className='flex flex-nowrap w-[1600px] h-[521px] justify-around gap-38 '>
            <img src={Flipcart1} alt="" className='border-1 border-white w-[300px] h-[450px] object-cover'/>
            <img src={Image6} alt=""  className='border-1 border-white w-[300px] h-[450px] object-cover' />
            <img src={Flipcart2} alt=""  className='border-1 border-white w-[300px] h-[450px] object-cover'/>
          </div>
          <hr className='text-white'/>
      </div>
    </section>

         <div className='bg-[#0E100F]'>
              <Testimonials></Testimonials>
         </div>
         <ContactSection></ContactSection>
         <Footer></Footer>
         
    </>
  )
}

export default OurTeam