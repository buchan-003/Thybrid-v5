"use client";

import React, { useState, useEffect } from "react";
// REMOVED: No longer importing 'Link' from 'next/link'
import { motion, AnimatePresence } from "framer-motion";
import { BlogPost } from "@/app/data/blogPosts";

const FeatureBlogCard = ({ posts }: { posts: BlogPost[] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Effect to handle the auto-play functionality
  useEffect(() => {
    if (posts.length <= 1) return; // Don't start timer if there's only one post
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % posts.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(timer); // Cleanup timer
  }, [posts.length]);

  // Ensure there's a post to display to avoid errors
  if (!posts || posts.length === 0) {
    return null; 
  }

  const currentPost = posts[currentIndex];

  return (
    <div className="relative h-[85vh] md:h-[70vh] w-full rounded-lg overflow-hidden border border-zinc-800 mb-16 group">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
          className="absolute inset-0"
        >
          {/* UPDATED: Replaced <Link> with a standard <a> tag */}
          <a href={currentPost.path} className="block w-full h-full">
            {/* Background Image */}
            <img
              src={currentPost.imageUrl}
              alt={currentPost.title}
              className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          </a>
          
          {/* Text Content */}
          <div className="absolute bottom-0 left-0 p-6 md:p-8 lg:p-12 pb-16 md:pb-20 text-white w-full pointer-events-none">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <p className="text-sm text-red-400 mb-2">{new Date(currentPost.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight">{currentPost.title}</h2>
              <p className="mt-3 text-sm sm:text-base text-gray-300 line-clamp-2 max-w-2xl">{currentPost.heading}</p>
              
              {/* This is just a visual cue since the whole card is a link */}
              <div className="inline-block mt-6 font-semibold text-white">
                Read Post &rarr;
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Slider Dots */}
      {posts.length > 1 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2.5">
          {posts.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${currentIndex === index ? 'bg-white scale-110' : 'bg-white/40 hover:bg-white/70'}`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default FeatureBlogCard;