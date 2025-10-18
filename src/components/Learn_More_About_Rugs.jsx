// File: src/components/LearnMoreRugs.jsx
import React from "react";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";

const articles = [
   {
    title: "The rug story from design to your doorstep",
    desc:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut nec dignissim augue. Aenean in odio dignissim, mattis turpis aliquam, eleifend elit. Etiam fermentum sagittis neque, eu gravida magna. Pellentesque semper ac .....",
    img: "rug1",
    link: "/article3", 
  },
  {
    title: "The rug story from design to your doorstep",
    desc:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut nec dignissim augue. Aenean in odio dignissim, mattis turpis aliquam, eleifend elit. Etiam fermentum sagittis neque, eu gravida magna. Pellentesque semper ac .....",
    img: "rug1",
    link: "/article1", 
  },
  {
    title: "Choose the right size for your sweet home",
    desc:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut nec dignissim augue. Aenean in odio dignissim, mattis turpis aliquam, eleifend elit. Etiam fermentum sagittis neque, eu gravida magna. Pellentesque semper ac .....",
    img: "rug2",
    link: "/article2",
  },

];

const LearnMoreRugs = () => {
  return (
    <div className="bg-pink-100 py-16 px-4">
      <h2 className="text-3xl font-bold mb-10 text-black">
        Learn More About Rugs
      </h2>

      {/* Mobile horizontal scroll, desktop grid */}
      <div className="flex gap-3 overflow-x-auto md:grid md:grid-cols-3 md:overflow-visible scrollbar-hide">
        {articles.map((item, index) => (
          <Link
            to={item.link}
            key={index}
            className="bg-pink-100 flex-shrink-0 w-72 md:w-auto block hover:scale-105 transition-transform"
          >
            <img
              src={assets[item.img]}
              alt={item.title}
              className="w-full h-64 object-cover mb-4 rounded-lg"
            />
            <h3 className="font-bold text-xl mb-2 text-black">{item.title}</h3>
            <p className="text-black text-sm leading-relaxed">{item.desc}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 text-right">
        <Link
          to="/learnmore"
          className="text-black font-bold text-lg inline-flex items-center hover:underline"
        >
          View All <span className="ml-2">→</span>
        </Link>
      </div>
    </div>
  );
};

export default LearnMoreRugs;
