import React, { useState } from "react";

const faqsData = [
  {
    question: "What types of carpets do you offer?",
    answer:
      "We offer a wide range of carpets including modern, traditional, Persian, Dhurries (flat weave), and custom handmade rugs.",
  },
   {
    question: "What types of carpets do you offer?",
    answer:
      "We offer a wide range of carpets including modern, traditional, Persian, Dhurries (flat weave), and custom handmade rugs.",
  },
  {
    question: "Do you provide international shipping?",
    answer:
      "Yes, we ship globally. Shipping charges and delivery times vary depending on your location.",
  },
  {
    question: "Can I return a carpet if I'm not satisfied?",
    answer:
      "Absolutely. We offer a 7-day return policy. Please ensure the carpet is in its original condition.",
  },
  {
    question: "How do I clean and maintain my carpet?",
    answer:
      "We recommend regular vacuuming and professional deep cleaning once a year. Avoid using harsh chemicals.",
  },
  {
    question: "Do you offer custom size or design options?",
    answer:
      "Yes! You can request a custom carpet based on your preferred size, color, and pattern. Contact us for more details.",
  },
];

const FAQs = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <div className="max-w-3xl mx-auto py-10 px-4 mt-16">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
        Frequently Asked Questions
      </h2>
      <div className="space-y-4">
        {faqsData.map((faq, index) => (
          <div key={index} className="border rounded-lg overflow-hidden">
            <button
              className="w-full text-left px-6 py-4 bg-gray-100 hover:bg-gray-200 transition flex justify-between items-center"
              onClick={() => toggleAccordion(index)}
            >
              <span className="font-medium text-gray-800">{faq.question}</span>
              <span className="text-xl">{activeIndex === index ? "−" : "+"}</span>
            </button>
            {activeIndex === index && (
              <div className="px-6 py-4 text-gray-700 bg-white">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQs;
