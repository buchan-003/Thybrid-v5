"use client";

import React from "react";
import { BlogPost } from "@/app/data/blogPosts";
import BlogCard from "@/app/component/BlogCard";

interface ContinueReadingProps {
  allPosts: BlogPost[];
  currentPostId: string;
}

const ContinueReading = ({ allPosts, currentPostId }: ContinueReadingProps) => {
  // --- EDITED LOGIC ---
  const getNextPosts = () => {
    const currentIndex = allPosts.findIndex(post => post.id === currentPostId);

    // Fallback if the current post isn't found for some reason
    if (currentIndex === -1) {
      return allPosts
        .filter(post => post.id !== currentPostId)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 3);
    }

    // Create a new array in the correct sequential order, starting after the current post
    const postsAfter = allPosts.slice(currentIndex + 1);
    const postsBefore = allPosts.slice(0, currentIndex);
    
    // The combined array creates a "loop"
    const orderedNextPosts = [...postsAfter, ...postsBefore];

    // Return the first 3 posts from this new ordered list
    return orderedNextPosts.slice(0, 3);
  };

  const morePosts = getNextPosts();
  // --- END OF EDITED LOGIC ---

  if (morePosts.length === 0) {
    return null; // Don't render the section if there are no other posts
  }

  return (
    <section className="border-t border-zinc-800 mt-24 pb-16 pt-16">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-white mb-12">
          Continue Reading
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {morePosts.map(post => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContinueReading;