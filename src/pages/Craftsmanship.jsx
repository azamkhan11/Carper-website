import React from 'react'

const Craftsmanship = () => {
 
    const craftsmanshipPoints = [
    {
      title: "Handwoven Perfection",
      description:
        "Every rug is meticulously handwoven by skilled artisans, ensuring unmatched quality and character in every knot.",
      image: "/assets/hero3.jpg", 
    },
    {
      title: "Sustainable Materials",
      description:
        "We use only eco-friendly and ethically sourced materials, ensuring our rugs are as kind to the earth as they are to your home.",
      image: "/images/craft2.jpg",
    },
    {
      title: "Generations of Skill",
      description:
        "Our craftsmen inherit techniques passed down for centuries, blending tradition with contemporary designs.",
      image: "/images/craft3.jpg",
    },
  ];

  return (
    <div className="bg-white py-16 px-6 md:px-20">
      {/* Page Title */}
      <h1 className="text-4xl font-bold text-center mb-4">Our Craftsmanship</h1>
      <p className="text-gray-600 text-center max-w-3xl mx-auto mb-12">
        Each rug tells a story of dedication, heritage, and artistry. From the first strand of yarn to the final touch,
        our rugs embody the soul of true craftsmanship.
      </p>

      {/* Craftsmanship Sections */}
      <div className="space-y-16">
        {craftsmanshipPoints.map((point, index) => (
          <div
            key={index}
            className={`flex flex-col md:flex-row items-center gap-10 ${
              index % 2 === 1 ? "md:flex-row-reverse" : ""
            }`}
          >
            <img
              src={point.image}
              alt={point.title}
              className="w-full md:w-1/2 h-80 object-cover rounded-xl shadow-lg"
            />
            <div className="md:w-1/2">
              <h2 className="text-2xl font-semibold mb-4">{point.title}</h2>
              <p className="text-gray-600">{point.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Closing Statement */}
      <div className="mt-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Why Craftsmanship Matters</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          In a world of mass production, we stand by the artistry of handcrafting. Each rug we create is a testament to
          patience, skill, and passion — making it not just a piece of decor, but a piece of art.
        </p>
      </div>
    </div>
  );
};

export default Craftsmanship
