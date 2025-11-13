import React from "react";

export default function PracticeAreas() {
  const areas = [
    {
      title: "Family law",
      description:
        "We’re proud that our law firm offers top-notch legal service for a nationwide affordable price!",
      icon: "👨‍👩‍👧",
      highlight: false,
    },
    {
      title: "Business law",
      description:
        "We’re proud that our law firm offers top-notch legal service for a nationwide affordable price!",
      icon: "💼",
      highlight: true,
    },
    {
      title: "Civil litigation",
      description:
        "We’re proud that our law firm offers top-notch legal service for a nationwide affordable price!",
      icon: "⚖️",
      highlight: false,
    },
    {
      title: "Insurance defense",
      description:
        "We’re proud that our law firm offers top-notch legal service for a nationwide affordable price!",
      icon: "💶",
      highlight: false,
    },
    {
      title: "Land & asset",
      description:
        "We’re proud that our law firm offers top-notch legal service for a nationwide affordable price!",
      icon: "🏠",
      highlight: false,
    },
    {
      title: "Financial law",
      description:
        "We’re proud that our law firm offers top-notch legal service for a nationwide affordable price!",
      icon: "💵",
      highlight: false,
    },
  ];

  return (
    <div className="bg-black text-white py-16 px-6 md:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-[#FEFCE1]">Our Legal Practice Areas</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {areas.map((area, idx) => (
          <div
            key={idx}
            className={`p-8 border rounded-lg flex flex-col justify-between transition duration-300 ${
              area.highlight ? "bg-yellow-50 text-black" : "bg-black text-white"
            }`}
          >
            <div className="flex items-center mb-4">
              <div
                className={`p-3 rounded-full text-xl ${
                  area.highlight ? "bg-black text-white" : "bg-gray-800 text-white"
                }`}
              >
                {area.icon}
              </div>
            </div>

            <h3 className="text-xl font-semibold mb-2">{area.title}</h3>
            <p className="text-sm text-gray-400 mb-6">
              {area.description}
            </p>

            <button
              className={`flex items-center space-x-2 font-medium ${
                area.highlight
                  ? "text-orange-500 hover:text-orange-600"
                  : "text-orange-400 hover:text-orange-500"
              }`}
            >
              <span>Learn More</span>
              <span>→</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
