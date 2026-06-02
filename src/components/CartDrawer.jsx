import React, { useState } from "react";
import { useShopping } from "../context/ShoppingContext";
import { X, Trash2, Tag, ArrowRight, ArrowLeft, CheckCircle2, ShieldAlert } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const CartDrawer = ({ isOpen, onClose }) => {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    getCartSubtotal,
    getDiscountAmount,
    getCartTotal,
    applyPromo,
    promoCode,
    discountPercent,
    clearCart
  } = useShopping();

  // Wizard Steps: "cart", "checkout", "success"
  const [checkoutStep, setCheckoutStep] = useState("cart");
  const [promoInput, setPromoInput] = useState("");
  const [promoMessage, setPromoMessage] = useState({ type: "", text: "" });
  
  // Checkout Form Details
  const [formData, setFormData] = useState({
    fullName: "",
    deliveryAddress: "",
    contactNumber: "",
    paymentMethod: "visa"
  });
  const [formErrors, setFormErrors] = useState({});

  if (!isOpen) return null;

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (!promoInput) return;
    const res = applyPromo(promoInput);
    if (res.success) {
      setPromoMessage({ type: "success", text: res.message });
      setPromoInput("");
    } else {
      setPromoMessage({ type: "error", text: res.message });
    }
    setTimeout(() => setPromoMessage({ type: "", text: "" }), 4000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFormErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleNextStep = () => {
    if (checkoutStep === "cart") {
      setCheckoutStep("checkout");
    } else if (checkoutStep === "checkout") {
      // Basic validation
      const errors = {};
      if (!formData.fullName.trim()) errors.fullName = "Full name is required";
      if (!formData.deliveryAddress.trim()) errors.deliveryAddress = "Delivery address is required";
      if (!formData.contactNumber.trim()) errors.contactNumber = "Contact number is required";
      
      if (Object.keys(errors).length > 0) {
        setFormErrors(errors);
        return;
      }

      setCheckoutStep("success");
    }
  };

  const handlePrevStep = () => {
    if (checkoutStep === "checkout") {
      setCheckoutStep("cart");
    }
  };

  const handleSuccessClose = () => {
    clearCart();
    setCheckoutStep("cart");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Dark Overlay backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
        onClick={checkoutStep !== "success" ? onClose : undefined}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "tween", duration: 0.3 }}
          className="w-screen max-w-md bg-base-100 border-l border-base-content/10 flex flex-col shadow-2xl relative"
        >
          {/* Header */}
          <div className="px-6 py-5 border-b border-base-content/5 flex items-center justify-between">
            <h3 className="text-lg font-bold flex items-center gap-2">
              {checkoutStep === "cart" && "Your Cyber Cart 🛒"}
              {checkoutStep === "checkout" && "Cyber Security Checkout 🔒"}
              {checkoutStep === "success" && "Order Processed! 🎉"}
            </h3>
            {checkoutStep !== "success" && (
              <button 
                onClick={onClose}
                className="btn btn-ghost btn-circle btn-sm hover:bg-base-200"
              >
                <X size={18} />
              </button>
            )}
          </div>

          {/* Drawer Body - Wizard Conditional Rendering */}
          <div className="flex-grow overflow-y-auto px-6 py-4 flex flex-col justify-between">
            
            {/* STEP 1: CART PREVIEW */}
            {checkoutStep === "cart" && (
              <div className="flex-grow flex flex-col justify-between">
                {cart.length === 0 ? (
                  <div className="text-center py-20 opacity-60 flex flex-col items-center justify-center">
                    <span className="text-4xl mb-3">🛒</span>
                    <p className="font-bold text-base">Your shopping cart is empty</p>
                    <p className="text-xs max-w-xs mt-1">Explore our futuristic plaza wings and double-click products to add them here!</p>
                    <button onClick={onClose} className="btn btn-sm btn-primary rounded-full mt-6">Continue Exploring</button>
                  </div>
                ) : (
                  <div className="flex-col flex gap-4">
                    {cart.map((item) => (
                      <div 
                        key={item.cartId} 
                        className="flex items-center gap-4 p-3 rounded-xl bg-base-200/50 border border-base-content/5 hover:border-base-content/10 transition-colors"
                      >
                        {/* Item image */}
                        <div className="h-16 w-16 rounded-lg bg-base-300 overflow-hidden flex-shrink-0">
                          <img src={item.product.image} alt={item.product.name} className="h-full w-full object-cover" />
                        </div>

                        {/* Item specifications */}
                        <div className="flex-grow min-w-0">
                          <h4 className="font-bold text-xs sm:text-sm text-base-content truncate">
                            {item.product.name}
                          </h4>
                          <div className="flex items-center gap-1.5 flex-wrap mt-0.5 text-[10px] opacity-60">
                            {item.selectedColor && (
                              <span className="flex items-center gap-0.5">
                                <span className="w-2.5 h-2.5 rounded-full border border-base-content/10" style={{ backgroundColor: item.selectedColor.hex }} />
                                {item.selectedColor.name}
                              </span>
                            )}
                            {item.selectedSize && <span>• Size: {item.selectedSize}</span>}
                          </div>
                          
                          {/* Price */}
                          <div className="font-bold text-xs mt-1 text-base-content">
                            ${item.product.price.toFixed(2)}
                          </div>
                        </div>

                        {/* Quantity actions */}
                        <div className="flex flex-col items-end justify-between h-14 gap-2">
                          <button 
                            onClick={() => removeFromCart(item.cartId)}
                            className="btn btn-ghost btn-circle btn-xs text-error hover:bg-error/10"
                            title="Remove item"
                          >
                            <Trash2 size={12} />
                          </button>
                          
                          <div className="flex items-center gap-1.5 border border-base-content/10 rounded-full px-1.5 py-0.5 bg-base-100">
                            <button 
                              onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
                              className="btn btn-ghost btn-circle btn-xs h-4 w-4 min-h-0 text-[10px] p-0"
                            >
                              -
                            </button>
                            <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
                              className="btn btn-ghost btn-circle btn-xs h-4 w-4 min-h-0 text-[10px] p-0"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Promo Code section */}
                {cart.length > 0 && (
                  <div className="mt-8 border-t border-base-content/5 pt-6">
                    <form onSubmit={handleApplyPromo} className="flex gap-2">
                      <div className="relative flex-grow">
                        <Tag size={14} className="absolute left-3 top-3 text-base-content/40" />
                        <input 
                          type="text" 
                          placeholder="Secret Vibe Coupon..." 
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value)}
                          className="input input-sm pl-8 w-full rounded-xl border-base-content/10 bg-base-200/50 focus:outline-none text-xs"
                        />
                      </div>
                      <button type="submit" className="btn btn-sm btn-primary rounded-xl font-bold">
                        Apply
                      </button>
                    </form>
                    
                    {/* Promo Response Notification */}
                    {promoMessage.text && (
                      <div className={`mt-2 text-xs font-semibold px-2 py-1 rounded-lg ${
                        promoMessage.type === "success" 
                          ? "text-success bg-success/10" 
                          : "text-error bg-error/10"
                      }`}>
                        {promoMessage.text}
                      </div>
                    )}

                    {promoCode && (
                      <div className="mt-2 flex items-center justify-between bg-primary/10 text-primary border border-primary/20 px-3 py-1.5 rounded-xl text-xs font-bold">
                        <span>Code Applied: {promoCode}</span>
                        <span>-{discountPercent}%</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* STEP 2: CHECKOUT INFO */}
            {checkoutStep === "checkout" && (
              <div className="flex-grow flex flex-col gap-4">
                <div className="p-4 rounded-xl bg-info/10 border border-info/20 text-info flex gap-2">
                  <ShieldAlert size={18} className="flex-shrink-0 mt-0.5" />
                  <p className="text-xs font-semibold">
                    Pixel Plaza Mall uses a secure zero-cost mock sandbox payment simulator. No real money will be charged.
                  </p>
                </div>

                {/* Shipping Form fields */}
                <div className="flex flex-col gap-3">
                  <div className="form-control">
                    <label className="label py-1">
                      <span className="label-text text-xs font-bold uppercase tracking-wider opacity-60">Full Name</span>
                    </label>
                    <input 
                      type="text" 
                      name="fullName"
                      placeholder="e.g. Ruwan Silva" 
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className={`input input-sm rounded-xl border-base-content/10 bg-base-200/50 focus:outline-none text-sm ${
                        formErrors.fullName ? "border-error" : ""
                      }`}
                    />
                    {formErrors.fullName && (
                      <span className="text-[10px] text-error mt-0.5 pl-1">{formErrors.fullName}</span>
                    )}
                  </div>

                  <div className="form-control">
                    <label className="label py-1">
                      <span className="label-text text-xs font-bold uppercase tracking-wider opacity-60">Delivery Address</span>
                    </label>
                    <textarea 
                      name="deliveryAddress"
                      placeholder="e.g. 120/A, Flower Road, Colombo 07" 
                      rows={2.5}
                      value={formData.deliveryAddress}
                      onChange={handleInputChange}
                      className={`textarea textarea-sm rounded-xl border-base-content/10 bg-base-200/50 focus:outline-none text-sm leading-normal resize-none ${
                        formErrors.deliveryAddress ? "border-error" : ""
                      }`}
                    />
                    {formErrors.deliveryAddress && (
                      <span className="text-[10px] text-error mt-0.5 pl-1">{formErrors.deliveryAddress}</span>
                    )}
                  </div>

                  <div className="form-control">
                    <label className="label py-1">
                      <span className="label-text text-xs font-bold uppercase tracking-wider opacity-60">Contact Number</span>
                    </label>
                    <input 
                      type="tel" 
                      name="contactNumber"
                      placeholder="e.g. +94 77 123 4567" 
                      value={formData.contactNumber}
                      onChange={handleInputChange}
                      className={`input input-sm rounded-xl border-base-content/10 bg-base-200/50 focus:outline-none text-sm ${
                        formErrors.contactNumber ? "border-error" : ""
                      }`}
                    />
                    {formErrors.contactNumber && (
                      <span className="text-[10px] text-error mt-0.5 pl-1">{formErrors.contactNumber}</span>
                    )}
                  </div>

                  {/* Payment selection */}
                  <div className="form-control mt-2">
                    <label className="label py-1">
                      <span className="label-text text-xs font-bold uppercase tracking-wider opacity-60">Simulated Payment Method</span>
                    </label>
                    <div className="grid grid-cols-2 gap-2 mt-1">
                      <button
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, paymentMethod: "visa" }))}
                        className={`btn btn-sm rounded-xl text-xs gap-1.5 ${
                          formData.paymentMethod === "visa" 
                            ? "btn-primary font-bold" 
                            : "btn-outline border-base-content/10 bg-base-100"
                        }`}
                      >
                        💳 Visa / Master
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, paymentMethod: "cod" }))}
                        className={`btn btn-sm rounded-xl text-xs gap-1.5 ${
                          formData.paymentMethod === "cod" 
                            ? "btn-primary font-bold" 
                            : "btn-outline border-base-content/10 bg-base-100"
                        }`}
                      >
                        🚚 Cash on Delivery
                      </button>
                    </div>
                  </div>
                </div>

                {/* Back button */}
                <button 
                  onClick={handlePrevStep}
                  className="btn btn-sm btn-ghost hover:bg-base-200 text-xs font-semibold flex items-center justify-center gap-1.5 mt-4 self-start rounded-xl"
                >
                  <ArrowLeft size={14} />
                  Back to Review
                </button>
              </div>
            )}

            {/* STEP 3: SUCCESS BLOCK */}
            {checkoutStep === "success" && (
              <div className="flex-grow flex flex-col items-center justify-center text-center py-10">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", duration: 0.5 }}
                >
                  <CheckCircle2 size={64} className="text-success fill-success/10 animate-pulse mb-4" />
                </motion.div>
                
                <h4 className="font-extrabold text-xl tracking-tight text-base-content">
                  Invoice Paid Successfully!
                </h4>
                <p className="text-xs opacity-60 mt-1 max-w-xs">
                  Your simulated purchase at **Pixel Plaza** was recorded. Thank you for utilizing our premium shopping mall system interface.
                </p>

                {/* Receipt Details Box */}
                <div className="w-full mt-6 p-4 rounded-2xl bg-base-200/50 border border-base-content/5 text-left text-xs">
                  <h5 className="font-bold border-b border-base-content/5 pb-2 mb-2 uppercase opacity-45">Purchase Details</h5>
                  <div className="flex flex-col gap-1.5">
                    <div className="flex justify-between"><span className="opacity-60">Deliver to:</span><span className="font-semibold">{formData.fullName}</span></div>
                    <div className="flex justify-between"><span className="opacity-60">Contact:</span><span className="font-mono">{formData.contactNumber}</span></div>
                    <div className="flex justify-between"><span className="opacity-60">Method:</span><span className="font-bold uppercase">{formData.paymentMethod === "visa" ? "Visa Sandbox" : "Cash on Delivery"}</span></div>
                    <div className="flex justify-between border-t border-base-content/5 pt-2 mt-2 font-bold text-sm">
                      <span>Total Invoice:</span>
                      <span className="text-primary">${getCartTotal().toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={handleSuccessClose} 
                  className="btn btn-primary rounded-full mt-8 w-full"
                >
                  Return to Mall Catalog
                </button>
              </div>
            )}
            
          </div>

          {/* Checkout Footer Total Calculations */}
          {cart.length > 0 && checkoutStep !== "success" && (
            <div className="border-t border-base-content/5 px-6 py-5 bg-base-200/40">
              <div className="flex flex-col gap-1.5 text-sm mb-4">
                <div className="flex justify-between text-base-content/60">
                  <span>Subtotal Amount</span>
                  <span>${getCartSubtotal().toFixed(2)}</span>
                </div>
                
                {discountPercent > 0 && (
                  <div className="flex justify-between text-primary font-semibold">
                    <span>Vibe Secret Discount (-{discountPercent}%)</span>
                    <span>-${getDiscountAmount().toFixed(2)}</span>
                  </div>
                )}
                
                <div className="flex justify-between text-base-content/60">
                  <span>Secure Local Shipping</span>
                  <span className="text-success font-semibold">FREE</span>
                </div>
                
                <div className="flex justify-between text-base font-extrabold text-base-content border-t border-base-content/5 pt-2 mt-1">
                  <span>Total Amount</span>
                  <span className="text-lg text-primary">${getCartTotal().toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={handleNextStep}
                className="btn btn-primary w-full rounded-full font-bold shadow-md shadow-primary/20 gap-2"
              >
                {checkoutStep === "cart" ? (
                  <>
                    Proceed to Payment Info
                    <ArrowRight size={16} />
                  </>
                ) : (
                  <>
                    Confirm Sandbox Purchase
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </div>
          )}

        </motion.div>
      </div>
    </div>
  );
};

export default CartDrawer;
