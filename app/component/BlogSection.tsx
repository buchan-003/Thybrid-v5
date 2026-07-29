"use client";

import React from "react";
import { ArrowUpRight, Clock } from 'lucide-react';

const BlogSection = () => {
  // Hardcoded elite data for the homepage
  const featuredPost = {
    date: "2025-03-26",
    title: "Best Remote Working Spaces in Hua Hin",
    excerpt: "Explore the deep-focus protocols and high-performance recalibration strategies designed for the modern elite.",
    image: "/assets/Screenshot-202026-01-22-20at-208-05-12-E2-80-AFPM-3524600cad3fb311.png",
    slug: "best-remote-working-spaces-in-hua-hin"
  };

  const secondaryPosts = [
    {
      log: "02",
      date: "2025-02-01",
      title: "Best Coffee Shops for Work & Recovery",
      image: "/assets/Screenshot-202026-01-22-20at-209-43-39-E2-80-AFPM-3e67fadd29d1a90e.png",
      slug: "best-coffee-shops-for-work-and-recovery"
    },
    {
      log: "03",
      date: "2025-01-10",
      title: "Why Sam Roi Yot is Perfect for Digital Nomads Who Train",
      image: "/assets/Screenshot-202026-01-22-20at-209-42-26-E2-80-AFPM-f423c92ab36f998a.png",
      slug: "why-sam-roi-yot-is-perfect-for-digital-nomads-who-train"
    },
    {
      log: "04",
      date: "2025-05-15",
      title: "Top Fitness Retreats in Thailand",
      image: "/assets/Screenshot-202026-01-22-20at-209-41-19-E2-80-AFPM-8652f983621ce12c.png",
      slug: "top-fitness-retreats-in-thailand"
    }
  ];

  return (
    <section id="blog" className="bg-gradient-to-b from-black via-zinc-900 to-black text-white py-24 md:py-40">
      <div className="container mx-auto px-6">
        
        {/* Technical Header */}
        <div className="mb-20 flex items-center justify-center">
          <h2 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter leading-none">Our Latest Insights</h2>
        </div>

        {/* --- HERO INSIGHT: FEATURED PROTOCOL --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24 border-b border-white/5 pb-24">
          <div className="space-y-8 order-2 lg:order-1">
             <div className="flex items-center gap-4 text-white/80 font-mono text-[10px] uppercase tracking-widest">
                <Clock size={12} />
                <span>{featuredPost.date}</span>
             </div>
             
             <a href={`/blog/${featuredPost.slug}`} className="block group">
               <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-[0.9] group-hover:text-red-600 transition-colors">
                 {featuredPost.title}
               </h3>
             </a>
             
             <p className="text-zinc-400 text-sm md:text-base leading-relaxed max-w-xl">
               {featuredPost.excerpt}
             </p>

             <a 
               href={`/blog/${featuredPost.slug}`} 
               className="inline-flex items-center bg-zinc-900 gap-4 px-8 py-4 border border-white/10 text-[10px] font-black uppercase tracking-[0.4em] hover:border-red-600 transition-all group"
             >
               Read More <ArrowUpRight size={14} className="text-red-600 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
             </a>
          </div>

          <a href={`/blog/${featuredPost.slug}`} className="relative w-full aspect-video lg:aspect-square overflow-hidden rounded-sm group order-1 lg:order-2 bg-zinc-900 border border-white/5">
            <img 
              src={featuredPost.image} 
              alt={featuredPost.title}
              className="absolute inset-0 w-full h-full object-cover transition-all duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />
          </a>
        </div>

        {/* --- SECONDARY LOGS: GRID --- */}
{/* --- SECONDARY LOGS: GLASS CONTAINER --- */}
<div className="relative rounded-2xl bg-white/5 backdrop-blur-2xl border border-white/10 p-10">
  
  {/* subtle inner glow */}
  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none" />

  {/* grid stays the same */}
  <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12">
    {secondaryPosts.map((post) => (
      <div key={post.slug} className="group space-y-6">
        <a
          href={`/blog/${post.slug}`}
          className="block relative w-full aspect-[16/10] overflow-hidden rounded-sm bg-zinc-900 border border-white/5"
        >
          <img
            src={post.image}
            alt={post.title}
            className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 border border-white/5 group-hover:border-red-600/30 transition-colors" />
        </a>

        <div className="space-y-3">
          <div className="flex justify-between items-center text-white/80 font-mono text-[10px] uppercase tracking-widest">
            <span>Log {post.log}</span>
            <span>{post.date}</span>
          </div>

          <a href={`/blog/${post.slug}`}>
            <h5 className="text-xl font-bold uppercase tracking-tight leading-tight
                           group-hover:text-red-600 transition-colors">
              {post.title}
            </h5>
          </a>
        </div>
      </div>
    ))}
  </div>
</div>


        {/* --- CENTRAL CTA --- */}
        <div className="text-center mt-24">
          <a 
            href="/blog"
            className="inline-block px-12 py-4 font-bold uppercase tracking-[0.3em] text-[10px] bg-zinc-900 text-white border border-white/10 hover:bg-zinc-800 hover:border-red-600 transition-all"
          >
            View All Blogs
          </a>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;