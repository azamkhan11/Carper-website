<div className="flex flex-wrap justify-between items-center my-4 gap-y-2">
  {/* Sort by buttons */}
  <div className="flex items-center flex-wrap gap-2">
    <span className="text-gray-700 font-medium">Sort by:</span>

    <button
      className={`px-3 py-1 border rounded ${
        activeSort === "popularity" ? "bg-red-100 text-red-600 font-semibold" : "bg-white"
      }`}
      onClick={() => handleSortChange("popularity")}
    >
      Popularity
    </button>

    <button
      className={`px-3 py-1 border rounded ${
        activeSort === "lowToHigh" ? "bg-gray-200 font-semibold" : "bg-white"
      }`}
      onClick={() => handleSortChange("lowToHigh")}
    >
      Price Low to High
    </button>

    <button
      className={`px-3 py-1 border rounded ${
        activeSort === "highToLow" ? "bg-gray-200 font-semibold" : "bg-white"
      }`}
      onClick={() => handleSortChange("highToLow")}
    >
      Price High to Low
    </button>
  </div>

  {/* Showing count */}
  <div className="text-gray-600 text-sm whitespace-nowrap">
    Showing {sortedProducts.length} of {products.length} items
  </div>
</div>
