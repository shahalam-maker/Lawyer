import React from "react";

export default function PricingTable() {
  const rows = [
    {
      category: "Legal documents",
      details: "That they cannot foresee the pain and trouble that are bound to ensue, download and print anytime.",
      premium: "Free",
      nonMember: "$36.00",
      note: "Per Documents",
    },
    {
      category: "Attorney services",
      details: "That they cannot foresee the pain and trouble that are bound to ensue, download and print anytime.",
      premium: "Free",
      nonMember: "$5.00",
      note: "Per Documents",
    },
    {
      category: "Ask a lawyer your legal questions",
      premium: "Free",
      nonMember: "$56.00",
      note: "Per Documents",
    },
    {
      category: "30-minute consultation on every new legal matter",
      premium: "Free",
      nonMember: "$62.00",
      note: "Per Documents",
    },
    {
      category: "Discounts when you hire a license attorney",
      premium: "Up to 40% off",
      nonMember: "Unavailable",
    },
    {
      category: "For business",
      details: "Affordable incorporation filing",
      premium: "Free",
      nonMember: "$102.00",
      note: "Per Documents",
    },
    {
      category: "Affordable registered agent service",
      premium: "20% off",
      nonMember: "$152.00",
      note: "Per Documents",
    },
  ];

  return (
    <div className="bg-black text-white py-16 px-6 md:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto mb-12 flex justify-end flex-col text-end">
        <h2 className="text-[5px] md:text-4xl font-bold mb-4 text-center">Get the Right Price With Us</h2>
        <div className="flex space-x-4 justify-end">
          <button className="bg-orange-500 text-black px-6 py-2 rounded-full font-semibold hover:bg-orange-600 transition ">
            Premium member
          </button>
          <button className="border border-orange-500 text-orange-500 px-6 py-2 rounded-full font-semibold hover:bg-orange-600 hover:text-black transition">
            Non-member
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto divide-y divide-gray-700">
        {rows.map((row, idx) => (
          <div key={idx} className="grid grid-cols-1 md:grid-cols-3 gap-6 py-6">
            <div>
              <h3 className="text-lg font-medium mb-1">{row.category}</h3>
              {row.details && <p className="text-sm text-gray-400">{row.details}</p>}
            </div>

            <div className="text-lg font-semibold">{row.premium}</div>

            <div>
              <div className="text-lg font-semibold">{row.nonMember}</div>
              {row.note && <p className="text-xs text-gray-400">{row.note}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
