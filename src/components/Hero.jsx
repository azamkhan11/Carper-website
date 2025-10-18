import React, { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets"; 

const Hero = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [currentSlide, setCurrentSlide] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [openDropdownIndex, setOpenDropdownIndex] = useState(null);

  const heroImages = [
    assets.hero_1,
    assets.hero2,
    assets.hero3,
    assets.hero4,
    assets.hero5,
  ];

  useEffect(() => {
    if (!emblaApi) return;
    const interval = setInterval(() => emblaApi.scrollNext(), 4000);
    return () => clearInterval(interval);
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => {
      setCurrentSlide(emblaApi.selectedScrollSnap());
      setCanScrollPrev(emblaApi.canScrollPrev());
      setCanScrollNext(emblaApi.canScrollNext());
    };

    emblaApi.on("select", onSelect);
    onSelect();

    return () => emblaApi.off("select", onSelect);
  }, [emblaApi]);

  const scrollTo = (index) => emblaApi?.scrollTo(index);
  const scrollPrev = () => emblaApi?.scrollPrev();
  const scrollNext = () => emblaApi?.scrollNext();

  const toggleDropdown = (index) => {
    setOpenDropdownIndex(openDropdownIndex === index ? null : index);
  };

  return (
    <div className="relative w-full overflow-hidden">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className="min-w-full relative h-[100vh] sm:h-screen min-h-[500px] shrink-0 grow-0"
              role="group"
              aria-roledescription="slide"
            >
              <img
                src={image}
                alt={`Slide ${index + 1}`}
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Overlay with Button (CENTERED now) */}
              <div className="absolute inset-0 z-50 pointer-events-none">
                {/* Using a centered container with pointer-events-auto so only the button area is interactive */}
                <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-auto flex items-center justify-center">
                  <div className="relative text-center">
                    <button
                      onClick={() => toggleDropdown(index)}
                      className="bg-blue-500 text-white py-2 px-6 rounded-lg shadow-lg text-lg font-semibold hover:bg-blue-600 transition w-56 sm:w-auto max-w-xs sm:max-w-none"
                      aria-expanded={openDropdownIndex === index}
                    >
                      Shop Now
                    </button>

                    {openDropdownIndex === index && (
                      <div className="absolute left-1/2 transform -translate-x-1/2 mt-3 bg-white text-gray-800 rounded-md shadow-lg z-[60] w-48 text-sm">
                        <Link
                          to="/collections/all"
                          className="block px-4 py-2 hover:bg-gray-100"
                          onClick={() => setOpenDropdownIndex(null)}
                        >
                          Trade Shop
                        </Link>
                        <Link
                          to="/retail_shop"
                          className="block px-4 py-2 hover:bg-gray-100"
                          onClick={() => setOpenDropdownIndex(null)}
                        >
                          Retail Shop
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex items-center gap-3 z-10">
        <button
          onClick={scrollPrev}
          disabled={!canScrollPrev}
          className="bg-white/20 hover:bg-white/40 border border-white/30 h-8 w-8 md:h-10 md:w-10 flex items-center justify-center rounded-full"
        >
          <ArrowLeft className="h-4 w-4 text-white" />
        </button>

        <div className="flex gap-2">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollTo(index)}
              className={`w-2.5 h-2.5 md:w-3 md:h-3 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "bg-white scale-110"
                  : "bg-white/50 hover:bg-white/75"
              }`}
            />
          ))}
        </div>

        <button
          onClick={scrollNext}
          disabled={!canScrollNext}
          className="bg-white/20 hover:bg-white/40 border border-white/30 h-8 w-8 md:h-10 md:w-10 flex items-center justify-center rounded-full"
        >
          <ArrowRight className="h-4 w-4 text-white" />
        </button>
      </div>
    </div>
  );
};

export default Hero;
