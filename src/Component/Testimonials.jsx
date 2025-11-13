import React from "react";
import Profile1 from '../assets/Profile Photo.png'
import Profile2 from '../assets/Profile Photo (2).png'
import Profile3 from '../assets/Profile Photo.png'

export default function Testimonials() {
  return (
    <section className="bg-black text-white py-16 px-6">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold">What Our Clients Say</h2>
      </div>

      {/* Cards Wrapper */}
      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {/* Card 1 */}
        <div className="border border-gray-700 rounded-xl p-6 flex flex-col justify-between">
          {/* Profile Section */}
          <div className="flex items-center just
          ify-between mb-4">
            <img
              src={Profile1}
              alt="client"
              className="w-12 h-12 rounded-full"
            />
            <span className="text-sm text-gray-400">Allitic</span>
          </div>

          {/* Quote Section */}
          <p className="text-lg italic mb-6">
            “That they cannot foresee the pain and trouble that are bound to
            ensue;”
          </p>

          {/* Name & Position */}
          <div>
            <h4 className="font-semibold">Dani Slavska</h4>
            <p className="text-sm text-gray-400">
              CTO, Allitic <br /> New York City, New York
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="border border-gray-700 rounded-xl p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <img
              src={Profile2}
              alt="client"
              className="w-12 h-12 rounded-full"
            />
            <span className="text-sm text-gray-400">Buildwave</span>
          </div>
          <p className="text-lg italic mb-6">
            “That they cannot foresee the pain and trouble that are bound to
            ensue;”
          </p>
          <div>
            <h4 className="font-semibold">Dani Slavska</h4>
            <p className="text-sm text-gray-400">
              CTO, Buildwave <br /> New York City, New York
            </p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="border border-gray-700 rounded-xl p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <img
              src={Profile3}
              alt="client"
              className="w-12 h-12 rounded-full"
            />
            <span className="text-sm text-gray-400">InHive</span>
          </div>
          <p className="text-lg italic mb-6">
            “That they cannot foresee the pain and trouble that are bound to
            ensue;”
          </p>
          <div>
            <h4 className="font-semibold">Jim Haipert</h4>
            <p className="text-sm text-gray-400">
              CTO, InHive <br /> New York City, New York
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Dots */}
      <div className="flex justify-center mt-10 space-x-3">
        <span className="w-3 h-3 bg-white rounded-full"></span>
        <span className="w-3 h-3 border border-white rounded-full"></span>
      </div>
    </section>
  );
}
