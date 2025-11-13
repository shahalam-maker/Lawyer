import React from "react";
export default function ContactSection() {
  return (
    <div className="bg-black text-white py-16 px-6 md:px-20">
      {/* Contact Form */}
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-yellow-100 mb-10">
          Request a Free <br /> Legal Consultation
        </h2>

        {/* Input fields */}
        <form className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <input
            type="text"
            placeholder="Your Name*"
            className="bg-black border-b border-gray-500 focus:outline-none focus:border-yellow-400 p-2"
          />
          <input
            type="email"
            placeholder="Your Email*"
            className="bg-black border-b border-gray-500 focus:outline-none focus:border-yellow-400 p-2"
          />
          <input
            type="text"
            placeholder="Your Phone"
            className="bg-black border-b border-gray-500 focus:outline-none focus:border-yellow-400 p-2"
          />
        </form>

        <textarea
          placeholder="Your Message"
          className="w-full bg-black border-b border-gray-500 focus:outline-none focus:border-yellow-400 p-2 mb-6"
        ></textarea>

        <button className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-full text-black font-semibold flex items-center gap-2 mx-auto">
          Send Message →
        </button>
      </div>
    </div>
  );
}
