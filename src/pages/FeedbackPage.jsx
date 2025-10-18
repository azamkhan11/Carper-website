import React, { useState } from "react";
import { Link } from "react-router-dom";
// FeedbackPage.jsx
// React + Tailwind component matching the provided mockup.
// Props:
// - user: optional object { name, email, phone } - if absent user is treated as guest
// - onSubmit: optional handler (feedbackData) => Promise

export default function FeedbackPage({ user = null, onSubmit = null }) {
  const [found, setFound] = useState(null); // null | true | false
  const [primaryText, setPrimaryText] = useState("");

  // for custom page
  const issueOptions = [
    "Please select an issue",
    "Price is too high",
    "No idea about size",
    "Not enough color option",
    "Design felt outdated",
    "Quality doesn't feel premium",
    "I don't know what suits my space",
    "Just Browsing",
    "I was looking for something specific",
    "Other",
  ];

  const [selectedIssue, setSelectedIssue] = useState(issueOptions[0]);
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [guestContact, setGuestContact] = useState({ email: "", phone: "" });
  const [showGuestPrompt, setShowGuestPrompt] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // small helper to emulate submission
  const submitFeedback = async (payload) => {
    setSubmitting(true);
    try {
      if (onSubmit) await onSubmit(payload);
      // emulate network delay
      await new Promise((r) => setTimeout(r, 600));
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const handlePrimarySubmit = async (e) => {
    e?.preventDefault();
    if (found === true) {
      // simple positive feedback
      await submitFeedback({ type: "positive", text: primaryText, user });
    } else if (found === false) {
      // open custom flow
      setShowGuestPrompt(false);
      // reveal custom form (we keep it visible)
    }
  };

  const handleCustomSubmit = async (e) => {
    e?.preventDefault();
    // if guest and no contact, prompt
    if (!user && !guestContact.email && !guestContact.phone) {
      setShowGuestPrompt(true);
      return;
    }

    const payload = {
      type: "custom",
      found: false,
      issue: selectedIssue === issueOptions[0] ? null : selectedIssue,
      details,
      user: user || guestContact,
    };

    await submitFeedback(payload);
  };

  return (
    <div className=" min-h-screen bg-gray-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <header className="bg-white p-6 rounded-lg shadow-sm">
          <h1 className="text-2xl sm:text-3xl font-semibold text-center">Did you find what you were looking for?</h1>
          <p className="mt-3 text-center text-gray-600">Your feedback helps us improve — quick two-clicks!</p>
          <div className="mt-6 flex justify-center gap-4">
            <button
              onClick={() => setFound(true)}
              className={`px-5 py-2 rounded-md font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
                found === true ? "bg-blue-600 text-white" : "bg-white text-blue-600 border border-blue-200"
              }`}
            >
              Yes
            </button>

            <button
              onClick={() => setFound(false)}
              className={`px-5 py-2 rounded-md font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
                found === false ? "bg-blue-600 text-white" : "bg-white text-blue-600 border border-blue-200"
              }`}
            >
              No
            </button>
          </div>
        </header>

        {/* Positive feedback area */}
        {found === true && (
          <form onSubmit={handlePrimarySubmit} className="bg-white p-6 rounded-lg shadow-sm">
            <h2 className="text-lg font-semibold">We would love to hear what worked for you. Tell us about your story.</h2>
            <label htmlFor="helpful" className="sr-only">What did you find helpful?</label>
            <textarea
              id="helpful"
              value={primaryText}
              onChange={(e) => setPrimaryText(e.target.value)}
              rows={5}
              placeholder="What did you find helpful?"
              className="mt-4 block w-full p-3 border border-gray-200 rounded-md shadow-sm focus:ring-2 focus:ring-blue-300"
            />
            <div className="mt-4 flex items-center justify-between">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 disabled:opacity-60"
              >
                {submitting ? "Submitting..." : "Submit"}
              </button>
              {submitted && <span className="text-green-600 font-medium">Thanks for your valuable feedback.</span>}
            </div>
          </form>
        )}

        {/* Negative flow - custom page */}
        {found === false && (
          <div className="space-y-4">
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <h2 className="text-lg font-semibold">Thanks for your valuable feedback.</h2>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold">Let us help you find the right rug.</h3>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link to="/designwithus" className="px-4 py-2 bg-blue-600 text-white rounded-md">Design With Us</Link>
                <button className="px-4 py-2 bg-white border border-blue-600 text-blue-600 rounded-md">Tell Us More</button>
              </div>

              <form onSubmit={handleCustomSubmit} className="mt-6">
                <label htmlFor="issue" className="block text-sm font-medium text-gray-700">What stopped you from finding the right product?</label>
                <select
                  id="issue"
                  value={selectedIssue}
                  onChange={(e) => setSelectedIssue(e.target.value)}
                  className="mt-2 block w-full p-3 border border-gray-200 rounded-md shadow-sm focus:ring-2 focus:ring-blue-300"
                >
                  {issueOptions.map((opt) => (
                    <option key={opt} value={opt} disabled={opt === issueOptions[0]}>
                      {opt}
                    </option>
                  ))}
                </select>

                <label htmlFor="details" className="sr-only">Explain us your requirements</label>
                <textarea
                  id="details"
                  rows={5}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Explain us your requirements."
                  className="mt-4 block w-full p-3 border border-gray-200 rounded-md shadow-sm focus:ring-2 focus:ring-blue-300"
                />

                <div className="mt-4 flex items-center gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 disabled:opacity-60"
                  >
                    {submitting ? "Submitting..." : "Submit"}
                  </button>

                  {submitted && (
                    <div className="flex-1 text-center text-green-600 font-medium">Thanks for your valuable feedback. We will connect shortly.</div>
                  )}
                </div>
              </form>
            </div>

            {/* final bottom CTA */}
            {submitted || (
              <div className="bg-white p-6 rounded-lg shadow-sm text-center">
                <p className="text-sm">Thanks for your valuable feedback. We will connect shortly.</p>
                <div className="mt-3">
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-md">Book a consultation</button>
                </div>
              </div>
            )}

            {/* Guest prompt modal (simple inline card) */}
            {showGuestPrompt && (
              <div className="fixed inset-0 z-40 flex items-center justify-center p-4">
                <div className="absolute inset-0 bg-black opacity-30" onClick={() => setShowGuestPrompt(false)} />
                <div className="relative bg-white w-full max-w-md rounded-lg shadow-lg p-6 z-50">
                  <h4 className="text-lg font-semibold">We'd like to get back to you</h4>
                  <p className="text-sm text-gray-600 mt-1">Please provide your email or phone so we can contact you.</p>

                  <input
                    type="email"
                    placeholder="Email (optional)"
                    value={guestContact.email}
                    onChange={(e) => setGuestContact((s) => ({ ...s, email: e.target.value }))}
                    className="mt-4 block w-full p-3 border border-gray-200 rounded-md"
                  />
                  <input
                    type="tel"
                    placeholder="Phone (optional)"
                    value={guestContact.phone}
                    onChange={(e) => setGuestContact((s) => ({ ...s, phone: e.target.value }))}
                    className="mt-3 block w-full p-3 border border-gray-200 rounded-md"
                  />

                  <div className="mt-4 flex justify-end gap-3">
                    <button
                      onClick={() => setShowGuestPrompt(false)}
                      className="px-4 py-2 rounded-md bg-white border"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={async () => {
                        setShowGuestPrompt(false);
                        await handleCustomSubmit();
                      }}
                      className="px-4 py-2 rounded-md bg-blue-600 text-white"
                    >
                      Submit
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Mobile-friendly hint footer */}
        <footer className="text-center text-gray-500 text-sm">Responsive layout — works on mobile, tablet and desktop.</footer>
      </div>
    </div>
  );
}
