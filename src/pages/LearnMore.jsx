// File: src/components/Craftsmanship.jsx
import React from "react";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";

const Craftsmanship = () => {
  const processSteps = [
    {
      title: "Design",
      desc: "Every masterpiece starts with a vision, sketched and refined by our talented designers.",
      img: assets.design,
      link: "/article4",
    },
    {
      title: "Weaving",
      desc: "Skilled artisans hand-weave each rug using time-honored techniques for lasting quality.",
      img: assets.weaing,
      link: "/article5",
    },
    {
      title: "Finishing",
      desc: "Every rug is washed, trimmed, and inspected to perfection before reaching your home.",
      img: assets.Finishing,
      link: "/article6",
    },
    {
      title: "Dyeing",
      desc: "Natural, eco-friendly dyes are carefully chosen to ensure vibrant and lasting colors.",
      img: assets.Dyeing,
      link: "/article7",
    },
    {
      title: "Spinning",
      desc: "Yarns are hand-spun to maintain authenticity and preserve traditional craftsmanship.",
      img: assets.Spinning,
      link: "/article8",
    },
    {
      title: "Washing",
      desc: "Each rug is washed multiple times to ensure softness, shine, and durability.",
      img: assets.Washing,
      link: "/article9",
    },
    {
      title: "Drying",
      desc: "Natural sun-drying methods are used to preserve texture and color.",
      img: assets.Drying,
      link: "/article10",
    },
    {
      title: "Trimming",
      desc: "Fine details are hand-trimmed to give the rug its perfect finish.",
      img: assets.Trimming,
      link: "/article11",
    },
    {
      title: "Inspection",
      desc: "A thorough quality check ensures every rug meets our high standards.",
      img: assets.Inspection,
      link: "/article12",
    },
    {
      title: "Packaging",
      desc: "Rugs are carefully packed to preserve their shape and quality during delivery.",
      img: assets.Packaging,
      link: "/article13",
    },
    {
      title: "Delivery",
      desc: "From our workshop to your doorstep, ensuring safe and timely delivery.",
      img: assets.Delivery,
      link: "/article14",
    },
    {
      title: "Sustainability",
      desc: "Every step is designed with sustainability and ethical sourcing in mind.",
      img: assets.Sustainability,
      link: "/article15",
    },
  ];

  return (
    <div className="bg-white text-gray-800 mt-16">
      {/* Hero Section */}
      <div className="relative w-full h-[60vh]">
        <img
          src={assets.craftmanship}
          alt="Craftsmanship Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Our Craftsmanship
          </h1>
          <p className="max-w-2xl">
            Every rug is a story — woven with tradition, perfected with skill,
            and finished with passion.
          </p>
        </div>
      </div>

      {/* About Craftsmanship */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        <img
          src={assets.the_art_behind_every_rugs}
          alt="Rug making process"
          className="rounded-lg shadow-lg object-cover w-full h-[400px]"
        />
        <div>
          <h2 className="text-3xl font-bold mb-6">The Art Behind Every Rug</h2>
          <p className="mb-4">
            Our artisans blend age-old weaving traditions with modern precision
            to create timeless rugs. Each knot is tied with care, ensuring
            durability and unmatched beauty.
          </p>
          <p>
            From selecting the finest yarns to hand-finishing every detail, our
            craftsmanship is a testament to quality and dedication.
          </p>
        </div>
      </div>

      {/* Process Steps - 3x4 Grid */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">Our Process</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {processSteps.map((step, index) => (
              <Link
                key={index}
                to={step.link}
                className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition block"
              >
                <img
                  src={step.img}
                  alt={step.title}
                  className="w-full h-48 object-cover rounded-md mb-4"
                />
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600">{step.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Craftsmanship;
