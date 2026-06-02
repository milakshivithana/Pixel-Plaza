import React, { createContext, useContext, useState, useEffect } from "react";

const ShoppingContext = createContext();

export const ShoppingProvider = ({ children }) => {
  // Theme Management
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("pixel-plaza-theme");
    return savedTheme || "dark";
  });

  // State
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("pixel-plaza-cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [activeWing, setActiveWing] = useState(null);
  const [activeMood, setActiveMood] = useState(null);
  const [activeProductModal, setActiveProductModal] = useState(null);
  const [promoCode, setPromoCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);

  // Sync theme with DOM and localStorage
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    localStorage.setItem("pixel-plaza-theme", theme);
  }, [theme]);

  // Sync cart with localStorage
  useEffect(() => {
    localStorage.setItem("pixel-plaza-cart", JSON.stringify(cart));
  }, [cart]);

  // Theme Toggle
  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  // Cart Functions
  const addToCart = (product, color, size, quantity = 1) => {
    // Unique ID based on product, color, and size
    const cartId = `${product.id}-${color?.name || "default"}-${size || "default"}`;
    
    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex((item) => item.cartId === cartId);
      
      if (existingItemIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingItemIndex].quantity += quantity;
        return newCart;
      } else {
        return [...prevCart, {
          cartId,
          product,
          selectedColor: color || (product.colors && product.colors[0]) || null,
          selectedSize: size || (product.sizes && product.sizes[0]) || null,
          quantity
        }];
      }
    });
  };

  const removeFromCart = (cartId) => {
    setCart((prevCart) => prevCart.filter((item) => item.cartId !== cartId));
  };

  const updateQuantity = (cartId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(cartId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) => (item.cartId === cartId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
    setPromoCode("");
    setDiscountPercent(0);
  };

  const getCartCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const getCartSubtotal = () => {
    return cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  };

  const applyPromo = (code) => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === "PIXELFUTURE15") {
      setPromoCode(cleanCode);
      setDiscountPercent(15);
      return { success: true, message: "Secret code accepted! 15% discount applied." };
    }
    return { success: false, message: "Invalid promotional code." };
  };

  const getDiscountAmount = () => {
    return (getCartSubtotal() * discountPercent) / 100;
  };

  const getCartTotal = () => {
    return getCartSubtotal() - getDiscountAmount();
  };

  return (
    <ShoppingContext.Provider
      value={{
        theme,
        toggleTheme,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartCount,
        getCartSubtotal,
        applyPromo,
        promoCode,
        discountPercent,
        getDiscountAmount,
        getCartTotal,
        searchQuery,
        setSearchQuery,
        activeWing,
        setActiveWing,
        activeMood,
        setActiveMood,
        activeProductModal,
        setActiveProductModal
      }}
    >
      {children}
    </ShoppingContext.Provider>
  );
};

export const useShopping = () => {
  const context = useContext(ShoppingContext);
  if (!context) {
    throw new Error("useShopping must be used within a ShoppingProvider");
  }
  return context;
};
