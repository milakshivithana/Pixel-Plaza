import React from "react";
import { useShopping } from "../context/ShoppingContext";
import { Sun, Moon, ShoppingBag, Search, Sparkles, X } from "lucide-react";

const Navbar = ({ onCartOpen }) => {
  const {
    theme,
    toggleTheme,
    getCartCount,
    searchQuery,
    setSearchQuery,
    activeWing,
    setActiveWing,
    setActiveMood
  } = useShopping();

  const handleReset = () => {
    setActiveWing(null);
    setActiveMood(null);
    setSearchQuery("");
  };

  return (
    <header className="sticky top-0 z-40 w-full px-4 py-3 md:px-8">
      <div className={`navbar rounded-2xl px-4 md:px-6 transition-all duration-300 ${
        theme === "dark" 
          ? "glass-card shadow-lg shadow-black/10" 
          : "glass-card-light shadow-lg shadow-slate-100/50"
      }`}>
        {/* Brand/Logo */}
        <div className="navbar-start flex items-center gap-2">
          <div 
            onClick={handleReset}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-primary to-secondary text-white shadow-md shadow-primary/20 group-hover:rotate-12 transition-transform duration-300">
              <Sparkles size={20} className="animate-pulse" />
              <div className="absolute -inset-0.5 -z-10 rounded-xl bg-gradient-to-tr from-primary to-secondary opacity-30 blur group-hover:opacity-75 transition-opacity" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-wider bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Pixel Plaza
              </span>
              <span className="hidden sm:inline-block text-[10px] block opacity-60 tracking-widest font-semibold uppercase pl-0.5">
                Mall System
              </span>
            </div>
          </div>
        </div>

        {/* Smart Search Bar */}
        <div className="navbar-center hidden md:flex max-w-md w-full px-4">
          <div className="relative w-full">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-base-content/40">
              <Search size={18} />
            </span>
            <input
              type="text"
              placeholder="Search products, stores, moods..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input input-sm w-full pl-10 pr-8 rounded-full border-base-content/10 bg-base-200/50 focus:bg-base-200 focus:border-primary transition-all text-sm focus:outline-none"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery("")}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-base-content/40 hover:text-base-content"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Actions (Theme & Cart) */}
        <div className="navbar-end gap-2 sm:gap-3">
          {/* Mobile Search Toggle (visual only, focuses search or triggers alert) */}
          <div className="md:hidden dropdown dropdown-end">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle btn-sm">
              <Search size={20} />
            </div>
            <div tabIndex={0} className="dropdown-content z-[1] p-3 shadow bg-base-100 rounded-box w-72 mt-2 border border-base-content/10">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search plaza..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input input-sm w-full pl-8 pr-8 rounded-lg border-base-content/10 bg-base-200 focus:outline-none text-sm"
                />
                <span className="absolute inset-y-0 left-0 flex items-center pl-2.5 pointer-events-none text-base-content/40">
                  <Search size={14} />
                </span>
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery("")}
                    className="absolute inset-y-0 right-0 flex items-center pr-2.5 text-base-content/40"
                  >
                    <X size={12} />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="btn btn-ghost btn-circle btn-sm relative overflow-hidden transition-all duration-300"
            aria-label="Toggle theme"
          >
            <div className={`absolute inset-0 flex items-center justify-center transition-transform duration-500 ${
              theme === "dark" ? "rotate-0 scale-100" : "rotate-90 scale-0"
            }`}>
              <Sun size={20} className="text-yellow-400" />
            </div>
            <div className={`absolute inset-0 flex items-center justify-center transition-transform duration-500 ${
              theme === "dark" ? "-rotate-90 scale-0" : "rotate-0 scale-100"
            }`}>
              <Moon size={20} className="text-slate-600" />
            </div>
          </button>

          {/* Active Status Indicator */}
          {activeWing && (
            <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Active in Wing
            </div>
          )}

          {/* Cart Trigger */}
          <button
            onClick={onCartOpen}
            className="btn btn-ghost btn-circle btn-sm relative group hover:bg-transparent"
          >
            <div className="relative p-1 rounded-xl bg-base-200/50 group-hover:bg-primary/10 transition-colors">
              <ShoppingBag size={20} className="group-hover:text-primary transition-colors group-hover:scale-110 duration-200" />
              {getCartCount() > 0 && (
                <span className="absolute -top-1.5 -right-1.5 badge badge-secondary badge-xs px-1.5 py-1 text-[10px] font-bold border-none shadow-sm shadow-secondary/30 scale-100 transition-transform duration-300">
                  {getCartCount()}
                </span>
              )}
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
