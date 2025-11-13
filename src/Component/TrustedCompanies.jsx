import React from "react";

export default function TrustedCompanies() {
  const companies = [
    "CLAYTON UTZ",
    "CADWALADER",
    "SLAUGHTER AND MAY",
    "ALLEN & OVERY",
    "CLAYTON UTZ",
    "SLAUGHTER AND MAY",
    "ALLEN & OVERY",
    "CADWALADER",
  ];

  return (
    <section className="bg-black text-white py-16 px-6">
      {/* Heading */}
      <div className="text-center mb-10">
        <h2 className="text-2xl font-bold">Trusted Companies</h2>
        <p className="text-gray-400 text-sm mt-2">
          We’re proud that our law firm offers top-notch legal service for a
          nationwide affordable price.
        </p>
      </div>

      {/* Company Logos */}
      <div className="flex flex-wrap justify-center gap-4 max-w-5xl mx-auto">
        {companies.map((company, index) => (
          <div
            key={index}
            className="bg-gray-800 text-gray-200 px-6 py-2 rounded-full text-sm font-semibold tracking-wide"
          >
            {company}
          </div>
        ))}
      </div>
    </section>
  );
}
