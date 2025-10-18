import React from "react";

const Contact = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-gray-50 to-gray-200 px-6 py-12">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg p-8">
        {/* Page Title */}
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Contact Us
        </h1>

        {/* Contact Info */}
        <div className="text-center mb-8">
          <p className="text-lg text-gray-700 mb-2">
            📞 Mobile:{" "}
            <span className="font-semibold">+91 98765 43210</span>
          </p>
          <p className="text-lg text-gray-700">
            📧 Email:{" "}
            <span className="font-semibold">rugsera@gmail.com</span>
          </p>
        </div>

      </div>
    </div>
  );
};

export default Contact;
