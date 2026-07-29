"use client";

import React, { useState, useEffect, useMemo } from 'react';

import { Quote as QuoteIcon } from 'lucide-react';

// --- Helper: Custom hook for staggered animation ---
// This hook manages the timing to reveal items one by one.
const useStaggeredAnimation = (items, delay = 100) => {
    const [visibleCount, setVisibleCount] = useState(0);

    useEffect(() => {
        // Reset animation if items change
        setVisibleCount(0);

        if (items.length === 0) return;

        // Set up a timer to reveal each word
        const timer = setInterval(() => {
            setVisibleCount(prevCount => {
                if (prevCount < items.length) {
                    return prevCount + 1;
                }
                clearInterval(timer); // Stop the timer when all words are visible
                return prevCount;
            });
        }, delay);

        // Cleanup function to clear the interval when the component unmounts
        return () => clearInterval(timer);
    }, [items, delay]);

    return visibleCount;
};

// --- Main Quote Component ---
const AnimatedQuote = ({ text }) => {
    // Memoize the split sentences and words to prevent re-calculation on every render
    const { firstSentenceWords, restOfTextWords } = useMemo(() => {
        const sentences = text.split(/(?<=\.)\s+/); // Split by period followed by space
        const firstSentence = sentences.length > 0 ? sentences[0] : '';
        const restOfText = sentences.slice(1).join(' ');
        
        return {
            firstSentenceWords: firstSentence.split(' '),
            restOfTextWords: restOfText.split(' '),
        };
    }, [text]);

    // Use the custom hook for each part of the quote
    const visibleFirstSentenceCount = useStaggeredAnimation(firstSentenceWords, 120);
    const visibleRestOfTextCount = useStaggeredAnimation(restOfTextWords, 120);

    // Render a single word with animation styles
    const renderWord = (word, index, isVisible) => (
        <span
            key={index}
            className={`transition-all duration-500 ease-in-out inline-block ${isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-4 blur-sm'}`}
            style={{ transitionDelay: `${(index % 10) * 20}ms` }} // Stagger delay slightly for a more natural feel
        >
            {word}&nbsp;
        </span>
    );

    // The icon becomes visible when the first word is about to animate in.
    const isIconVisible = visibleFirstSentenceCount > 0;

    return (
        <div className="text-center max-w-4xl mx-auto">

            {/* First Sentence */}
            <div className="mb-4">
                <h1 className="text-4xl md:text-6xl font-bold uppercase tracking-wider">
                    {firstSentenceWords.map((word, index) => renderWord(word, index, index < visibleFirstSentenceCount))}
                </h1>
                {/* Red Accent Underline - appears after the first sentence is animated */}
                <div className={`
                    h-1.5 bg-red-600 mx-auto mt-4 transition-all duration-700 ease-out
                    ${visibleFirstSentenceCount === firstSentenceWords.length ? 'w-1/3 md:w-1/4' : 'w-0'}
                `}></div>
            </div>

            {/* Rest of the Quote */}
            <p className="text-2xl md:text-4xl font-bold uppercase tracking-wider">
                {restOfTextWords.map((word, index) => renderWord(word, index, index < visibleRestOfTextCount))}
            </p>
        </div>
    );
};

// --- Main App Component ---
export default function Quote() {
    const quote = "There’s a place in Thailand where the strong go to become stronger. Where founders go to reset. Where the next version of you gets built in sweat, silence, and purpose.";

    return (
        <>
            {/* We need a style tag for the background and custom font */}
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@700&display=swap');
                .app-container {
                    font-family: 'Roboto Condensed', sans-serif;
                    background-color: black;
                }
            `}</style>
            
            {/* Main container for the full-screen component.
              - h-screen, w-full: Makes it take up the entire viewport.
              - flex, items-center, justify-center: Centers the content.
              - text-white: Sets the default text color.
              - p-8: Adds padding for spacing on smaller screens.
            */}
            <div className="app-container h-auto mt-20 w-full flex items-center justify-center text-white p-8">
                <AnimatedQuote text={quote} />
            </div>
        </>
    );
}
