import React from "react";
import { assets } from "../assets/assets";

const testimonials = [
  {
    text: "Sample text. Click to select the text box. Click again or double click to start editing the text.",
    name: "Nat Reynolds",
    role: "Chief Accountant",
    image: assets.user1,
  },
  {
    text: "Sample text. Click to select the text box. Click again or double click to start editing the text.",
    name: "Celia Almeda",
    role: "Secretary",
    image: assets.user2,
  },
  {
    text: "Sample text. Click to select the text box. Click again or double click to start editing the text.",
    name: "Bob Roberts",
    role: "Sales Manager",
    image: assets.user3,
  },
  {
    text: "Sample text. Click to select the text box. Click again or double click to start editing the text.",
    name: "Nat Reynolds",
    role: "Chief Accountant",
    image: assets.user6,
  },
  {
    text: "Sample text. Click to select the text box. Click again or double click to start editing the text.",
    name: "Celia Almeda",
    role: "Secretary",
    image: assets.user5,
  },
  {
    text: "Sample text. Click to select the text box. Click again or double click to start editing the text.",
    name: "Bob Roberts",
    role: "Sales Manager",
    image: assets.user6,
  },
  {
    text: "Sample text. Click to select the text box. Click again or double click to start editing the text.",
    name: "Nat Reynolds",
    role: "Chief Accountant",
    image: assets.user3,
  },
  {
    text: "Sample text. Click to select the text box. Click again or double click to start editing the text.",
    name: "Celia Almeda",
    role: "Secretary",
    image: assets.user2,
  },
  {
    text: "Sample text. Click to select the text box. Click again or double click to start editing the text.",
    name: "Bob Roberts",
    role: "Sales Manager",
    image: assets.user3,
  },
];

const Testimonials = () => {
  // gap-6 in Tailwind = 1.5rem = 24px
  // there are 2 gaps between 3 cards => 2 * 24px = 48px
  const gapPx = 48;

  return (
    <div className="py-16 bg-gradient-to-b from-white to-purple-100">
      <h2 className="text-center text-3xl font-bold text-pink-600 mb-8">
        What do our users say?
      </h2>

      {/* Horizontal scroll area — shows exactly 3 cards per viewport */}
      <div
        className="overflow-x-auto px-0"
        role="region"
        aria-label="User testimonials"
      >
        <div
          className="flex gap-6 px-4"
          style={{
            scrollSnapType: "x mandatory",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg flex-shrink-0 p-8 text-center"
              style={{
                // IMPORTANT: calculate width so 3 cards + 2 gaps (48px) = 100%
                minWidth: `calc((100% - ${gapPx}px) / 3)`,
                maxWidth: `calc((100% - ${gapPx}px) / 3)`,
                scrollSnapAlign: "start",
                boxSizing: "border-box",
                minHeight: "360px", // increased height for a more substantial look
              }}
              role="article"
              aria-label={`Testimonial from ${t.name}`}
            >
              <p className="text-gray-600 mb-6 text-sm">{t.text}</p>

              <img
                src={t.image}
                alt={t.name}
                className="w-28 h-28 rounded-full border-4 border-pink-300 mx-auto mb-4 object-cover"
              />

              <h3 className="font-bold">{t.name}</h3>
              <p className="text-gray-500 text-sm">{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
