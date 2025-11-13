import React from "react";
import Image5 from '../assets/image5.png'
import Image6 from '../assets/image6.png'
import Image7 from '../assets/image7.png'
export default function OurAttorneys() {
  const attorneys = [
    {
      name: "John Smith",
      description:
        "We’re proud that our law firm offers top-notch legal service.",
      image:
        // "https://images.unsplash.com/photo-1607746882042-944635dfe10e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        Image5,
      highlight: false,
    },
    {
      name: "Gems Haward",
      description:
        "We’re proud that our law firm offers top-notch legal service.",
      image:
      Image6,
      highlight: true,
    },
    {
      name: "Michael Lee",
      description:
        "We’re proud that our law firm offers top-notch legal service.",
      image:
        Image7,
      highlight: false,
    },
  ];

  return (
    <div className="bg-black text-white py-16 px-6 md:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold">Our Attorneys</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {attorneys.map((attorney, idx) => (
          <div
            key={idx}
            className={`relative border rounded-lg overflow-hidden ${
              attorney.highlight ? "bg-yellow-50 text-black" : "bg-black"
            }`}
          >
            <img
              src={attorney.image}
              alt={attorney.name}
              className="w-[380px] h-[400px] object-contain"
            />

            {attorney.highlight && (
              <div className="absolute bottom-6 left-6 right-6 bg-black text-white p-4 rounded-lg">
                <h3 className="text-lg font-semibold">{attorney.name}</h3>
                <p className="text-sm text-gray-300 mb-3">{attorney.description}</p>
                <button className="text-orange-500 font-medium flex items-center space-x-2">
                  <span>Hire Now</span>
                  <span>→</span>
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-12">
        <button className="bg-orange-500 text-black px-6 py-3 rounded-full font-semibold flex items-center space-x-2 hover:bg-orange-600 transition">
          <span>See All Attorneys</span>
          <span>→</span>
        </button>
      </div>
    </div>
  );
}
