import React from "react";
import { assets } from "../assets/assets"; // adjust if you store images in assets

const ArticlePage = () => {
  return (
    <div className="bg-gray-50 text-gray-800 mt-16">
      {/* Hero Section */}
      <div className="relative w-full h-[50vh]">
        <img
          src={assets.rug1} // add your article banner image in assets
          alt="Article Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            The Timeless Art of Handwoven Rugs
            
          </h1>
          <p className="max-w-2xl">
            Discover the beauty, tradition, and craftsmanship behind every weave.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-12">
        {/* Article Body */}
        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold mb-4">Introduction</h2>
          <p className="mb-6 leading-relaxed">
            Handwoven rugs are more than floor coverings — they are cultural
            artifacts that embody centuries of tradition and artistry. From
            Persia to India, every knot tells a story.
          </p>

          <img
            src={assets.rug2}
            alt="Rug weaving process"
            className="rounded-lg shadow-md mb-8 w-full h-[400px] object-cover"
          />

          <h2 className="text-2xl font-bold mb-4">History of Weaving</h2>
          <p className="mb-6 leading-relaxed">
            The origins of rug weaving can be traced back thousands of years.
            Techniques have been passed down through generations, blending
            cultural symbolism with artistic expression.
          </p>

          <blockquote className="border-l-4 border-indigo-500 pl-4 italic text-gray-700 mb-8">
            “Each rug is not just woven with threads, but with the spirit and
            passion of the artisan.”
          </blockquote>

          <h2 className="text-2xl font-bold mb-4">Modern Adaptations</h2>
          <p className="mb-6 leading-relaxed">
            Today, rug makers combine traditional skills with modern design
            trends. Sustainable materials and eco-friendly dyes are increasingly
            used to cater to global demand without losing authenticity.
          </p>

          <img
            src={assets.rug3}
            alt="Modern Rugs"
            className="rounded-lg shadow-md mb-8 w-full h-[400px] object-cover"
          />

          <h2 className="text-2xl font-bold mb-4">Conclusion</h2>
          <p className="mb-6 leading-relaxed">
            Whether adorning royal palaces or modern homes, handwoven rugs
            remain timeless pieces of art. They reflect a perfect balance of
            heritage and innovation.
          </p>
        </div>

        {/* Sidebar */}
        <aside className="space-y-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold mb-4">Categories</h3>
            <ul className="space-y-2 text-gray-600">
              <li className="hover:text-indigo-600 cursor-pointer">Craftsmanship</li>
              <li className="hover:text-indigo-600 cursor-pointer">History</li>
              <li className="hover:text-indigo-600 cursor-pointer">Design Trends</li>
              <li className="hover:text-indigo-600 cursor-pointer">Sustainability</li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold mb-4">Related Articles</h3>
            <ul className="space-y-4 text-gray-600">
              <li className="hover:text-indigo-600 cursor-pointer">
                The Journey of Persian Rugs
              </li>
              <li className="hover:text-indigo-600 cursor-pointer">
                Why Handmade Rugs Are Worth It
              </li>
              <li className="hover:text-indigo-600 cursor-pointer">
                Sustainable Rug Making
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default ArticlePage;
