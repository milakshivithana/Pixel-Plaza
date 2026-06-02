import React, { useState, useEffect, useRef } from "react";
import { useShopping } from "../context/ShoppingContext";
import { MessageSquareCode, X, Send, Sparkles } from "lucide-react";
import { MOCK_CHATS } from "../data/mockData";
import { motion, AnimatePresence } from "framer-motion";

const PixelBot = () => {
  const { setActiveWing, setActiveMood, setSearchQuery } = useShopping();
  
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  
  const chatEndRef = useRef(null);

  // Initialize with a welcome greeting
  useEffect(() => {
    const randomWelcome = MOCK_CHATS.greetings[0]; // Standard Ayubowan greeting
    setMessages([
      { id: "msg-1", sender: "bot", text: randomWelcome, timestamp: new Date() }
    ]);
  }, []);

  // Scroll to bottom of chat whenever messages list updates
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const handleSendMessage = (text) => {
    if (!text.trim()) return;

    // Add user message
    const userMsgId = `msg-user-${Date.now()}`;
    const newMessages = [
      ...messages,
      { id: userMsgId, sender: "user", text, timestamp: new Date() }
    ];
    setMessages(newMessages);
    setInputVal("");
    setIsTyping(true);

    // Dynamic Keyword matching trigger
    setTimeout(() => {
      let matchedReply = "";
      const lowerText = text.toLowerCase();

      // Special interaction: check if user is asking bot to filter wings or moods
      if (lowerText.includes("gaming") || lowerText.includes("gamer")) {
        setActiveMood("gaming-night");
        matchedReply = "Understood! 🎮 I have instantly configured your shopping showcase to the **Neon Gaming Night** vibe set. Check out the catalog behind this window!";
      } else if (lowerText.includes("study") || lowerText.includes("cozy") || lowerText.includes("coffee")) {
        setActiveMood("cozy-study");
        matchedReply = "Absolutely. ☕ I have filtered the catalog to showcase the quiet, aesthetic **Cozy Coffee & Study** set. Happy reading and writing!";
      } else if (lowerText.includes("active") || lowerText.includes("workout") || lowerText.includes("fitness")) {
        setActiveMood("active-hustle");
        matchedReply = "Energy boost incoming! ⚡ Your catalog is now set to **Peak Active Hustle** for dynamic training gear.";
      } else {
        // Standard keyword match loop
        for (const res of MOCK_CHATS.responses) {
          const matched = res.keywords.some((keyword) => lowerText.includes(keyword));
          if (matched) {
            matchedReply = res.reply;
            break;
          }
        }
      }

      if (!matchedReply) {
        matchedReply = MOCK_CHATS.defaultReply;
      }

      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: `msg-bot-${Date.now()}`, sender: "bot", text: matchedReply, timestamp: new Date() }
      ]);
    }, 1200); // Realistic 1.2s delay for simulated typing indicator
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSendMessage(inputVal);
  };

  const handleQuickReply = (text) => {
    handleSendMessage(text);
  };

  const quickReplies = [
    { text: "Got any discount codes? 💸" },
    { text: "Recommend tech gadgets! 🎧" },
    { text: "Filter to Gaming Night vibe 🎮" },
    { text: "Show me food & coffee options ☕" }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      
      {/* Floating Chat Panel Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 30 }}
            transition={{ duration: 0.25 }}
            className="w-80 sm:w-96 h-[500px] rounded-3xl bg-base-100 border border-base-content/10 shadow-2xl flex flex-col justify-between overflow-hidden mb-4"
          >
            {/* Chat Header */}
            <div className="px-5 py-4 border-b border-base-content/5 bg-gradient-to-r from-primary to-secondary text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="bg-white/20 p-1.5 rounded-lg backdrop-blur-md">
                  <Sparkles size={16} className="text-yellow-300 animate-pulse" />
                </div>
                <div>
                  <h4 className="font-bold text-sm">Pixel Plaza Assistant</h4>
                  <span className="text-[10px] opacity-75 font-semibold">PixelBot Online</span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="btn btn-ghost btn-circle btn-xs text-white hover:bg-white/10"
              >
                <X size={16} />
              </button>
            </div>

            {/* Chat Stream Area */}
            <div className="flex-grow overflow-y-auto px-4 py-4 space-y-4">
              {messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`chat ${msg.sender === "bot" ? "chat-start" : "chat-end"}`}
                >
                  <div className="chat-image avatar">
                    <div className="w-8 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white text-[10px] font-bold">
                      {msg.sender === "bot" ? "PB" : "ME"}
                    </div>
                  </div>
                  <div className={`chat-bubble text-xs leading-relaxed max-w-[80%] rounded-2xl ${
                    msg.sender === "bot" 
                      ? "bg-base-200 text-base-content" 
                      : "bg-primary text-white font-medium"
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Bouncing Dots typing indicator */}
              {isTyping && (
                <div className="chat chat-start">
                  <div className="chat-image avatar">
                    <div className="w-8 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white text-[10px] font-bold">
                      PB
                    </div>
                  </div>
                  <div className="chat-bubble bg-base-200 text-base-content text-xs rounded-2xl px-4 py-2.5 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-base-content/40 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 bg-base-content/40 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 bg-base-content/40 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Suggestions list */}
            {messages.length < 5 && !isTyping && (
              <div className="px-4 py-2 border-t border-base-content/5 bg-base-200/20 flex flex-wrap gap-1.5">
                {quickReplies.map((qr, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleQuickReply(qr.text)}
                    className="text-[10px] font-semibold bg-base-200 hover:bg-primary hover:text-white transition-colors px-2 py-1 rounded-full border border-base-content/5 text-base-content/85"
                  >
                    {qr.text}
                  </button>
                ))}
              </div>
            )}

            {/* Input Form Box */}
            <form onSubmit={handleSubmit} className="p-3 border-t border-base-content/5 flex gap-2 bg-base-100">
              <input 
                type="text" 
                placeholder="Ask PixelBot anything..."
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                className="input input-sm flex-grow rounded-xl border-base-content/10 bg-base-200 focus:outline-none text-xs"
              />
              <button 
                type="submit" 
                className="btn btn-circle btn-sm btn-primary"
                disabled={!inputVal.trim()}
              >
                <Send size={14} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Sticky Circular Icon */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="btn btn-circle btn-lg bg-gradient-to-tr from-primary to-secondary text-white border-none shadow-lg shadow-primary/20 hover:scale-105 transition-transform duration-300 relative group"
        aria-label="Toggle chat assistant"
      >
        <div className="absolute -inset-1 -z-10 rounded-full bg-gradient-to-tr from-primary to-secondary opacity-35 blur group-hover:opacity-75 transition-opacity duration-300 animate-pulse" />
        <MessageSquareCode size={26} className="animate-float" />
      </button>

    </div>
  );
};

export default PixelBot;
