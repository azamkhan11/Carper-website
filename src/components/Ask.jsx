import React from "react";
import { MessageCircle, Mail } from "lucide-react"; 
import { Tooltip } from "react-tooltip"; 
import { Link } from "react-router-dom";


export default function SupportSection() {
  return (
    <section className="bg-gray-300 py-10 px-6 text-center">
      <h2 className="text-xl md:text-2xl font-bold">
        Got a question about sizes, design or something custom?
      </h2>
      <p className="mt-2 text-md font-semibold">
        We’re happy to help — real advice from real people.
      </p>

      <div className="mt-6 flex flex-col md:flex-row justify-center gap-4">
        <button
          className="bg-black text-white font-semibold px-6 py-3 rounded flex items-center justify-center gap-2 transition-transform transform hover:scale-105 hover:bg-gray-800"
          data-tooltip="Ask us anything!"
        >
          <MessageCircle size={20} />
          <Link to="/askquetion">
           Ask a Question
          </Link>
         
        </button>
        <button
          className="bg-black text-white font-semibold px-6 py-3 rounded flex items-center justify-center gap-2 transition-transform transform hover:scale-105 hover:bg-gray-800"
          data-tooltip="Get in touch with us!"
        >
          <Mail size={20} />
          <Link to="contact">
          Contact Us
          </Link>
        </button>
      </div>

      {/* Tooltip for buttons */}
      <Tooltip anchorSelect="[data-tooltip]" />
    </section>
  );
}
