import React, { useEffect, useState, useRef } from "react";
import { FaFilter } from "react-icons/fa";
import FilterSidebar from "../components/FilterSidebar";
import FeedbackPage from "./FeedbackPage";

const CollectionPage = () => {
  const [products, setProducts] = useState([]);
  const [sortedProducts, setSortedProducts] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeSort, setActiveSort] = useState("popularity");

  const sidebarRef = useRef(null);

  // Toggle sidebar
  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  // Close sidebar when clicking outside
  const handleClickOutside = (e) => {
    if (sidebarRef.current && !sidebarRef.current.contains(e.target)) {
      setIsSidebarOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fetch mock products
  useEffect(() => {
    const fetchedProducts = Array.from({ length: 20 }, (_, i) => ({
      id: i + 1,
      title: `Product ${i + 1}`,
      price: Math.floor(Math.random() * 5000) + 500,
      tags: ["Cotton", "Premium"],
      image: `https://via.placeholder.com/300x400?text=Image+${i + 1}`,
    }));
    setProducts(fetchedProducts);
    setSortedProducts(fetchedProducts);
  }, []);

  // Handle sorting
  const handleSortChange = (sortType) => {
    setActiveSort(sortType);
    let sorted = [...products];
    if (sortType === "lowToHigh") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortType === "highToLow") {
      sorted.sort((a, b) => b.price - a.price);
    } else {
      sorted = [...products];
    }
    setSortedProducts(sorted);
  };

  return (
    <div className="flex flex-col lg:flex-row mt-16">
      {/* Sidebar */}
      <div
        ref={sidebarRef}
        className={`fixed lg:static top-16 lg:top-0 left-0 w-64 bg-white border-r overflow-y-auto z-50 transform transition-transform duration-300
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} 
          lg:translate-x-0`}
      >
        <FilterSidebar />
      </div>

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="flex-1 p-4">
        {/* Mobile filter button */}
        <div className="lg:hidden mb-4">
          <button
            onClick={toggleSidebar}
            className="border px-3 py-2 bg-white shadow flex items-center gap-2 rounded"
          >
            <FaFilter /> Filters
          </button>
        </div>

        <h2 className="text-xl sm:text-2xl uppercase mb-4 font-bold">
          All Collection
        </h2>
        <p className="mb-4 text-gray-700 text-sm sm:text-base">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis possimus
          fuga dicta quas molestiae amet esse eveniet, iste qui reprehenderit ut
          labore natus sequi assumenda tempore nulla optio alias totam.
        </p>

        {/* Sort Options */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 my-4">
          {/* Sort buttons */}
          <div className="flex flex-wrap gap-2">
            <span className="text-gray-700 font-medium">Sort by:</span>
            <button
              className={`px-3 py-1 border rounded ${
                activeSort === "popularity"
                  ? "bg-red-100 text-red-600 font-semibold"
                  : "bg-white"
              }`}
              onClick={() => handleSortChange("popularity")}
            >
              Popularity
            </button>
            <button
              className={`px-3 py-1 border rounded ${
                activeSort === "lowToHigh"
                  ? "bg-gray-200 font-semibold"
                  : "bg-white"
              }`}
              onClick={() => handleSortChange("lowToHigh")}
            >
              Price Low to High
            </button>
            <button
              className={`px-3 py-1 border rounded ${
                activeSort === "highToLow"
                  ? "bg-gray-200 font-semibold"
                  : "bg-white"
              }`}
              onClick={() => handleSortChange("highToLow")}
            >
              Price High to Low
            </button>
          </div>

          {/* Count */}
          <div className="text-gray-600 text-xs sm:text-sm">
            Showing {sortedProducts.length} of {products.length} items
          </div>
        </div>
         
        {/* Product Grid */}
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {sortedProducts.map((product) => (
            <div
              key={product.id}
              className="border rounded-lg shadow-sm flex flex-col overflow-hidden bg-white hover:shadow-md transition"
            >
              {/* Image */}
              <div className="bg-gray-200 aspect-[3/4]">
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-full w-full object-cover"
                />
              </div>
              {/* Info */}
              <div className="bg-[#fcdca0] p-3 flex flex-col gap-2 flex-1 justify-between">
                <div>
                  <h3 className="text-sm sm:text-base font-semibold">
                    {product.title}
                  </h3>
                  <p className="text-lg font-bold">₹{product.price}</p>
                </div>
                <div className="flex gap-2 text-xs text-gray-600 flex-wrap">
                  {product.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-white rounded-full border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <button className="mt-2 w-full bg-black text-white py-2 rounded hover:bg-gray-800">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
         < FeedbackPage />
      </div>
    </div>
   
   
  );
};

export default CollectionPage;
