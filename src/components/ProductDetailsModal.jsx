import React, { useState, useEffect } from "react";
import { useShopping } from "../context/ShoppingContext";
import { X, Star, ShoppingBag, Check, ShieldCheck, Sparkles, Camera } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const ProductDetailsModal = () => {
  const { activeProductModal, setActiveProductModal, addToCart } = useShopping();
  const product = activeProductModal;

  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  
  // Immersive Virtual Try-On Simulation State
  const [arActive, setArActive] = useState(false);
  const [arScanning, setArScanning] = useState(false);

  // Initialize options when product changes
  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors ? product.colors[0] : null);
      setSelectedSize(product.sizes ? product.sizes[0] : null);
      setQuantity(1);
      setArActive(false);
      setArScanning(false);
    }
  }, [product]);

  if (!product) return null;

  const handleAddToCart = () => {
    addToCart(product, selectedColor, selectedSize, quantity);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleStartAR = () => {
    setArActive(true);
    setArScanning(true);
    setTimeout(() => {
      setArScanning(false);
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      {/* Modal Card wrapper */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ duration: 0.3 }}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-base-100 border border-base-content/10 shadow-2xl p-6 md:p-8 flex flex-col md:flex-row gap-8"
      >
        {/* Close Button */}
        <button
          onClick={() => setActiveProductModal(null)}
          className="absolute top-4 right-4 btn btn-circle btn-sm bg-base-200 hover:bg-base-300 border-none text-base-content"
        >
          <X size={18} />
        </button>

        {/* Column 1: Image & AR Simulation */}
        <div className="w-full md:w-1/2 flex flex-col gap-4">
          <div className="relative aspect-square w-full rounded-2xl bg-base-200 overflow-hidden border border-base-content/5">
            {/* Main Product Image */}
            <img
              src={product.image}
              alt={product.name}
              className={`h-full w-full object-cover transition-opacity duration-300 ${
                arActive && !arScanning ? "opacity-30 blur-xs" : "opacity-100"
              }`}
            />

            {/* VR / AR Try-On Simulated Screen */}
            <AnimatePresence>
              {arActive && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-slate-950/80 text-white flex flex-col items-center justify-center p-6 text-center"
                >
                  {arScanning ? (
                    <div className="flex flex-col items-center justify-center">
                      {/* Scanning Neon Animation Line */}
                      <motion.div 
                        animate={{ y: [0, 200, 0] }}
                        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                        className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent shadow-md shadow-primary/50"
                      />
                      <Camera size={40} className="text-secondary animate-bounce mb-3" />
                      <h4 className="font-extrabold text-lg tracking-wider bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                        Pixel AR Sandbox
                      </h4>
                      <p className="text-xs opacity-75 mt-1 max-w-xs">
                        Configuring virtual fitting models and calibrating RGB depth indicators...
                      </p>
                    </div>
                  ) : (
                    <motion.div 
                      initial={{ scale: 0.9 }}
                      animate={{ scale: 1 }}
                      className="flex flex-col items-center justify-center"
                    >
                      <Sparkles size={36} className="text-primary animate-pulse mb-3" />
                      <span className="badge badge-accent badge-sm font-bold border-none uppercase px-3.5 py-2">
                        Simulated AR Active
                      </span>
                      <h4 className="font-bold text-lg mt-2">{product.name}</h4>
                      <p className="text-xs opacity-75 max-w-xs mt-1">
                        Looking amazing! The model has been calibrated perfectly to match your current dimensions and environment lighting.
                      </p>
                      
                      {selectedColor && (
                        <div className="flex items-center gap-1.5 mt-3 text-xs bg-white/10 px-3 py-1 rounded-full">
                          <span 
                            className="w-3.5 h-3.5 rounded-full border border-white/20" 
                            style={{ backgroundColor: selectedColor.hex }}
                          />
                          <span>Color: {selectedColor.name}</span>
                        </div>
                      )}

                      <button
                        onClick={() => setArActive(false)}
                        className="btn btn-xs btn-outline btn-error mt-6 rounded-full"
                      >
                        Exit Fitting Room
                      </button>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* AR Trigger Button */}
          <button
            onClick={handleStartAR}
            disabled={arActive}
            className={`btn btn-outline border-primary/20 hover:bg-primary/5 hover:border-primary text-primary rounded-xl font-bold flex items-center justify-center gap-2 ${
              arActive ? "btn-disabled" : ""
            }`}
          >
            <Camera size={18} />
            Immersive 3D Try-On (AR)
          </button>
        </div>

        {/* Column 2: Detailed Specs & Options */}
        <div className="w-full md:w-1/2 flex flex-col justify-between">
          <div>
            {/* Header info */}
            <span className="badge badge-primary badge-sm font-bold border-none py-2.5 px-3">
              {product.category}
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold mt-2 text-base-content leading-tight">
              {product.name}
            </h3>

            {/* Rating */}
            <div className="flex items-center gap-2 mt-2">
              <div className="flex items-center gap-0.5 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={i < Math.floor(product.rating) ? "fill-yellow-400" : "opacity-30"}
                  />
                ))}
              </div>
              <span className="text-xs font-bold text-base-content/80">
                {product.rating} ({product.reviewsCount} verified reviews)
              </span>
            </div>

            {/* Price tag */}
            <div className="text-2xl md:text-3xl font-black mt-4 text-base-content">
              ${product.price.toFixed(2)}
            </div>

            {/* Description */}
            <p className="text-sm opacity-70 mt-4 leading-relaxed">
              {product.description}
            </p>

            {/* Custom Interactive Color Swatches */}
            {product.colors && product.colors.length > 0 && (
              <div className="mt-6">
                <span className="text-xs font-bold uppercase tracking-wider opacity-60">
                  Select Accent Color:
                </span>
                <div className="flex gap-2.5 mt-2">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color)}
                      className={`relative flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-200 hover:scale-110 ${
                        selectedColor?.name === color.name
                          ? "border-primary scale-110 shadow-md ring-2 ring-primary/20"
                          : "border-base-content/20"
                      }`}
                      title={color.name}
                      style={{ backgroundColor: color.hex }}
                    >
                      {selectedColor?.name === color.name && (
                        <Check 
                          size={14} 
                          className={color.hex === "#f1f5f9" || color.hex === "#f8fafc" ? "text-black" : "text-white"} 
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selector */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mt-5">
                <span className="text-xs font-bold uppercase tracking-wider opacity-60">
                  Select Size/Format:
                </span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`btn btn-xs sm:btn-sm rounded-lg transition-colors ${
                        selectedSize === size
                          ? "btn-primary font-bold shadow-md shadow-primary/20"
                          : "btn-outline border-base-content/10 bg-base-100 hover:bg-base-200"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Tech Specs Collapsible */}
            {product.specs && Object.keys(product.specs).length > 0 && (
              <div className="mt-6 p-4 rounded-xl bg-base-200/50 border border-base-content/5">
                <h4 className="text-xs font-bold uppercase tracking-wider opacity-60 mb-2.5">
                  Technical Specifications:
                </h4>
                <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs">
                  {Object.entries(product.specs).map(([key, value]) => (
                    <div key={key} className="flex flex-col border-b border-base-content/5 pb-1">
                      <span className="opacity-50">{key}</span>
                      <span className="font-semibold text-base-content/95">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Add to Cart Actions */}
          <div className="mt-8 pt-4 border-t border-base-content/5 flex items-center justify-between gap-4">
            {/* Quantity Adjuster */}
            <div className="flex items-center gap-1.5 border border-base-content/15 rounded-full p-1 bg-base-200/40">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="btn btn-circle btn-xs btn-ghost text-sm font-black"
                disabled={quantity <= 1}
              >
                -
              </button>
              <span className="w-8 text-center text-sm font-bold">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="btn btn-circle btn-xs btn-ghost text-sm font-black"
              >
                +
              </button>
            </div>

            {/* Confirm Add Button */}
            <button
              onClick={handleAddToCart}
              className={`btn flex-grow rounded-full font-bold shadow-md gap-2 ${
                isAdded 
                  ? "btn-success text-white shadow-success/20 animate-bounce" 
                  : "btn-primary shadow-primary/20"
              }`}
            >
              {isAdded ? (
                <>
                  <Check size={18} />
                  Added Successfully!
                </>
              ) : (
                <>
                  <ShoppingBag size={18} />
                  Add to Cart Drawer
                </>
              )}
            </button>
          </div>

          {/* Security and Trust Info */}
          <div className="flex items-center justify-center gap-1.5 opacity-40 mt-4 text-[10px] uppercase font-bold text-center">
            <ShieldCheck size={12} />
            Secure Encrypted Checkout Guaranteed By Pixel Plaza
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProductDetailsModal;
