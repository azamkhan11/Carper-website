import React from "react";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";

const SplitScreen = () => {
  return (
    <div className="w-full h-screen overflow-x-auto flex md:flex-row flex-nowrap snap-x snap-mandatory">
      {/* Left Section: Shop */}
      <div
        className=" to-gray-700 flex-shrink-0 min-w-full md:min-w-0 md:flex-1 flex justify-center  items-center bg-cover 
        bg-center p-6 border-b md:border-b-0 md:border-r border-white/20 snap-start"
        style={{ backgroundImage: `url(${assets.hero4})` }}
      >
        <div className="w-full max-w-2xl flex flex-col md:flex-row items-center justify-between text-white px-4 md:px-0">
          {/* Paragraph */}
          <p className="px-20 font-semibold leading-relaxed mb-3 md:mb-0 drop-shadow-md text-sm md:text-base md:mr-4">
            lsfjeoia loorem w <br />
            pwepfo lfeooj <br />
            fjwefj wefjew <br />
            fpowejf wpoewf w <br />
            pwefoj wepeowfj <br />
            wafpoewsfeweef
          </p>

          {/* Button */}
          <div className="flex flex-col items-center md:items-start">
            <span className="italic text-lg mb-1 drop-shadow-md">Just</span>
            <Link
              to="/productdetail"
              className="bg-gray-900 text-white font-bold px-6 py-2 rounded-md hover:bg-gray-800 
              transition duration-300 ease-in-out"
            >
              Shop
            </Link>
          </div>
        </div>
      </div>

      {/* Right Section: Trade */}
      <div
        className="flex-shrink-0 min-w-full md:min-w-0 md:flex-1 flex justify-center items-center bg-cover 
        bg-center p-6 snap-start"
        style={{ backgroundImage: `url(${assets.hero6})` }} >
          {/* Paragraph */}
          <p className="px-20 text-white font-semibold leading-relaxed mt-3 md:mt-0 drop-shadow-md text-sm md:text-base md:order-1 text-right">
            lsfjeoia loorem w <br />
            pwepfo lfeooj <br />
            fjwefj wefjew <br />
            fpowejf wpoewfw <br />
            pwefoj wepeowfj <br />
            wafpoewsfeweef
          </p>
            <div className="w-full max-w-2xl flex flex-col md:flex-row items-center justify-between text-white px-4 md:px-0">
          {/* Button */}
          <div className="flex flex-col items-center md:items-end md:order-2 md:ml-4">
            <Link
              to="/productdetais"
              className="bg-gray-900 text-white font-bold px-6 py-2 rounded-md mb-1 hover:bg-gray-800 
              transition duration-300 ease-in-out"
            >
              Trade
            </Link>
            <span className="italic text-lg drop-shadow-md">With Us</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SplitScreen;
