import React from 'react'
import Logo from '../assets/Logo.png'
import Arrow from '../assets/Arrow.png'
// import Photo2 from '../assets/Photo2.png'
import Hero from '../assets/Hero.png'
import Image212 from '../assets/image212.png'
import {Link} from 'react-router-dom'
function Header() {
  return (
   
<>

    <div className='max-w-8xl h-[88pxpx] bg-[#0E100F]'>
        <div className='flex justify-between items-center py-[16px] px-[120px]'>
                <img src={Logo} alt="" />
                  <div className='flex gap-8 text-white font-light text-[16px]'>
                     {/* <a href="#">Home</a>
                     <a href="#">About Us</a>
                     <a href="#">OurTeam</a>
                     <a href="#">PracticeArea</a>
                     <a href="/contact" className='text-white'>Contacts</a> */}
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
  </div>
<div className=''>
    <img src={Hero} alt="" className='w-full'/>
</div>  

  <section className='w-full h-[370px] bg-black text-white'>
    <div className='py-[80px] px-[200px]'>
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
  </section>

  <div className="bg-black text-white min-h-screen flex items-center justify-center p-8  border-t-1 border-t-white">
<div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center max-w-6xl">
{/* Left Side Image */}
<div className="w-full flex justify-center">
<img
src={Image212}
alt="Scales of Justice"
className="rounded-lg shadow-lg"
/>
</div>


{/* Right Side Content */}
<div className="space-y-6">
<h2 className="text-3xl md:text-4xl font-bold leading-snug">
Experienced Attorneys <br /> Professional Approach.
</h2>


<p className="text-gray-400 relative">
<span className="absolute -left-6 top-0 text-orange-500 text-4xl">&#123;</span>
We denounce with righteous indignation and dislike men who are so
beguiled and demoralized by the charms of pleasure of the moment,
so blinded by desire, that they cannot foresee the pain and trouble
that are bound to ensue; and equal blame belongs to those who fail
in their duty through weakness of will, which is the same as saying
through shrinking from toil and pain.
<br />
<br />
That they cannot foresee the pain and trouble that are bound to ensue;
and equal blame belongs to those who fail in their duty through weakness
of will, which is the same as saying through shrinking from toil and pain.
<span className="absolute -right-6 bottom-0 text-orange-500 text-4xl">&#125;</span>
</p>


<button className="bg-orange-500 text-black px-6 py-3 rounded-full font-semibold flex items-center space-x-2 hover:bg-orange-600 transition">
<span>Contact Us</span>
<span>→</span>
</button>
</div>
</div>
</div>
    
    
    </>
    
  )
}

export default Header;