import React, { useState } from "react";
import Image212 from '../assets/image212.png'

export default function Freq() {
  const faqs = [
    {
      question: "How to copy and paste components into Figma ?",
      answer:
        "Firstly choose which component you need to copy by using our super fast search page, then copy the respective screen size you need by clicking on the copy button. Now you have the Figma Component in your clipboard you can paste it ( cmd + v or ctrl + v ) it anywhere in your design files.",
    },
    {
      question: "How Frequently You will update the components ?",
      answer:
        "We update our components regularly to keep them modern and useful for designers.",
    },
    {
      question: "What makes Produce UI Unique ?",
      answer:
        "Produce UI is unique because it provides fast, customizable, and developer-friendly components for Figma.",
    },
    {
      question: "What is Produce UI ?",
      answer:
        "Produce UI is a UI component system designed to accelerate your design workflow with pre-built and customizable elements.",
    },
  ];

  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-black text-white py-16 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-start">
        {/* Left Side Image */}
        <div>
          <img
            src={Image212}
            alt="FAQ Illustration"
            className=" w-[350px]"
          />
        </div>

        {/* Right Side FAQ */}
        <div className="mt-">
          <h2 className="text-2xl font-bold mb-8">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-gray-700 rounded">
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className={`w-full flex justify-between items-center p-4 text-left ${
                    openIndex === index ? "bg-yellow-100 text-black" : ""
                  }`}
                >
                  <span className="font-medium">{faq.question}</span>
                  <span className="text-xl">
                    {openIndex === index ? "−" : "+"}
                  </span>
                </button>
                
                {openIndex === index && (
                  <div className="p-4 bg-yellow-50 text-black text-sm">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
