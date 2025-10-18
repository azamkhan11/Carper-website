import React from "react";

const associates = [
  {
    name: "The Rug Company",
    logo: "/assets/partners/rugcompany.png", 
    description:
      "A global leader in luxury handmade rugs, known for exquisite craftsmanship and iconic collaborations.",
  },
  {
    name: "Weave World",
    logo: "/assets/partners/weaveworld.png",
    description:
      "Specializes in sustainable handwoven carpets with a mission to empower local artisans.",
  },
  {
    name: "Artisan Threads",
    logo: "/assets/partners/artisanthreads.png",
    description:
      "Collaborative studio focusing on custom designs and premium textile innovations.",
  },
  {
    name: "DesignHaus India",
    logo: "/assets/partners/designhaus.png",
    description:
      "One of India’s most respected interior design firms, partnering with us for exclusive collections.",
  },
];

const Associates = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16 text-gray-800">
      <h1 className="text-4xl font-bold text-center mb-10">Our Associates</h1>
      <p className="text-center text-lg max-w-2xl mx-auto mb-12 text-gray-600">
        We’re proud to collaborate with some of the finest names in the carpet and interior design
        industry. These partnerships strengthen our mission of bringing quality, beauty, and ethical
        craftsmanship to your home.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {associates.map((partner, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow hover:shadow-md transition p-6 flex flex-col items-center text-center"
          >
            <img
              src={partner.logo}
              alt={partner.name}
              className="h-24 mb-4 object-contain"
            />
            <h3 className="text-xl font-semibold mb-2">{partner.name}</h3>
            <p className="text-gray-600 text-sm">{partner.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Associates;
