import React from "react";
import { assets } from "../assets/assets";

const OurStory = () => {
  return (
    <div className="bg-white text-gray-800 py-12 px-4 sm:px-6 lg:px-20">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* Image Section */}
        <div>
          <img
            src={assets.about_img}
            alt="Our team"
            className="rounded-2xl shadow-lg w-full"
          />
        </div>
        {/* Text Section */}
        <div>
          <h2 className="text-4xl font-bold mb-4">Our Story</h2>
          <p className="text-lg leading-relaxed mb-4">
            Founded in 2020, our journey began with a simple idea — to create
            meaningful solutions that make a difference. Over the years, our
            team has grown from a small group of passionate individuals to a
            thriving organization driven by innovation and purpose.
          </p>
          <p className="text-lg leading-relaxed mb-4">
            From our humble beginnings in a co-working space, we’ve faced
            challenges, celebrated milestones, and built lasting relationships
            with clients and communities. Every project, every partnership, and
            every team member has shaped the story we’re proud to share today.
          </p>
          <p className="text-lg leading-relaxed">
            Our story is far from over — it's just beginning. We’re excited for
            what’s ahead and grateful for everyone who’s been part of our
            journey.
          </p>
        </div>
      </div>
    </div>
  );
};

export default OurStory;
