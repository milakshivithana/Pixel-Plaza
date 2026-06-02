import React from "react";
import { useShopping } from "../context/ShoppingContext";
import { PRODUCTS, MOODS } from "../data/mockData";
import { Star, ShoppingCart, Eye, Sparkles, Filter, RotateCcw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const ProductCatalog = () => {
  const {
    activeWing,
    setActiveWing,
    activeMood,
    setActiveMood,
    searchQuery,
    setSearchQuery,
    addToCart,
    setActiveProductModal
  } = useShopping();

  // Handle Mood Selection
  const handleMoodSelect = (moodId) => {
    setActiveWing(null); // Clear wing when choosing mood
    if (activeMood === moodId) {
      setActiveMood(null); // Toggle off
    } else {
      setActiveMood(moodId);
    }
  };

  // Filter products based on search, wing, and mood tags
  const filteredProducts = PRODUCTS.filter((product) => {
    // 1. Search Query filter
    const matchesSearch = searchQuery
      ? product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      : true;

    // 2. Active Wing filter
    const matchesWing = activeWing ? product.wing === activeWing : true;

    // 3. Active Mood tags filter
    let matchesMood = true;
    if (activeMood) {
      const selectedMoodObj = MOODS.find((m) => m.id === activeMood);
      if (selectedMoodObj) {
        // Product matches if it has AT LEAST ONE tag of the selected mood
        matchesMood = product.tags.some((tag) => selectedMoodObj.tags.includes(tag));
      }
    }

    return matchesSearch && matchesWing && matchesMood;
  });

  const getWingName = (wingId) => {
    if (wingId === "cyber-tech") return "Cyber Tech Wing";
    if (wingId === "glamour-fashion") return "Glamour & Fashion Floor";
    if (wingId === "food-oasis") return "Food Oasis & Cafe";
    if (wingId === "book-hobby") return "Book & Hobby Corner";
    return "";
  };

  const handleResetFilters = () => {
    setActiveWing(null);
    setActiveMood(null);
    setSearchQuery("");
  };

  return (
    <section id="catalog-section" className="py-12 px-4 md:px-8 max-w-7xl mx-auto scroll-mt-24">
      {/* Mood Discovery Hub */}
      <div className="mb-10 p-6 rounded-2xl bg-base-200/30 border border-base-content/5 backdrop-blur-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
          <Sparkles size={120} className="text-primary animate-pulse" />
        </div>

        <div className="flex items-center gap-2 mb-4">
          <Sparkles size={20} className="text-secondary" />
          <h3 className="text-lg font-bold">Smart Discovery: Pick Your Shopping Vibe</h3>
        </div>

        <div className="flex flex-wrap gap-3">
          {MOODS.map((mood) => {
            const isSelected = activeMood === mood.id;
            return (
              <button
                key={mood.id}
                onClick={() => handleMoodSelect(mood.id)}
                className={`btn btn-sm rounded-full transition-all duration-300 gap-1.5 ${
                  isSelected
                    ? "btn-secondary text-white shadow-md shadow-secondary/20"
                    : "btn-outline border-base-content/10 bg-base-100 hover:bg-base-200"
                }`}
              >
                {mood.name}
              </button>
            );
          })}
        </div>
        {activeMood && (
          <p className="mt-3 text-xs opacity-65 italic text-secondary-content/80 flex items-center gap-1.5">
            <Filter size={12} />
            {MOODS.find(m => m.id === activeMood)?.description}
          </p>
        )}
      </div>

      {/* Catalog Headers & Active Status */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-xl md:text-2xl font-bold flex items-center gap-2">
            {activeWing && (
              <span className="text-primary font-semibold">{getWingName(activeWing)}</span>
            )}
            {activeMood && (
              <span className="text-secondary font-semibold">
                {MOODS.find(m => m.id === activeMood)?.name} Kit
              </span>
            )}
            {!activeWing && !activeMood && "Featured Showcase"}
            <span className="badge badge-sm badge-neutral font-bold rounded-md py-2 px-2.5">
              {filteredProducts.length} items
            </span>
          </h2>
          {searchQuery && (
            <p className="text-xs opacity-60 mt-1">
              Showing search results for: <span className="italic font-semibold font-mono text-primary">"{searchQuery}"</span>
            </p>
          )}
        </div>

        {/* Clear Filters Button */}
        {(activeWing || activeMood || searchQuery) && (
          <button
            onClick={handleResetFilters}
            className="btn btn-sm btn-ghost hover:bg-base-300 text-xs font-semibold flex items-center gap-1.5 px-3 py-2 rounded-xl text-base-content/70 hover:text-base-content"
          >
            <RotateCcw size={14} />
            Reset all search filters
          </button>
        )}
      </div>

      {/* Product Grid */}
      <AnimatePresence mode="popLayout">
        {filteredProducts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-center py-20 bg-base-200/20 rounded-2xl border border-dashed border-base-content/10"
          >
            <div className="text-center flex flex-col items-center justify-center">
              <span className="text-4xl mb-3">🔍</span>
              <h3 className="font-bold text-lg mb-1">No products found</h3>
              <p className="text-sm opacity-60 max-w-sm">
                We couldn't find matches for this filter combination. Try adjusting your vibe tags or checking other wings!
              </p>
              <button
                onClick={handleResetFilters}
                className="btn btn-sm btn-primary rounded-full mt-4"
              >
                Clear all filters
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          >
            {filteredProducts.map((product) => (
              <motion.div
                layout
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-base-content/10 bg-base-100 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Product Card Graphic */}
                <div className="relative aspect-square w-full bg-base-200 overflow-hidden cursor-pointer" onClick={() => setActiveProductModal(product)}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  {/* Category Tag overlay */}
                  <span className="absolute top-3 left-3 badge badge-sm bg-black/75 text-white backdrop-blur-md border-none font-medium py-2 px-2.5">
                    {product.category}
                  </span>

                  {/* Rating Badge */}
                  <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/75 text-white backdrop-blur-md px-2 py-0.5 rounded-full text-xs font-semibold border-none">
                    <Star size={11} className="fill-yellow-400 text-yellow-400" />
                    <span>{product.rating}</span>
                  </div>

                  {/* Glass Hover Actions Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-3 transition-opacity duration-300">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveProductModal(product);
                      }}
                      className="btn btn-circle btn-sm bg-white hover:bg-white/90 border-none text-black transition-transform duration-300 hover:scale-110"
                      title="Quick View"
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(product, product.colors[0], product.sizes[0]);
                      }}
                      className="btn btn-circle btn-sm bg-primary hover:bg-primary-focus border-none text-white transition-transform duration-300 hover:scale-110"
                      title="Add to Cart"
                    >
                      <ShoppingCart size={16} />
                    </button>
                  </div>
                </div>

                {/* Card Info Details */}
                <div className="p-4 flex-grow flex flex-col justify-between">
                  <div className="cursor-pointer" onClick={() => setActiveProductModal(product)}>
                    <div className="text-[10px] uppercase font-bold tracking-widest opacity-40">
                      {getWingName(product.wing)}
                    </div>
                    <h3 className="font-bold text-sm md:text-base text-base-content line-clamp-1 mt-1 group-hover:text-primary transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-xs opacity-60 line-clamp-2 mt-1">
                      {product.description}
                    </p>
                  </div>

                  {/* Price and Cart Footer */}
                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-base-content/5">
                    <span className="font-extrabold text-base md:text-lg text-base-content">
                      ${product.price.toFixed(2)}
                    </span>
                    
                    <button
                      onClick={() => addToCart(product, product.colors[0], product.sizes[0])}
                      className="btn btn-xs sm:btn-sm btn-primary rounded-full hover:shadow-md hover:shadow-primary/20 gap-1"
                    >
                      <ShoppingCart size={14} />
                      <span className="hidden sm:inline">Add</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProductCatalog;
