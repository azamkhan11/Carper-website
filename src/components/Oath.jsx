import React, { useEffect, useState } from "react";
import { assets } from "../assets/assets";

const OathWeWeave = () => {
  const items = [
    { title: "Handwoven Heritage", img: assets.hero_1 },
    { title: "Natural & Ethical", img: assets.hero2 },
    { title: "Transparency", img: assets.hero3 },
    { title: "Tailored to You", img: assets.hero4 },
  ];

  // which card is active (hover or tapped) and which side to show preview
  const [active, setActive] = useState({ index: null, side: "right" });
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(1024);

  // detect touch device & viewport
  useEffect(() => {
    const touch =
      typeof window !== "undefined" &&
      ("ontouchstart" in window || navigator.maxTouchPoints > 0);
    setIsTouchDevice(Boolean(touch));

    const update = () => setViewportWidth(window.innerWidth || 1024);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // preview sizes (bigger than before)
  const previewSizes = {
    desktop: { w: 240, h: 200 },
    tablet: { w: 220, h: 160 },
    mobile: { w: 160, h: 120 },
  };

  const getPreviewStyle = () => {
    if (viewportWidth >= 1024) return previewSizes.desktop;
    if (viewportWidth >= 640) return previewSizes.tablet;
    return previewSizes.mobile;
  };

  const previewStyle = getPreviewStyle();

  return (
    <div className="bg-gray-300 flex flex-col items-center justify-center py-16 relative">
      <h1 className="text-3xl font-bold mb-8 text-center">The Oath We Weave</h1>

      <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-4 w-full md:grid md:grid-cols-4 md:gap-6 md:overflow-visible max-w-6xl">
        {items.map((item, index) => {
          const isActive = active.index === index;
          const side = active.side || "right";

          return (
            <div
              key={index}
              className="min-w-[260px] md:min-w-0 snap-start bg-gray-100 rounded-lg p-6 flex flex-col items-center shadow-md transition-transform transform hover:scale-105 hover:shadow-lg relative"
              // mouse move used to detect left/right on non-touch
              onMouseMove={(e) => {
                if (isTouchDevice) return;
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const newSide = x < rect.width / 2 ? "left" : "right";
                setActive({ index, side: newSide });
              }}
              onMouseLeave={() => {
                if (isTouchDevice) return;
                setActive({ index: null, side: "right" });
              }}
              // touch: tap toggles preview
              onClick={(e) => {
                if (!isTouchDevice) return;
                setActive((prev) => {
                  if (prev.index === index) return { index: null, side: "right" };
                  // decide side by tap x position
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = e.touches?.[0]?.clientX ?? e.clientX;
                  const localX = x - rect.left;
                  const newSide = localX < rect.width / 2 ? "left" : "right";
                  return { index, side: newSide };
                });
              }}
              tabIndex={0}
              onFocus={() => !isTouchDevice && setActive({ index, side: "right" })}
              onBlur={() => !isTouchDevice && setActive({ index: null, side: "right" })}
              role="button"
              aria-pressed={isActive}
            >
              <div className="w-32 h-32 bg-gray-200 rounded-full mb-4 overflow-hidden relative">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-in-out hover:scale-125"
                />
              </div>

              <h2 className="text-xl font-semibold font-[cursive] text-center">
                {item.title}
              </h2>

              {/* preview inside the card */}
              {isActive && (
                <div
                  className={`absolute top-1/2 transform -translate-y-1/2 z-50 pointer-events-none ${
                    side === "left" ? "left-4" : "right-4"
                  }`}
                  style={{
                    width: previewStyle.w,
                    height: previewStyle.h,
                  }}
                >
                  <div className="w-full h-full rounded-lg overflow-hidden shadow-xl ring-1 ring-black/10 bg-white">
                    <img
                      src={item.img}
                      alt={`${item.title} preview`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <p className="mt-10 text-lg md:text-xl font-bold font-[cursive] text-center px-4 max-w-4xl">
        “We don't just sell rugs—we carry forward centuries of weaving tradition.”
      </p>
    </div>
  );
};

export default OathWeWeave;
