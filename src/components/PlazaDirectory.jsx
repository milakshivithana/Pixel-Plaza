import React from "react";
import { useShopping } from "../context/ShoppingContext";
import { WINGS, PRODUCTS } from "../data/mockData";
import * as Icons from "lucide-react";

const PlazaDirectory = () => {
  const { activeWing, setActiveWing, setActiveMood } = useShopping();

  // Helper to resolve dynamic Lucide icons
  const renderIcon = (iconName, colorClass) => {
    const IconComponent = Icons[iconName] || Icons.Store;
    return <IconComponent className={colorClass} size={24} />;
  };

  const getProductCount = (wingId) => {
    return PRODUCTS.filter((p) => p.wing === wingId).length;
  };

  const handleWingClick = (wingId) => {
    setActiveMood(null); // Reset mood when choosing wing
    if (activeWing === wingId) {
      setActiveWing(null); // Toggle off if clicked again
    } else {
      setActiveWing(wingId);
      // Smooth scroll to catalog
      const catalogEl = document.getElementById("catalog-section");
      if (catalogEl) {
        catalogEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <section className="py-6 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-base-content via-base-content/80 to-base-content/50 bg-clip-text text-transparent">
          Explore the Plaza Wings
        </h2>
        <p className="mt-2 text-sm opacity-60 max-w-lg mx-auto">
          Navigate through our custom engineered department levels designed to deliver immersive digital discovery.
        </p>
      </div>

      {/* Directory Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {WINGS.map((wing) => {
          const isActive = activeWing === wing.id;
          const count = getProductCount(wing.id);
          
          // Accent dynamic styles mapping
          let borderStyle = "hover:border-primary/40";
          let badgeStyle = "badge-neutral";
          let iconColor = "text-primary";
          let activeBg = "border-primary shadow-primary/10 ring-1 ring-primary/20";
          
          if (wing.accent === "secondary") {
            borderStyle = "hover:border-secondary/40";
            badgeStyle = "badge-secondary";
            iconColor = "text-secondary";
            activeBg = "border-secondary shadow-secondary/10 ring-1 ring-secondary/20";
          } else if (wing.accent === "accent") {
            borderStyle = "hover:border-accent/40";
            badgeStyle = "badge-accent";
            iconColor = "text-accent";
            activeBg = "border-accent shadow-accent/10 ring-1 ring-accent/20";
          } else if (wing.accent === "info") {
            borderStyle = "hover:border-info/40";
            badgeStyle = "badge-info text-white";
            iconColor = "text-info";
            activeBg = "border-info shadow-info/10 ring-1 ring-info/20";
          }

          return (
            <div
              key={wing.id}
              onClick={() => handleWingClick(wing.id)}
              className={`group relative overflow-hidden rounded-2xl border bg-base-200/40 backdrop-blur-sm p-5 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                isActive 
                  ? `${activeBg} border-2`
                  : `border-base-content/10 ${borderStyle}`
              }`}
            >
              {/* Background Glow on Hover */}
              <div className="absolute -right-16 -top-16 -z-10 h-32 w-32 rounded-full bg-gradient-to-tr from-primary/10 to-secondary/10 blur-2xl group-hover:scale-150 transition-transform duration-500" />

              {/* Wing Image Mini Banner */}
              <div className="relative h-28 w-full rounded-xl overflow-hidden mb-4">
                <img
                  src={wing.banner}
                  alt={wing.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/10" />
                
                {/* Dynamic Icon */}
                <div className="absolute bottom-3 left-3 flex h-9 w-9 items-center justify-center rounded-lg bg-black/60 backdrop-blur-md border border-white/10 shadow-md">
                  {renderIcon(wing.icon, iconColor)}
                </div>

                <div className="absolute top-3 right-3">
                  <span className={`badge badge-sm font-bold border-none px-2.5 py-2 ${badgeStyle}`}>
                    {count} items
                  </span>
                </div>
              </div>

              {/* Info Details */}
              <div className="flex flex-col justify-between h-20">
                <div>
                  <h3 className="font-bold text-base group-hover:text-primary transition-colors flex items-center gap-1.5">
                    {wing.name}
                  </h3>
                  <span className="text-[10px] uppercase font-semibold opacity-50 tracking-wider">
                    {wing.floor}
                  </span>
                </div>
                <p className="text-xs opacity-60 line-clamp-2 mt-1">
                  {wing.vibe}
                </p>
              </div>

              {/* Selection Indicator bar */}
              <div className={`absolute bottom-0 left-0 right-0 h-1 transition-all duration-300 ${
                isActive 
                  ? "bg-gradient-to-r from-primary to-secondary scale-x-100" 
                  : "bg-transparent scale-x-0 group-hover:scale-x-50"
              }`} />
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default PlazaDirectory;
