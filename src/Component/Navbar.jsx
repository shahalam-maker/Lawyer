import { useState } from "react";
import { Link } from "react-router-dom";
import Logo from "../assets/logo.png"; // apna path yahan dal
import Arrow from "../assets/arrow.png"; // apna path yahan dal
import { Menu, X } from "lucide-react"; // icons for mobile
import React from "react";
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-black text-[#FEFCE1]">
      <div className="flex justify-between items-center py-4 px-6 sm:px-10 md:px-20 lg:px-[120px]">
        {/* Logo */}
        <img src={Logo} alt="Logo" className="w-10 sm:w-20 md:w-10 lg:w-10" />

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-[10px] md:text-[10px] lg:text-[16px]">
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/ourteam">Our Team</Link>
          <Link to="/practice-areas">Practice Area</Link>
          <Link to="/contact">Contacts</Link>
        </div>

        {/* Right Side Buttons */}
        <div className="hidden md:flex items-center gap-5">
          <Link to="/login">Log In</Link>
          <Link
            to="/signup"
            className="flex justify-center items-center gap-2 border border-white rounded-full px-5 py-2 text-white hover:text-[#FC8608] hover:border-[#FC8608] transition"
          >
            Sign Up
            <span>
              <img src={Arrow} alt="Arrow" className="w-4" />
            </span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col items-center gap-4 pb-6 text-[15px]">
          <Link onClick={() => setMenuOpen(false)} to="/">Home</Link>
          <Link onClick={() => setMenuOpen(false)} to="/about">About Us</Link>
          <Link onClick={() => setMenuOpen(false)} to="/ourteam">Our Team</Link>
          <Link onClick={() => setMenuOpen(false)} to="/practice-areas">Practice Area</Link>
          <Link onClick={() => setMenuOpen(false)} to="/contact">Contacts</Link>

          <div className="flex flex-col items-center gap-3 mt-2">
            <Link to="/login">Log In</Link>
            <Link
              to="/signup"
              className="flex justify-center items-center gap-2 border border-white rounded-full px-6 py-2 text-white hover:text-[#FC8608] hover:border-[#FC8608] transition"
            >
              Sign Up
              <span>
                <img src={Arrow} alt="Arrow" className="w-4" />
              </span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}