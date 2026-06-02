import React, { useState } from "react";
import { ShoppingProvider, useShopping } from "./context/ShoppingContext";
import Navbar from "./components/Navbar";
import PlazaDirectory from "./components/PlazaDirectory";
import ProductCatalog from "./components/ProductCatalog";
import ProductDetailsModal from "./components/ProductDetailsModal";
import CartDrawer from "./components/CartDrawer";
import PixelBot from "./components/PixelBot";
import { Sparkles, MapPin, ArrowDown, ChevronRight, HelpCircle, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Core inner App component that consumes the Context State
const PlazaApp = () => {
  const [cartOpen, setCartOpen] = useState(false);
  const { theme, activeProductModal } = useShopping();

  const handleExploreClick = () => {
    const directoryEl = document.getElementById("catalog-section");
    if (directoryEl) {
      directoryEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className={`min-h-screen flex flex-col justify-between transition-colors duration-300 ${
      theme === "dark" ? "bg-base-100 text-slate-100" : "bg-base-100 text-slate-800"
    }`}>
      
      {/* 1. Glassmorphic Navigation */}
      <Navbar onCartOpen={() => setCartOpen(true)} />

      {/* 2. Premium Hero Showcase Section */}
      <main className="flex-grow">
        <section className="relative px-4 py-16 md:px-8 md:py-24 max-w-7xl mx-auto overflow-hidden">
          {/* Subtle Ambient Glowing Background Orbs */}
          <div className="absolute -left-20 top-20 -z-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl animate-pulse-slow" />
          <div className="absolute -right-20 bottom-10 -z-10 h-80 w-80 rounded-full bg-secondary/10 blur-3xl animate-pulse-slow" style={{ animationDelay: "2s" }} />

          <div className="text-center relative">
            {/* Upper Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-primary/10 text-primary border border-primary/20 shadow-sm shadow-primary/5 mb-6"
            >
              <Sparkles size={12} className="animate-spin" />
              Introducing Pixel Plaza Mall 2.0
            </motion.div>

            {/* Giant Title Headers */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight leading-[1.1] max-w-4xl mx-auto font-heading"
            >
              The Next Generation of{" "}
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent text-glow-primary">
                Digital Product Discovery
              </span>
            </motion.h1>

            {/* Sub-paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-sm sm:text-base md:text-lg opacity-70 max-w-2xl mx-auto leading-relaxed"
            >
              Step into a premium, responsive multi-wing shopping mall system. Discover products curated to your mood vibe, try them on in virtual 3D, and chat with our conversational AI assistant.
            </motion.p>

            {/* Responsive Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <button
                onClick={handleExploreClick}
                className="btn btn-primary rounded-full px-8 py-3.5 font-bold shadow-lg shadow-primary/20 hover:shadow-primary/30 hover:scale-103 transition-all duration-200 w-full sm:w-auto"
              >
                Browse Catalog Showcase
                <ChevronRight size={16} />
              </button>
              <a
                href="#catalog-section"
                className="btn btn-outline border-base-content/10 bg-base-100 hover:bg-base-200 rounded-full px-6 w-full sm:w-auto text-xs"
              >
                Explore Active Vibes
              </a>
            </motion.div>

            {/* Floor Map Quick indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ delay: 0.4 }}
              className="mt-12 flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs font-semibold opacity-60"
            >
              <span className="flex items-center gap-1"><MapPin size={13} className="text-secondary" /> Floor 1: Cyber Electronics</span>
              <span className="flex items-center gap-1"><MapPin size={13} className="text-accent" /> Floor 2: Glamour Fashion</span>
              <span className="flex items-center gap-1"><MapPin size={13} className="text-info" /> Floor 3: Board Games & Books</span>
            </motion.div>
          </div>
        </section>

        {/* 3. Plaza Wings Directory Grid */}
        <PlazaDirectory />

        {/* 4. Filterable Products Catalog Showcase */}
        <ProductCatalog />
      </main>

      {/* 5. VR/AR Try-On Floating Details Modal */}
      <AnimatePresence>
        {activeProductModal && <ProductDetailsModal />}
      </AnimatePresence>

      {/* 6. Slide-out Cart Drawer Overlay */}
      <AnimatePresence>
        {cartOpen && (
          <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
        )}
      </AnimatePresence>

      {/* 7. Conversational Chatbot Assistant (PixelBot) */}
      <PixelBot />

      {/* 8. Detailed Developer Footer */}
      <footer className="mt-16 border-t border-base-content/10 bg-base-200/50 backdrop-blur-xs">
        <div className="max-w-7xl mx-auto px-6 py-10 md:py-14 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          
          {/* Logo brand & developer */}
          <div className="space-y-2">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <div className="h-6 w-6 rounded bg-gradient-to-tr from-primary to-secondary text-white flex items-center justify-center font-black text-xs">
                P
              </div>
              <span className="font-extrabold text-base tracking-wider bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Pixel Plaza
              </span>
            </div>
            <p className="text-xs opacity-60 max-w-sm">
              State-of-the-art Web Shopping Mall Sandbox system. Developed in affiliation with SLIIT Computing Projects.
            </p>
          </div>

          {/* Links and simulated credits */}
          <div className="flex flex-col sm:flex-row gap-x-8 gap-y-3 justify-center text-xs opacity-75">
            <div className="space-y-1">
              <h5 className="font-bold text-[10px] uppercase tracking-widest opacity-40">System</h5>
              <p>MERN Showcase Interface</p>
              <p>Client Sandbox Engine</p>
            </div>
            <div className="space-y-1">
              <h5 className="font-bold text-[10px] uppercase tracking-widest opacity-40">Development</h5>
              <p>React + Vite Build</p>
              <p>Tailwind CSS v4 + DaisyUI v5</p>
            </div>
          </div>
        </div>

        {/* Dynamic Legal & System Status banner */}
        <div className="border-t border-base-content/5 py-4 text-center text-[10px] uppercase font-semibold tracking-wider opacity-40 px-6">
          © {new Date().getFullYear()} Pixel Plaza Mall System Inc. • All simulated operations encrypted secure sandbox • SLIIT CSE
        </div>
      </footer>

    </div>
  );
};

// Top-level Shell Wrapper including Context Provider
const App = () => {
  return (
    <ShoppingProvider>
      <PlazaApp />
    </ShoppingProvider>
  );
};

export default App;
