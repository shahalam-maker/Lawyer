import React from 'react'
import { Routes, Route } from 'react-router-dom';
import Header from "./Header.jsx"
import PracticeAreas from "./PracticeAreas.jsx"
import OurAttorneys from './OurAttorneys.jsx'
import PricingTable from './PricingTable.jsx'
import Testimonials from './Testimonials.jsx'
import TrustedCompanies from './TrustedCompanies.jsx'
import Freq from './Freq.jsx'
import ContactSection from './ContactSection.jsx'
import Footer from './Footer.jsx'
import OurTeam from './OurTeam.jsx'

import PracticeAreaDetail from './PracticeAreaDetail'
import ContactUs from './ContactUs'
import About from './About.jsx'
import Login from './Login.jsx'
import Signup from './Signup.jsx'
function App() {
  return (

    <div>     
        <Routes>
      <Route
        path="/"
        element={
          <>
            <Header />
            <PracticeAreas />
            <OurAttorneys />
            <PricingTable />
            <Testimonials />
            <TrustedCompanies />
            <Freq></Freq>
            <ContactSection />
            <Footer />
          </>
        }
      />

      {/* Other Routes */}

       <Route path="/practice-areas" element={<PracticeAreaDetail />} />
      <Route path="/attorneys" element={<OurAttorneys />} />
       <Route path="/pricing" element={<PricingTable />} />
       <Route path="/testimonials" element={<Testimonials />} />
       <Route path="/trusted" element={<TrustedCompanies />} />
      {/* <Route path="/teamsingel" element={<TeamSingel />} /> */}
       <Route path="/ourteam" element={<OurTeam />} />
      <Route path="/about" element={<About />} />
       <Route path="/contact" element={<ContactUs />} />
       <Route path="/login" element={<Login />} />
       <Route path="/signup" element={<Signup />} />
     </Routes>
     </div>

  )
}

export default App