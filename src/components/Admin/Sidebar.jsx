import React from "react";
import { NavLink } from "react-router-dom";
import {
  Home,
  Box,
  ShoppingCart,
  Tag,
  Users,
  BarChart2,
  Settings,
  X,
  PlusCircle,
} from "lucide-react";

export default function Sidebar({ mobileOpen, setMobileOpen }) {
  const linkBase = "w-full text-left p-2 rounded flex items-center gap-3 transition-colors";
  const active = "bg-indigo-50 text-indigo-700 border-l-4 border-indigo-600";
  const inactive = "text-gray-700 hover:bg-gray-100 border-transparent";

  const linkClass = ({ isActive }) => `${linkBase} ${isActive ? active : inactive}`;

  function handleClick() {
    if (mobileOpen) setMobileOpen(false);
  }

  return (
    <aside
      className={`bg-white shadow-md lg:w-64 ${mobileOpen ? "w-64 absolute z-50 inset-y-0 left-0" : "hidden lg:block"}`}
      aria-label="Admin sidebar"
    >
      <div className="flex items-center justify-between p-4 border-b">
        <div>
          <h1 className="text-xl font-bold">ShopAdmin</h1>
          <p className="text-xs text-gray-500">E-commerce dashboard</p>
        </div>
        {/* Close on mobile */}
        <button
          className="lg:hidden p-2 rounded hover:bg-gray-100"
          onClick={() => setMobileOpen(false)}
          aria-label="Close sidebar"
        >
          <X size={18} />
        </button>
      </div>

      {/* Scrollable nav area */}
      <nav className="p-4 space-y-2 overflow-y-auto max-h-[calc(100vh-120px)]">
        <NavLink to="/admin" className={linkClass} onClick={handleClick} end>
          <Home size={16} />
          <span className="text-sm">Overview</span>
        </NavLink>

        <NavLink to="/admin/adminorders" className={linkClass} onClick={handleClick}>
          <ShoppingCart size={16} />
          <span className="text-sm">Orders</span>
        </NavLink>

        <NavLink to="/admin/products" className={linkClass} onClick={handleClick}>
          <Box size={16} />
          <span className="text-sm">Products</span>
        </NavLink>

        <NavLink to="/admin/products/add" className={linkClass} onClick={handleClick}>
          <PlusCircle size={16} />
          <span className="text-sm">Add Product</span>
        </NavLink>

        <NavLink to="/admin/discount" className={linkClass} onClick={handleClick}>
          <Tag size={16} />
          <span className="text-sm">Discounts</span>
        </NavLink>

        <NavLink to="/admin/customers" className={linkClass} onClick={handleClick}>
          <Users size={16} />
          <span className="text-sm">Customers</span>
        </NavLink>

        <NavLink to="/admin/analytics" className={linkClass} onClick={handleClick}>
          <BarChart2 size={16} />
          <span className="text-sm">Analytics</span>
        </NavLink>

        <NavLink to="/admin/settings" className={linkClass} onClick={handleClick}>
          <Settings size={16} />
          <span className="text-sm">Settings</span>
        </NavLink>
      </nav>

      <div className="p-4 mt-auto border-t hidden lg:block">
        <div className="text-xs text-gray-500">Signed in as</div>
        <div className="flex items-center gap-3 mt-2">
          <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center">A</div>
          <div className="text-sm">admin@rugsera.com</div>
        </div>
      </div>
    </aside>
  );
}
