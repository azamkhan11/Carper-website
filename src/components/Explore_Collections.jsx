import React from "react";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";

const Collections = () => {
  return (
    <div className="w-screen min-h-screen bg-gray-200 flex flex-col">
      {/* Header */}
      <h2 className="text-2xl font-bold mt-4 mb-6 px-4 md:px-24">
        Explore Our Collections
      </h2>

      {/* Images Container */}
      <div className="flex md:flex-row flex-nowrap md:overflow-hidden overflow-x-auto gap-2 md:gap-0">
        
        {/* Modern Rugs */}
        <div className="relative w-full md:w-1/3 h-[300px] md:h-[calc(100vh-100px)] flex-shrink-0">
          <Link to="/modern_rugs" className="block w-full h-full relative">
            {/* Background Image */}
            <img
              src={assets.hero_1}
              alt="Modern Rugs"
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-50"></div>
            {/* Text with white background */}
            <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white text-black font-bold text-lg px-4 py-2 rounded">
              Modern Rugs
            </div>
          </Link>
        </div>

        {/* Traditional Rugs */}
        <div className="relative w-full md:w-1/3 h-[300px] md:h-[calc(100vh-100px)] flex-shrink-0">
          <Link to="/traditional_rugs" className="block w-full h-full relative">
            <img
              src={assets.hero2}
              alt="Traditional Rugs"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50"></div>
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white text-black font-bold text-lg px-4 py-2 rounded">
              Traditional Rugs
            </div>
          </Link>
        </div>

        {/* Dhurries */}
        <div className="relative w-full md:w-1/3 h-[300px] md:h-[calc(100vh-100px)] flex-shrink-0">
          <Link to="/dhurries" className="block w-full h-full relative">
            <img
              src={assets.hero3}
              alt="Dhurries"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50"></div>
            <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white text-black font-bold text-lg text-center px-4 py-2 rounded">
              Dhurries (Flatweave)
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Collections;
