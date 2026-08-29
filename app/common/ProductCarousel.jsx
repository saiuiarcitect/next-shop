"use client";

import React, { useRef } from "react";
import Link from "next/link";

export default function ProductCarousel({title, products}) {
  const carouselRef = useRef(null);

  const scroll = (direction) => {
    if (carouselRef.current) {
      const { scrollLeft, clientWidth } = carouselRef.current;
      
      // Calculate scroll offset (scrolls roughly 75% of the viewable area)
      const scrollTo = direction === "left" 
        ? scrollLeft - clientWidth * 0.75 
        : scrollLeft + clientWidth * 0.75;
      
      carouselRef.current.scrollTo({
        left: scrollTo,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
      {/* Header & Controls */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight"> {title}</h2>
          <p className="mt-1 text-sm text-gray-500">Explore our trending items this week.</p>
        </div>
        
        {/* Navigation Buttons */}
        <div className="flex space-x-2">
          <button
            onClick={() => scroll("left")}
            className="p-2.5 rounded-full bg-white border border-gray-200 shadow-sm text-gray-700 hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
            aria-label="Scroll left"
          >
            <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>
          <button
            onClick={() => scroll("right")}
            className="p-2.5 rounded-full bg-white border border-gray-200 shadow-sm text-gray-700 hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
            aria-label="Scroll right"
          >
            <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
      </div>

      {/* Carousel Container */}
      <div
        ref={carouselRef}
        className="flex gap-6 overflow-x-auto scrollbar-none snap-x snap-mandatory scroll-smooth pb-4"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="w-[280px] sm:w-[320px] shrink-0 snap-start bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm group hover:shadow-md transition-shadow duration-300"
          >
            {/* Image Container */}
            <div className="relative h-64 bg-gray-50 overflow-hidden">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                loading="lazy"
              />
            </div>

            {/* Details Container */}
            <div className="p-5 flex flex-col justify-between">
              <div>
                <h3 className="font-semibold text-gray-800 text-lg line-clamp-1 group-hover:text-indigo-600 transition-colors">
                  {product.brand} | {product.title}
                </h3>

                <p className="mt-2 text-xl font-bold text-gray-900">{product.rating}</p>
                <p className="mt-2 text-xl font-bold text-gray-900">{product.price}</p>
              </div>
              
              <Link href={`/products/${product.id}`} className="mt-4 w-full py-2.5 px-4 bg-gray-900 text-white font-medium text-sm rounded-xl hover:bg-indigo-600 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 text-center">
                More Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
