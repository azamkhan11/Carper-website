import React, { useState } from "react";
import { ChevronDown, ChevronUp, X } from "lucide-react";

const FilterSection = ({ title, options, selected, setSelected }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOption = (option) => {
    if (selected.includes(option)) {
      setSelected(selected.filter((o) => o !== option));
    } else {
      setSelected([...selected, option]);
    }
  };

  const clearAll = () => {
    setSelected([]);
  };

  return (
    <div className=" border-b border-gray-400 py-2">
      <div
        className="flex justify-between items-center cursor-pointer font-bold"
        onClick={() => setIsOpen(!isOpen)}
      >
        {title}
        {isOpen ? <ChevronUp size={30} /> : <ChevronDown size={30} />}
      </div>
      {isOpen && (
        <div className="mt-2 space-y-2">
          <button
            onClick={clearAll}
            className="bg-gray-200 px-2 py-1 text-xs rounded"
          >
            Clear All
          </button>
          {options.map((option) => (
            <label key={option} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={selected.includes(option)}
                onChange={() => toggleOption(option)}
              />
              {option}
            </label>
          ))}
        </div>
      )}
    </div>
  );
};

export default function Filters() {
  const [categories, setCategories] = useState([]);
  const [priceRange, setPriceRange] = useState([]);
  const [sizes, setSizes] = useState([]);
  const [patterns, setPatterns] = useState([]);
  const [weaves, setWeaves] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [availability, setAvailability] = useState([]);

  const clearAllFilters = () => {
    setCategories([]);
    setPriceRange([]);
    setSizes([]);
    setPatterns([]);
    setWeaves([]);
    setMaterials([]);
    setAvailability([]);
  };

  // Combine all selected filters for the "selected filters" section
  const selectedFilters = [
    ...categories,
    ...priceRange,
    ...sizes,
    ...patterns,
    ...weaves,
    ...materials,
    ...availability,
  ];

  return (
    <div className="w-full sm:w-64 bg-indigo-200 p-4 rounded-lg overflow-auto max-h-[90vh] sticky top-4">
      <h2 className="text-xl font-bold mb-4">Filters</h2>

      {/* Show selected filters at the top */}
      {selectedFilters.length > 0 && (
        <div className="mb-4">
          <h3 className="font-semibold mb-2">Selected Filters</h3>
          <div className="flex flex-wrap gap-2">
            {selectedFilters.map((filter, idx) => (
              <span
                key={idx}
                className="bg-indigo-500 text-white px-2 py-1 text-xs rounded flex items-center gap-1"
              >
                {filter}
                <X size={12} className="cursor-pointer"
                  onClick={() => {
                    // Remove filter from wherever it exists
                    setCategories((c) => c.filter((f) => f !== filter));
                    setPriceRange((p) => p.filter((f) => f !== filter));
                    setSizes((s) => s.filter((f) => f !== filter));
                    setPatterns((pt) => pt.filter((f) => f !== filter));
                    setWeaves((w) => w.filter((f) => f !== filter));
                    setMaterials((m) => m.filter((f) => f !== filter));
                    setAvailability((a) => a.filter((f) => f !== filter));
                  }}
                />
              </span>
            ))}
          </div>
          <button
            onClick={clearAllFilters}
            className="mt-2 bg-red-500 text-white px-3 py-1 text-xs rounded"
          >
            Clear All Filters
          </button>
        </div>
      )}

      <FilterSection
        title="Categories"
        options={[
          "Modern",
          "Traditional",
          "Flatweave",
          "Dhurries",
          "Outlet Clearance",
        ]}
        selected={categories}
        setSelected={setCategories}
      />

      <FilterSection
        title="Price Range"
        options={[
          "Below 5000",
          "5000 - 15000",
          "15000 - 25000",
          "25000 - 50000",
          "Above 50000",
        ]}
        selected={priceRange}
        setSelected={setPriceRange}
      />

      <FilterSection
        title="Size"
        options={[
          "2ft x 3ft",
          "3ft x 5ft",
          "4ft x 6ft",
          "5ft x 8ft",
          "6ft x 9ft",
          "8ft x 10ft",
          "9ft x 12ft",
          "10ft x 14ft",
          "12ft x 15ft",
          "Other",
        ]}
        selected={sizes}
        setSelected={setSizes}
      />

      <FilterSection
        title="Pattern"
        options={[
          "Geometrical",
          "Floral",
          "Natural",
          "Abstract",
          "Persian",
          "Oushak",
          "Abu Shaan",
          "Kilim",
          "Geometric",
          "Stripes",
        ]}
        selected={patterns}
        setSelected={setPatterns}
      />

      <FilterSection
        title="Weave"
        options={[
          "Handknotted",
          "Handtufted",
          "Flatweave",
          "Pile Dhurry",
          "Loop Dhurry",
        ]}
        selected={weaves}
        setSelected={setWeaves}
      />

      <FilterSection
        title="Material"
        options={[
          "Wool",
          "NZ-wool",
          "Silk",
          "NZ-wool and Silk",
          "Wool and Silk",
          "Jute",
          "Hemp",
          "PET yarn",
          "Chindi",
        ]}
        selected={materials}
        setSelected={setMaterials}
      />

      <FilterSection
        title="Availability"
        options={["Stock", "Made to order"]}
        selected={availability}
        setSelected={setAvailability}
      />
    </div>
  );
}
