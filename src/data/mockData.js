// Rich Mock Database for Pixel Plaza Shopping Mall System

export const WINGS = [
  {
    id: "cyber-tech",
    name: "Cyber Tech Wing",
    floor: "Floor 1 - North Wing",
    vibe: "High-octane neon electronics and future-proof gadgets.",
    accent: "primary",
    icon: "Cpu",
    banner: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "glamour-fashion",
    name: "Glamour & Fashion Floor",
    floor: "Floor 2 - South Wing",
    vibe: "Contemporary street wear, premium accessories, and cyber-chic aesthetics.",
    accent: "secondary",
    icon: "Shirt",
    banner: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "food-oasis",
    name: "Food Oasis & Cafe",
    floor: "Floor 1 - Promenade",
    vibe: "Artisanal coffee, gourmet snacks, and futuristic bubble tea mixtures.",
    accent: "accent",
    icon: "Coffee",
    banner: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: "book-hobby",
    name: "Book & Hobby Corner",
    floor: "Floor 3 - Skylight Attic",
    vibe: "Mind-bending novels, intricate board games, and relaxing hobby sets.",
    accent: "info",
    icon: "BookOpen",
    banner: "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?q=80&w=1200&auto=format&fit=crop"
  }
];

export const MOODS = [
  {
    id: "gaming-night",
    name: "Neon Gaming Night 🎮",
    description: "Gear up for absolute competitive immersion and RGB glory.",
    tags: ["rgb", "gaming", "performance", "sound"]
  },
  {
    id: "cozy-study",
    name: "Cozy Coffee & Study Vibe ☕",
    description: "Calm, focused, aesthetic equipment for long writing sessions.",
    tags: ["focus", "ambient", "minimalist", "comfort"]
  },
  {
    id: "active-hustle",
    name: "Peak Active Hustle ⚡",
    description: "High-performance tech and activewear for pushing your limits.",
    tags: ["energy", "outdoor", "fitness", "waterproof"]
  },
  {
    id: "weekend-escape",
    name: "Unwind Weekend Escape 🍕",
    description: "Relax, snack, play board games, and wear comfortable lounge clothes.",
    tags: ["cozy", "relax", "social", "delicious"]
  }
];

export const PRODUCTS = [
  // CYBER TECH WING
  {
    id: "tech-1",
    name: "Aether Pro ANC Headphones",
    price: 189.99,
    rating: 4.8,
    reviewsCount: 342,
    wing: "cyber-tech",
    category: "Audio",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600&auto=format&fit=crop",
    description: "Immerse yourself in pure auditory bliss. Features Hybrid Active Noise Cancellation, custom-tuned high-fidelity 40mm drivers, and an expansive 45-hour battery life. Designed with a soft-touch matte finish and luxurious memory foam ear cushions.",
    tags: ["focus", "minimalist", "sound", "comfort", "gaming"],
    colors: [
      { name: "Obsidian Black", hex: "#1e293b" },
      { name: "Cyber White", hex: "#f1f5f9" },
      { name: "Neon Violet", hex: "#8b5cf6" }
    ],
    sizes: ["Standard Fit"],
    specs: {
      "Battery Life": "45 Hours (ANC On)",
      "Driver Unit": "40mm Dynamic Neodymium",
      "Connectivity": "Bluetooth 5.3 & 3.5mm Aux",
      "Weight": "260g"
    }
  },
  {
    id: "tech-2",
    name: "Viper RGB Mechanical Keyboard",
    price: 129.99,
    rating: 4.9,
    reviewsCount: 198,
    wing: "cyber-tech",
    category: "Peripherals",
    image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?q=80&w=600&auto=format&fit=crop",
    description: "Engineered for speed, built for battle. 75% compact hot-swappable layout equipped with pre-lubed linear red switches, double-shot PBT keycaps, and customizable per-key dynamic South-Facing RGB backlighting.",
    tags: ["rgb", "gaming", "performance"],
    colors: [
      { name: "Cyberpunk Glow", hex: "#ec4899" },
      { name: "Monochrome Black", hex: "#0b0f19" }
    ],
    sizes: ["75% Layout", "Full Size (100%)"],
    specs: {
      "Switch Type": "Viper Linear Red (Pre-Lubed)",
      "Keycaps": "Double-Shot PBT Cherry Profile",
      "Hot-swap Support": "3-pin/5-pin compatible",
      "Polling Rate": "1000Hz Ultra-fast"
    }
  },
  {
    id: "tech-3",
    name: "Quantum Orbit Gaming Mouse",
    price: 79.99,
    rating: 4.7,
    reviewsCount: 114,
    wing: "cyber-tech",
    category: "Peripherals",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?q=80&w=600&auto=format&fit=crop",
    description: "An ultralight 58g gaming mouse that feels like an extension of your hand. Sporting a 26K DPI optical sensor, optical switches rated for 90 million clicks, and zero-latency wireless connectivity.",
    tags: ["gaming", "performance", "rgb"],
    colors: [
      { name: "Ghost White", hex: "#f8fafc" },
      { name: "Stealth Black", hex: "#0f172a" }
    ],
    sizes: ["Right-Handed Ergonomic"],
    specs: {
      "Sensor": "Quantum Core 26K Optical",
      "Weight": "58 grams (extremely light)",
      "Battery Life": "Up to 80 hours",
      "Acceleration": "50G max acceleration"
    }
  },
  {
    id: "tech-4",
    name: "Aurora Ambient Neon Lightbars",
    price: 49.99,
    rating: 4.6,
    reviewsCount: 88,
    wing: "cyber-tech",
    category: "Lifestyle Tech",
    image: "https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=600&auto=format&fit=crop",
    description: "Transform your workspace or gaming desk. Twin smart lightbars that sync with screen action, music, or game audio. Features 16 million colors, robust pre-programmed lighting scenes, and full smart assistant integration.",
    tags: ["rgb", "ambient", "minimalist"],
    colors: [
      { name: "RGB Multi-color", hex: "#a78bfa" }
    ],
    sizes: ["Twin Pack (15-inch bars)"],
    specs: {
      "Color Options": "16.8 Million Colors",
      "Control Method": "App, Remote, or Sound Sync",
      "Power Source": "USB-C Powered (5V 2A)",
      "Lifespan": "30,000 Hours"
    }
  },

  // GLAMOUR & FASHION FLOOR
  {
    id: "fashion-1",
    name: "AeroWeave Cyber Street Hoodie",
    price: 85.00,
    rating: 4.8,
    reviewsCount: 154,
    wing: "glamour-fashion",
    category: "Apparel",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop",
    description: "Premium techwear hoodie constructed from advanced weather-resistant material. Boasts magnetic quick-release hood adjustments, an oversized ergonomic kangaroo pouch, sleek water-repellent zippers, and a subtle glowing reflective logo print.",
    tags: ["cozy", "minimalist", "comfort", "outdoor"],
    colors: [
      { name: "Tech Charcoal", hex: "#334155" },
      { name: "Core Black", hex: "#020617" },
      { name: "Neon Emerald", hex: "#10b981" }
    ],
    sizes: ["S", "M", "L", "XL"],
    specs: {
      "Material": "80% Double-Knit Cotton, 20% Technical Poly",
      "Fabric Weight": "420 GSM (Heavyweight)",
      "Pockets": "4 Pocket Utility Configuration",
      "Care Instructions": "Machine wash cold, air dry"
    }
  },
  {
    id: "fashion-2",
    name: "Helios Hydro-Sport Sneakers",
    price: 145.00,
    rating: 4.9,
    reviewsCount: 228,
    wing: "glamour-fashion",
    category: "Footwear",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop",
    description: "Engineered with energy-returning nitrogen-infused foam midsoles and high-grip rubber outsoles. The breathable upper is fully water-resistant, keeping your feet ventilated and dry through runs, training, or city downpours.",
    tags: ["energy", "outdoor", "fitness", "waterproof"],
    colors: [
      { name: "Solar Crimson", hex: "#ef4444" },
      { name: "Midnight Teal", hex: "#0f766e" },
      { name: "Urban Platinum", hex: "#cbd5e1" }
    ],
    sizes: ["US 8", "US 9", "US 10", "US 11", "US 12"],
    specs: {
      "Midsole": "Helios Energy Foam Cushioning",
      "Outsole": "Vibram Mega-grip Trail Compound",
      "Waterproofing": "HydroShield Nanotech Membrane",
      "Weight": "290g per shoe"
    }
  },
  {
    id: "fashion-3",
    name: "Solstice Polarized Sunglasses",
    price: 55.00,
    rating: 4.5,
    reviewsCount: 92,
    wing: "glamour-fashion",
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=600&auto=format&fit=crop",
    description: "Sleek, lightweight frames made of military-grade TR90 polymer. Featuring advanced multi-layered TAC polarized lenses that offer 100% UV400 protection, reduce harsh glare, and dramatically increase visual contrast.",
    tags: ["minimalist", "outdoor", "fitness"],
    colors: [
      { name: "Tortoise Shell / Bronze", hex: "#b45309" },
      { name: "Stealth Matte Black", hex: "#1e293b" }
    ],
    sizes: ["Standard One Size"],
    specs: {
      "Frame Material": "TR90 Flexible Swiss Polymer",
      "Lens Tech": "TAC Multi-Layer HD Polarized",
      "UV Rating": "100% UVA/UVB Protection",
      "Width": "142mm Frame Width"
    }
  },

  // FOOD OASIS & CAFE
  {
    id: "food-1",
    name: "Artisanal Velvet Cold Brew (Pack)",
    price: 24.99,
    rating: 4.9,
    reviewsCount: 177,
    wing: "food-oasis",
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=600&auto=format&fit=crop",
    description: "A premium 6-pack of our signature house cold brew. Made from single-origin organic Ethiopian beans, slow-steeped for 20 hours in filtered mountain water. Infused with nitrogen for an ultra-creamy velvet pour and chocolaty finish.",
    tags: ["cozy", "focus", "delicious"],
    colors: [
      { name: "Nitro Original", hex: "#3b2314" }
    ],
    sizes: ["6 x 330ml Bottles"],
    specs: {
      "Roast Level": "Medium Roast, Chocolaty & Citrus Notes",
      "Ingredients": "Filtered Cold Water, Organic Ethiopian Coffee",
      "Caffeine Content": "180mg per bottle",
      "Shelf Life": "Keep refrigerated, consume within 30 days"
    }
  },
  {
    id: "food-2",
    name: "Matcha Sakura Matcha Latte Powder",
    price: 18.50,
    rating: 4.8,
    reviewsCount: 65,
    wing: "food-oasis",
    category: "Matcha",
    image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?q=80&w=600&auto=format&fit=crop",
    description: "Pure ceremonial grade Uji Matcha blended delicately with natural organic cherry blossom extracts. Perfect for lattes, baking, or whisks. Offers a rich umami taste with subtle floral, sweet backnotes.",
    tags: ["cozy", "minimalist", "relax", "delicious"],
    colors: [
      { name: "Vivid Green Powder", hex: "#84cc16" }
    ],
    sizes: ["100g Tin (approx. 40 servings)"],
    specs: {
      "Grade": "Ceremonial Uji Matcha (First Harvest)",
      "Origin": "Kyoto, Japan",
      "Sugar Content": "Zero added sugars",
      "Best Used For": "Hot Matcha Lattes, Iced Lattes"
    }
  },
  {
    id: "food-3",
    name: "Cyber-Bite High-Protein Cookies",
    price: 14.99,
    rating: 4.6,
    reviewsCount: 148,
    wing: "food-oasis",
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=600&auto=format&fit=crop",
    description: "The ultimate cheat code snack. 12 soft-baked double chocolate cookies packed with 15g of premium whey protein isolate, 6g of fiber, and absolutely zero sugar. Keeps you full and energized without the sugar crash.",
    tags: ["energy", "fitness", "delicious", "weekend-escape"],
    colors: [
      { name: "Double Chocolate Chip", hex: "#451a03" },
      { name: "Peanut Butter Blast", hex: "#ca8a04" }
    ],
    sizes: ["Box of 12 Cookies"],
    specs: {
      "Protein": "15g per cookie",
      "Net Carbs": "Only 3g net carbs",
      "Allergens": "Contains milk, soy, and peanuts",
      "Gluten Status": "Gluten-Free certified"
    }
  },

  // BOOK & HOBBY CORNER
  {
    id: "book-1",
    name: "Architects of the Neon Void",
    price: 19.99,
    rating: 4.8,
    reviewsCount: 204,
    wing: "book-hobby",
    category: "Books",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=600&auto=format&fit=crop",
    description: "The award-winning cyberpunk science fiction masterpiece. Follow a renegade data-architect fighting to protect the last remnants of human consciousness stored within a massive decentralized digital nebula. Beautifully bound hardcover.",
    tags: ["cozy", "focus", "relax"],
    colors: [
      { name: "Hardcover First Edition", hex: "#6366f1" }
    ],
    sizes: ["Hardcover Book"],
    specs: {
      "Author": "K. V. Gibson",
      "Pages": "488 Pages",
      "Publisher": "Pixel Press & Void Co.",
      "Release Date": "November 2025"
    }
  },
  {
    id: "book-2",
    name: "Neon Citadel: Cooperative Board Game",
    price: 59.99,
    rating: 4.9,
    reviewsCount: 74,
    wing: "book-hobby",
    category: "Games",
    image: "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?q=80&w=600&auto=format&fit=crop",
    description: "An immersive cooperative tabletop board game for 1-4 players. Work together as cyberpunk operatives to breach high-security servers, outsmart AI system-guards, and escape before critical trace levels reach maximum. Setup takes 5 minutes.",
    tags: ["gaming", "social", "weekend-escape"],
    colors: [
      { name: "Standard Board Edition", hex: "#db2777" }
    ],
    sizes: ["Standard Box (Includes 40 Minis & Cards)"],
    specs: {
      "Players": "1 - 4 Players",
      "Game Time": "45 - 90 Minutes per run",
      "Recommended Age": "14+",
      "Difficulty": "Medium-High Strategy"
    }
  },
  {
    id: "book-3",
    name: "Pixel-Art DIY Miniature Room Kit",
    price: 34.99,
    rating: 4.7,
    reviewsCount: 55,
    wing: "book-hobby",
    category: "Hobbies",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=600&auto=format&fit=crop",
    description: "Build your own cozy, modern glassmorphic study room in miniature 1:24 scale. This premium DIY craft kit comes with detailed wood, fabric, paper pieces, micro LED lights, and glue. Requires patience and brings immense peace.",
    tags: ["minimalist", "cozy", "relax"],
    colors: [
      { name: "Cozy Study Room Model", hex: "#e2e8f0" }
    ],
    sizes: ["1:24 Scale DIY Kit"],
    specs: {
      "Assembly Time": "Approx. 10-15 Hours",
      "Dimensions": "15cm x 15cm x 12cm assembled",
      "Included Items": "All parts, LED Battery Box, Glue, Tweezers",
      "Difficulty Level": "Intermediate"
    }
  }
];

export const MOCK_CHATS = {
  greetings: [
    "Ayu-bowan! 🙏 Welcome to Pixel Plaza. I am **PixelBot**, your personal intelligent shopping assistant!",
    "Hello there! 🌟 Let me know what kind of shopping adventure you are looking for today. I can help you find products, check specs, or suggest promo codes!",
    "Looking for the perfect vibe? Try using my custom **Mood Finder** to match products with your feelings!"
  ],
  responses: [
    {
      keywords: ["hi", "hello", "hey", "ayubowan", "suwada", "hola"],
      reply: "Hello! Always a pleasure to see you. What kind of items can I search for you? We have Cyber Tech, Fashion, Snacks/Drinks, and Hobbies!"
    },
    {
      keywords: ["tech", "cyber", "gadget", "headphone", "keyboard", "mouse", "electronic", "led", "rgb"],
      reply: "Excellent taste! Our **Cyber Tech Wing** on Floor 1 is currently showcasing the bestselling **Aether Pro ANC Headphones** ($189.99) and the hot-swappable **Viper RGB Mechanical Keyboard** ($129.99). Try searching or filtering under the tech department for full specs!"
    },
    {
      keywords: ["fashion", "hoodie", "sneaker", "shoe", "clothe", "sunglasses", "wear", "techwear"],
      reply: "Looking stylish! 🕶️ Head over to the **Glamour & Fashion Floor** (Floor 2). Our premium **AeroWeave Cyber Street Hoodie** ($85.00) and water-resistant **Helios Hydro-Sport Sneakers** ($145.00) are running hot. Standard sizes are available!"
    },
    {
      keywords: ["snack", "food", "drink", "coffee", "latte", "matcha", "protein", "cookie", "cafe"],
      reply: "Craving a boost? ☕ The **Food Oasis & Cafe** has single-origin **Artisanal Velvet Cold Brew** and ceremonial Japanese **Sakura Matcha Powder**. Perfect for relaxing while shopping!"
    },
    {
      keywords: ["book", "game", "novel", "miniature", "diy", "hobby", "tabletop"],
      reply: "Quiet time! 📚 Climb up to the **Book & Hobby Corner** under the Skylight Attic. We highly recommend the sci-fi hit **'Architects of the Neon Void'** ($19.99) or the cooperative **Neon Citadel** board game!"
    },
    {
      keywords: ["promo", "discount", "code", "coupon", "deal", "offer"],
      reply: "Ah, a savvy shopper! 💸 Use the secret promo code **'PIXELFUTURE15'** at checkout to receive an instant **15% discount** on your entire cart!"
    },
    {
      keywords: ["help", "what", "how", "search", "mood"],
      reply: "I am ready to help! You can:\n1. Click on **Wings** to filter departments.\n2. Choose a **Vibe/Mood** in the Catalog to discover tailored product kits.\n3. Add products to your **Cart Drawer** and run the interactive checkout checkout wizard."
    }
  ],
  defaultReply: "I see! That sounds fascinating. Try typing terms like **'tech'**, **'fashion'**, **'promo'**, or **'coffee'** to get specific suggestions, or explore our interactive wings and Mood filters!"
};
