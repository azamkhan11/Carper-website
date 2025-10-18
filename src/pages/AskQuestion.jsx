import React, { useState } from "react";

const COUNTRY_CODES = [
  { code: "+91", label: "India (+91)" },
  { code: "+1", label: "USA (+1)" },
  { code: "+44", label: "UK (+44)" },
  { code: "+61", label: "Australia (+61)" },
  { code: "+971", label: "UAE (+971)" },
  { code: "+86", label: "China (+86)" },
  // add more as needed
];

const AskAQuestion = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    countryCode: "+91",
    phone: "",
    question: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validatePhone = (phone) => {
    // basic digits-only validation (7-15 digits). You can adjust the range.
    const digitsOnly = phone.replace(/\D/g, "");
    return /^[0-9]{7,15}$/.test(digitsOnly);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // validate phone before submit
    if (!validatePhone(formData.phone)) {
      alert("Please enter a valid phone number (7–15 digits).");
      return;
    }

    const fullPhone = `${formData.countryCode} ${formData.phone.replace(/\s+/g, "")}`;

    const submitted = {
      name: formData.name,
      email: formData.email,
      phone: fullPhone,
      question: formData.question,
    };

    console.log("Submitted Data:", submitted);
    alert("Thank you! Your question has been submitted.");
    setFormData({ name: "", email: "", countryCode: "+91", phone: "", question: "" });
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white p-8 rounded-2xl shadow-lg max-w-lg w-full">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Ask a Question
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-400 focus:outline-none"
              placeholder="Enter your name"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-400 focus:outline-none"
              placeholder="Enter your email"
            />
          </div>

          {/* Phone with Country Code */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone
            </label>
            <div className="flex gap-2">
              <select
                name="countryCode"
                value={formData.countryCode}
                onChange={handleChange}
                className="px-3 py-2 border rounded-lg bg-white"
                aria-label="Country code"
              >
                {COUNTRY_CODES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </select>

              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                inputMode="tel"
                pattern="[0-9\s()+-]*"
                placeholder="Phone number"
                className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-400 focus:outline-none"
                aria-label="Phone number"
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Enter numbers only (7–15 digits). Country code will be included when submitted.
            </p>
          </div>

          {/* Question */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Your Question
            </label>
            <textarea
              name="question"
              value={formData.question}
              onChange={handleChange}
              required
              rows="5"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-400 focus:outline-none"
              placeholder="Type your question here..."
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition"
          >
            Submit Question
          </button>
        </form>
      </div>
    </div>
  );
};

export default AskAQuestion;
