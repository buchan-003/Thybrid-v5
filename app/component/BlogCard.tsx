"use client";

import React from "react";
import { motion } from "framer-motion";
import { BlogPost } from "@/app/data/blogPosts"; // Assuming data file path

const BlogCard = ({ post }: { post: BlogPost }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-zinc-900 rounded-lg overflow-hidden group border border-zinc-800 hover:border-red-600 transition-all duration-300"
    >
      <a href={post.path} className="block">  {/* STILL NOT CLICKABLE for now per instruction */}
        <div className="relative h-56">
          <img 
            src={post.imageUrl} 
            alt={post.title} 
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-100" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        </div>
        <div className="p-6">
          <p className="text-xs text-red-400 mb-2">{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
          <h3 className="text-xl font-bold text-white group-hover:text-red-500 transition-colors line-clamp-2">{post.title}</h3>
          <p className="mt-2 text-sm text-gray-400 line-clamp-2">{post.heading}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {post.tags.slice(0, 2).map(tag => 
              <span key={tag} className="px-2 py-1 bg-red-900/50 text-red-300 text-xs rounded-full">{tag}</span>
            )}
          </div>
        </div>
      </a>
    </motion.div>
  );
};

export default BlogCard;