import React, { useState, useMemo } from "react";
import { assets } from "../assets/assets"; 
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

const CATEGORIES = [
  { key: "best", label: "Best Seller" },
  { key: "trending", label: "Trending" },
  { key: "under3000", label: "Under ₹3000" },
  { key: "bstock", label: "B-Stock" },
  { key: "all", label: "View All" },
];

const SAMPLE_PRODUCTS = [
  {
    id: 1,
    title: "Persian Rug A",
    price: 9999,
    img: assets.hero_1,
    tags: ["4ft x 6ft", "Wool", "Persian"],
    categories: ["best", "trending"],
  },
  {
    id: 2,
    title: "Modern Dhurrie B",
    price: 2500,
    img: assets.hero2,
    tags: ["5ft x 8ft", "Flatweave"],
    categories: ["under3000", "trending"],
  },
  {
    id: 3,
    title: "Factory Outlet C",
    price: 1799,
    img: assets.hero3,
    tags: ["6ft x 9ft", "Wool"],
    categories: ["bstock", "under3000"],
  },
  {
    id: 4,
    title: "Traditional D",
    price: 8999,
    img: assets.hero4,
    tags: ["4ft x 6ft", "Persian"],
    categories: ["best"],
  },
  {
    id: 5,
    title: "Persian Rug A",
    price: 9999,
    img: assets.hero5,
    tags: ["4ft x 6ft", "Wool", "Persian"],
    categories: ["best", "trending"],
  },
  {
    id: 6,
    title: "Modern Dhurrie B",
    price: 2500,
    img: assets.hero4,
    tags: ["5ft x 8ft", "Flatweave"],
    categories: ["under3000", "trending"],
  },
  {
    id: 7,
    title: "Factory Outlet C",
    price: 1799,
    img: assets.hero3,
    tags: ["6ft x 9ft", "Wool"],
    categories: ["bstock", "under3000"],
  },
  {
    id: 8,
    title: "Factory Outlet C",
    price: 1799,
    img: assets.hero3,
    tags: ["6ft x 9ft", "Wool"],
    categories: ["bstock", "under3000"],
  },
];

const ProductCard = ({ p }) => (
  <article
    tabIndex={0}
    className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-300"
    aria-label={p.title}
  >
    <div className="relative w-full aspect-[4/5]">
      <img
        src={p.img}
        alt={p.title}
        className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
      />
      <button
        aria-label="Add to wishlist"
        className="absolute w-8 h-8 top-2 right-2 bg-white/80 text-gray-700 p-1 rounded-full"
      >
        <img src={assets.heart} alt="wishlist" />
      </button>
    </div>
    <div className="p-3 flex-1 flex flex-col justify-between">
      <div>
        <h3 className="text-sm md:text-base font-semibold">{p.title}</h3>
        <p className="text-sm text-gray-700 mt-1">₹{p.price}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {p.tags.map((t, i) => (
            <span
              key={i}
              className="text-xs px-2 py-1 bg-pink-50 border border-pink-200 rounded-full"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-4">
        <button className="w-full py-2 rounded-md bg-gray-800 text-white text-sm">
          View Details
        </button>
      </div>
    </div>
  </article>
);

const ProductTabs = () => {
  const [active, setActive] = useState("best");
  const [showDropdown, setShowDropdown] = useState(false);

  const filtered = useMemo(
    () =>
      SAMPLE_PRODUCTS.filter((p) =>
        active === "all" ? true : p.categories.includes(active)
      ),
    [active]
  );

  return (
    <section className="px-4 md:px-8 lg:px-16 py-8">
      {/* Dropdown */}
      <div className="flex items-center justify-between mb-6">
        <div className="relative w-56">
          <button
            onClick={() => setShowDropdown((s) => !s)}
            className="w-full flex items-center justify-between px-4 py-3 bg-white text-gray-900 rounded-md shadow-md"
            aria-expanded={showDropdown}
            aria-haspopup="listbox"
          >
            <span>
              {CATEGORIES.find((c) => c.key === active)?.label || "Filter"}
            </span>
            <ChevronDown size={18} />
          </button>

          {showDropdown && (
            <div
              role="listbox"
              aria-label="Categories"
              className="absolute left-0 mt-2 w-full bg-white rounded-md shadow-lg z-20"
            >
              {CATEGORIES.map((c) => (
                <button
                  key={c.key}
                  onClick={() => {
                    setActive(c.key);
                    setShowDropdown(false);
                  }}
                  className={`w-full text-left px-4 py-3 ${
                    active === c.key
                      ? "bg-gray-100 font-semibold"
                      : "hover:bg-gray-50"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {filtered.length > 0 && (
        <div className="block md:hidden">
          <div className="flex flex-col gap-4">
            {filtered.map((p) => (
              <div key={p.id} className="w-full">
                <ProductCard p={p} />
              </div>
            ))}
          </div>
        </div>
      )}

      {filtered.length > 0 && (
        <div className="hidden md:block">
          <div
            className="overflow-x-auto -mx-4 px-4"
            
            style={{ scrollbarWidth: "thin" }}
          >
            <div
              className="flex gap-5 w-max py-2"
              style={{
                minWidth: "100%",
                scrollSnapType: "x mandatory",
              }}
            >
              {filtered.map((p) => (
                <div
                  key={p.id}
                  className="flex-shrink-0 w-64 md:w-72 lg:w-80"
                  style={{ scrollSnapAlign: "start" }}
                >
                  <ProductCard p={p} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-end mt-4">
        <Link
          to="/collections/all"
          className="bg-transparent border-2 border-black text-black px-4 py-1 rounded-full inline-flex items-center gap-2 hover:bg-white hover:text-black"
        >
          View All →
        </Link>
      </div>
    </section>
  );
};

export default ProductTabs;
