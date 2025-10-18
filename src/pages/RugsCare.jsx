import React from "react";

const RugsCare = () => {
  return (
    <div className="mt-16 max-w-4xl mx-auto px-4 py-12 text-gray-800">
      <h1 className="text-4xl font-bold mb-8 text-center">Rug Care Guide</h1>

      {/* Regular Maintenance */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">1. Regular Maintenance</h2>
        <ul className="list-disc ml-6 space-y-2">
          <li>Vacuum your rug weekly to remove surface dirt and prevent build-up.</li>
          <li>
            Use a vacuum without a beater bar or with the beater bar turned off to avoid damage to
            the fibers.
          </li>
          <li>Rotate your rug every 3–6 months to ensure even wear and fading.</li>
        </ul>
      </section>

      {/* Spills & Spot Cleaning */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">2. Spills & Spot Cleaning</h2>
        <ul className="list-disc ml-6 space-y-2">
          <li>Blot spills immediately using a clean, dry cloth—do not rub.</li>
          <li>
            Use a mild detergent mixed with water for gentle cleaning. Test on a small area first.
          </li>
          <li>Avoid using bleach or harsh chemicals.</li>
        </ul>
      </section>

      {/* Deep Cleaning */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">3. Professional Cleaning</h2>
        <p className="mb-4">
          We recommend professional rug cleaning every 12–18 months, especially for handmade or
          wool rugs. Always choose a cleaner who specializes in rug care.
        </p>
      </section>

      {/* Rug Storage */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">4. Storing Your Rug</h2>
        <ul className="list-disc ml-6 space-y-2">
          <li>Clean and dry the rug completely before storing.</li>
          <li>Roll (never fold) your rug and wrap it in a breathable cloth or sheet.</li>
          <li>
            Store in a cool, dry place, away from sunlight and moisture. Avoid plastic wrapping for
            long periods.
          </li>
        </ul>
      </section>

      {/* Protection Tips */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">5. Additional Tips</h2>
        <ul className="list-disc ml-6 space-y-2">
          <li>Use a rug pad underneath to reduce wear and prevent slipping.</li>
          <li>Keep rugs out of direct sunlight to prevent color fading.</li>
          <li>Trim snags with scissors—never pull them out.</li>
        </ul>
      </section>
    </div>
  );
};

export default RugsCare;
