import React, { useEffect, useRef } from "react";
import { HiMagnifyingGlass } from "react-icons/hi2";

export default function SearchBar({
  query,
  setQuery,
  onSearch,
  mobileOpen,
  onCloseMobile,
}) {
  const inputRef = useRef(null);

  // focus mobile input when overlay opens
  useEffect(() => {
    if (mobileOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [mobileOpen]);

  return (
    <>
      {/* Desktop Search: visible on sm+ */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSearch && onSearch(query);
        }}
        className="hidden sm:flex items-center flex-1 max-w-2xl mx-4"
        role="search"
        aria-label="desktop-search"
      >
        <div className="relative w-full">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, categories, keywords..."
            className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-200 bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-300"
          />
          <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <HiMagnifyingGlass className="h-5 w-5 text-gray-400" />
          </span>
        </div>

       
      </form>

      {/* Mobile Search Overlay (controlled by Header via mobileOpen prop) */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:hidden"
          role="dialog"
          aria-modal="true"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={onCloseMobile}
            aria-hidden="true"
          />

          {/* Search container */}
          <div className="relative w-full max-w-xl z-50">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onSearch && onSearch(query);
              }}
              className="bg-white rounded-xl p-4 shadow-lg flex gap-2 items-center"
            >
              <div className="relative flex-1">
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search..."
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-300 text-gray-800"
                />
                <span className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                  <HiMagnifyingGlass className="h-5 w-5 text-gray-400" />
                </span>
              </div>

              <button
                type="submit"
                className="px-4 py-2 bg-red-500 text-white rounded-full"
              >
                Search
              </button>

              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close search"
                className="p-2 rounded-md hover:bg-gray-100"
              >
                ✕
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
