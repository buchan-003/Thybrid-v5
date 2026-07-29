"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Search, ShoppingCart, X, ChevronRight } from 'lucide-react';

const navData = {
  main: [
    { 
      title: "THYBRID", 
      items: [
        { name: "Home", path: "/" },
        { name: "How It Works", path: "#how-it-works" },
        { name: "Who This Is For", path: "#who-this-is-for" },
        { name: "Apply Now", path: "#apply" },
        { name: "FAQ", path: "#faq" }
      ] 
    },
    { 
      title: "BLOG", 
items: [
  { name: "Get Started", path: "/blog" },
  { name: "Beaches & Adventures", path: "/blog/best-beaches-and-outdoor-adventures-in-prachuap-khiri-khan" },
  { name: "Entrepreneur Retreats", path: "/blog/why-entrepreneurs-are-choosing-fitness-retreats" },
  { name: "Ultimate Remote Guide", path: "/blog/the-ultimate-guide-to-training-and-working-remotely" },
  { name: "Hybrid Training Guide", path: "/blog/how-hybrid-training-creates-peak-performance" },
  { name: "Top Fitness Retreats", path: "/blog/top-fitness-retreats-in-thailand" },
  { name: "Digital Nomad Training", path: "/blog/why-sam-roi-yot-is-perfect-for-digital-nomads-who-train" },
  { name: "Best Coffee Shops", path: "/blog/best-coffee-shops-for-work-and-recovery" },
  { name: "Remote Work Spaces", path: "/blog/best-remote-working-spaces-in-hua-hin" }
]
    },
  ],
  secondary: [
      { name: "CONTACT", path: "#apply" }
  ]
};

export const Navigation = ({ isOpen, onClose }) => {
  const [openCategory, setOpenCategory] = useState(null);

  const panelVariants = { hidden: { x: "-100%" }, visible: { x: 0, transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] } }, exit: { x: "-100%", transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] } } };
  const backdropVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.4 } }, exit: { opacity: 0, transition: { duration: 0.3, delay: 0.1 } } };
  const subMenuVariants = { enter: { opacity: 1, height: 'auto', transition: { duration: 0.3, ease: 'easeOut' } }, exit: { opacity: 0, height: 0, transition: { duration: 0.2, ease: 'easeIn' } } };
  const itemVariants = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div variants={backdropVariants} initial="hidden" animate="visible" exit="exit" onClick={onClose} className="fixed inset-0 bg-black/60 z-50" />
          <motion.div variants={panelVariants} initial="hidden" animate="visible" exit="exit" className="fixed top-0 left-0 bottom-0 w-full max-w-md bg-black z-50 p-8 text-white flex flex-col shadow-2xl">
            <button onClick={onClose} className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 transition-colors" aria-label="Close menu">
              <X size={24} />
            </button>
            <div className="flex-grow pt-20 overflow-y-auto overflow-x-hidden">
              <motion.div className="space-y-4" initial="hidden" animate="visible" transition={{ staggerChildren: 0.07, delayChildren: 0.2 }}>
                {navData.main.map((category) => (
                  <motion.div key={category.title} variants={itemVariants}>
                    <button onClick={() => setOpenCategory(openCategory === category.title ? null : category.title)} className="w-full flex justify-between items-center text-2xl md:text-3xl font-bold uppercase hover:text-red-500 transition-colors duration-300">
                      <span>{category.title}</span>
                      <motion.div animate={{ rotate: openCategory === category.title ? 90 : 0 }}>
                        <ChevronRight size={28} />
                      </motion.div>
                    </button>
                    <AnimatePresence>
                      {openCategory === category.title && (
                        <motion.div variants={subMenuVariants} initial="exit" animate="enter" exit="exit" className="pl-4 mt-2 space-y-2 overflow-hidden">
                          {category.items.map((item) => (
                            <a key={item.name} href={item.path} onClick={onClose} className="block text-sm text-gray-400 hover:text-white transition-colors duration-300">{item.name}</a>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </motion.div>
              <hr className="border-gray-800 my-8" />
              <motion.div className="flex flex-col gap-4 text-lg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                {navData.secondary.map((item) => (
                  <a key={item.name} href={item.path} onClick={onClose} className="font-bold hover:text-red-500 transition-colors duration-300">{item.name}</a>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const Header = ({ onMenuClick, isNavOpen }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) setIsScrolled(true);
      else setIsScrolled(false);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.5, ease: 'easeOut' }} className={`fixed top-0 left-0 right-0 z-40 px-4 md:px-8 py-4 text-white transition-all duration-300 ease-in-out ${isScrolled ? 'bg-black/50 backdrop-blur-lg shadow-lg' : 'bg-transparent'}`}>
      <div className="relative flex items-center justify-between w-full">
        <div className="flex-1 flex justify-start">
          <button onClick={onMenuClick} className="p-2 rounded-full hover:bg-red-500/20 transition-colors duration-300">
            {isNavOpen ? <X size={24} className="text-white" /> : <Menu size={24} className="hover:text-red-500 transition-colors duration-300" />}
          </button>
        </div>
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
<a href="/" aria-label="Go to Homepage">
  <img 
    src="/assets/THYBRID-Wordmark-Logo-01-Picsart-Background-Remover-e0067fdac67ecb5e.png" 
    alt="Thybrid Logo" 
    className="w-65 h-auto" 
  />
</a>
        </div>
        <div className="flex-1 flex justify-end items-center">
          <motion.a 
              initial={{ opacity: 0, y: -20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 0.2 }}
              href="#apply" 
              className="hidden md:inline-block text-sm px-6 py-2.5 font-semibold bg-red-600 text-white rounded-full hover:bg-red-500 transition-colors"
          >
            Join Now
          </motion.a>
        </div>
      </div>
    </motion.header>
  );
};

// FIXED: Added the missing default export for the Header component
export default Header;