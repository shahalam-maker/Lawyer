import React from "react";
export default function Footer() {
  return (
    <footer className="bg-black text-gray-300 py-12 px-6 md:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Left Section */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            {/* Law Icon (Replace with your own image if needed) */}
            <span className="text-3xl">⚖️</span>
          </div>
          <p className="mb-4 text-sm">
            We’re proud that our law firm offers top-notch legal service for a
            nationwide affordable price.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4">
            <a href="#" className="w-8 h-8 flex items-center justify-center border border-gray-400 hover:bg-orange-500 hover:text-black transition rounded">
              {/* Facebook SVG */}
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 5 3.66 9.13 8.44 9.88v-6.99H8.08v-2.89h2.36V9.83c0-2.34 1.39-3.64 3.52-3.64 1.02 0 2.09.18 2.09.18v2.3h-1.18c-1.16 0-1.52.72-1.52 1.45v1.74h2.58l-.41 2.89h-2.17v6.99C18.34 21.13 22 17 22 12z" />
              </svg>
            </a>
            <a href="#" className="w-8 h-8 flex items-center justify-center border border-gray-400 hover:bg-orange-500 hover:text-black transition rounded">
              {/* Instagram SVG */}
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M7 2C4.243 2 2 4.243 2 7v10c0 2.757 2.243 5 5 5h10c2.757 0 5-2.243 5-5V7c0-2.757-2.243-5-5-5H7zm10 2c1.654 0 3 1.346 3 3v10c0 1.654-1.346 3-3 3H7c-1.654 0-3-1.346-3-3V7c0-1.654 1.346-3 3-3h10zm-5 3c-2.757 0-5 2.243-5 5s2.243 5 5 5a5 5 0 100-10zm0 2a3 3 0 110 6 3 3 0 010-6zm4.5-2a1.5 1.5 0 11-.001 2.999A1.5 1.5 0 0116.5 7z" />
              </svg>
            </a>
            <a href="#" className="w-8 h-8 flex items-center justify-center border border-gray-400 hover:bg-orange-500 hover:text-black transition rounded">
              {/* X (Twitter) SVG */}
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.5 11.24H16.36l-5.214-6.822L4.9 21.75H1.59l7.73-8.835L1.25 2.25h7.12l4.713 6.231 5.16-6.231z" />
              </svg>
            </a>
            <a href="#" className="w-8 h-8 flex items-center justify-center border border-gray-400 hover:bg-orange-500 hover:text-black transition rounded">
              {/* LinkedIn SVG */}
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 3A2.94 2.94 0 0122 6v12a2.94 2.94 0 01-3 3H5a2.94 2.94 0 01-3-3V6a2.94 2.94 0 013-3h14M8.3 17V10.7H5.7V17h2.6M7 9.6a1.3 1.3 0 100-2.6 1.3 1.3 0 000 2.6m10 7.4V13.3c0-2.1-1.2-3-2.7-3-1.2 0-1.8.7-2.1 1.3V10.7H9.7c.1.7 0 6.3 0 6.3h2.5v-3.5c0-.2 0-.3.1-.5.2-.3.5-.7 1.1-.7.8 0 1.1.5 1.1 1.3V17H17z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Useful Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">USEFUL LINKS</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#">About Us</a></li>
            <li><a href="#">Case Style 01</a></li>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">Corporate Law</a></li>
            <li><a href="#">Family Law</a></li>
            <li><a href="#">Real Estate Law</a></li>
          </ul>
        </div>

        {/* Office Info */}
        <div>
          <h3 className="text-white font-semibold mb-4">OFFICE INFO</h3>
          <ul className="space-y-3 text-sm">
            <li>📞 +613-1701-2345</li>
            <li>✉️ email@gmail.com</li>
            <li>📍 21 King Street 2100, Australia</li>
            <li>🕒 Mon to Fri, 9.00 am to 6.00 pm</li>
          </ul>
        </div>

        {/* Subscribe */}
        <div>
          <h3 className="text-white font-semibold mb-4">SUBSCRIBE NOW</h3>
          <p className="text-sm mb-4">We’re proud that our law firm offers top-notch.</p>
          <div className="flex flex-col gap-3">
            <input
              type="email"
              placeholder="Your Email*"
              className="bg-black border-b border-gray-500 focus:outline-none focus:border-yellow-400 p-2"
            />
            <button className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-full text-black font-semibold flex items-center justify-center gap-2">
              Subscribe Now →
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-700 mt-12 pt-6 text-center text-sm text-gray-400">
        © 2025-2026 Law.com
      </div>
    </footer>
  );
}
