import React, { useEffect, useRef, useState } from "react";
import { Menu, User, X, Search as SearchIcon } from "lucide-react";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { Link } from "react-router-dom";
import SearchBar from "./SearchBar";
import CartDrawer from "../pages/CartDrawer";

const Header = () => {
  const [isGuestDropdownOpen, setIsGuestDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  // search state (lifted up so Header can toggle mobile overlay)
  const [query, setQuery] = useState("");

  const guestRef = useRef(null);
  const mobileMenuRef = useRef(null);

  // close guest dropdown when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (guestRef.current && !guestRef.current.contains(e.target)) {
        setIsGuestDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // lock body scroll when mobile menu or mobile search is open
  useEffect(() => {
    const busy = isMobileMenuOpen || mobileSearchOpen;
    document.body.style.overflow = busy ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen, mobileSearchOpen]);

  const toggleCartDrawer = () => setDrawerOpen((s) => !s);

  const handleSearch = (q) => {
    // replace with real search handler / navigation
    console.log("Search for:", q);
    // close mobile search after submit
    setMobileSearchOpen(false);
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-gradient-to-r from-red-400 to-red-500 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl sm:text-3xl font-extrabold">
              Logo
            </Link>
          </div>

          {/* SearchBar (desktop + mobile overlay) */}
          <SearchBar
            query={query}
            setQuery={setQuery}
            onSearch={handleSearch}
            mobileOpen={mobileSearchOpen}
            onCloseMobile={() => setMobileSearchOpen(false)}
          />

          {/* Right controls */}
          <div className="flex items-center gap-3">
            {/* Mobile search icon - visible on small screens */}
            <div className="sm:hidden">
              <button
                onClick={() => setMobileSearchOpen(true)}
                aria-label="Open search"
                className="p-2 rounded-md hover:bg-white hover:bg-opacity-20 transition"
              >
                <SearchIcon size={18} />
              </button>
            </div>

            {/* Guest Dropdown */}
            <div className="relative" ref={guestRef}>
              <button
                onClick={() => setIsGuestDropdownOpen((s) => !s)}
                onMouseEnter={() => setIsGuestDropdownOpen(true)}
                className="flex items-center space-x-2 px-3 py-1 rounded-full bg-white bg-opacity-20 hover:bg-opacity-30 transition-all duration-200"
                aria-expanded={isGuestDropdownOpen}
              >
                <span className="hidden sm:inline text-sm font-semibold text-gray-100">
                  Guest
                </span>
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <User size={18} className="text-red-500" />
                </div>
              </button>

              {isGuestDropdownOpen && (
                <div
                  className="absolute right-0 mt-2 w-44 bg-white rounded-lg shadow-lg z-50 py-2 text-gray-800"
                  onMouseLeave={() => setIsGuestDropdownOpen(false)}
                >
                  <Link
                    to="/login"
                    className="block px-4 py-2 hover:bg-gray-100 transition-colors"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className="block px-4 py-2 hover:bg-gray-100 transition-colors"
                  >
                    Sign Up
                  </Link>
                  <Link
                    to="/admin"
                    className="block px-4 py-2 hover:bg-gray-100 transition-colors"
                  >
                    Admin
                  </Link>
                </div>
              )}
            </div>

            {/* Cart icon */}
            <div className="relative">
              <button
                onClick={toggleCartDrawer}
                className="p-2 rounded hover:bg-white hover:bg-opacity-20 transition"
                aria-label="Open cart"
              >
                <HiOutlineShoppingBag className="h-6 w-6 text-white" />
                <span className="absolute -top-1 -right-1 bg-white text-red-600 text-xs rounded-full px-2 py-0.5 font-semibold">
                  4
                </span>
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="sm:hidden">
              <button
                className="ml-1 p-2 rounded-md hover:bg-white hover:bg-opacity-20 transition"
                onClick={() => setIsMobileMenuOpen(true)}
                aria-label="Open menu"
              >
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* overlay */}
          <div
            className="absolute inset-0 bg-black bg-opacity-40"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-hidden="true"
          />

          <div
            ref={mobileMenuRef}
            className="relative ml-auto w-72 bg-white text-gray-800 h-full shadow-xl p-4 transform transition-transform"
          >
            <button
              className="absolute top-4 right-4 text-gray-600 hover:text-red-500"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Close menu"
            >
              <X size={22} />
            </button>

            <nav className="mt-10 space-y-2">
              <Link
                to="/retailshop"
                className="block py-2 px-3 rounded hover:bg-gray-100"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Retail Shop
              </Link>
              <Link
                to="/trade"
                className="block py-2 px-3 rounded hover:bg-gray-100"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Trade
              </Link>
              <Link
                to="/custom"
                className="block py-2 px-3 rounded hover:bg-gray-100"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Custom
              </Link>
              <Link
                to="/request"
                className="block py-2 px-3 rounded hover:bg-gray-100"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Request a Sample
              </Link>
              <Link
                to="/modern_rugs"
                className="block py-2 px-3 rounded hover:bg-gray-100"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Modern Rugs
              </Link>
              <Link
                to="/traditional_rugs"
                className="block py-2 px-3 rounded hover:bg-gray-100"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Traditional Rugs
              </Link>
              <Link
                to="/dhurries"
                className="block py-2 px-3 rounded hover:bg-gray-100"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Dhurries (Flat weave)
              </Link>
              <Link
                to="/factory_outlet"
                className="block py-2 px-3 rounded hover:bg-gray-100"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                B-Stock (factory outlet)
              </Link>
            </nav>
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      <CartDrawer drawerOpen={drawerOpen} toggleCartDrawer={toggleCartDrawer} />
    </header>
  );
};

export default Header;
