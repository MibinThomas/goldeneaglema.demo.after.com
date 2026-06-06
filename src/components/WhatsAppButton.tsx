"use client";

import React from "react";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/971500000000"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 bg-brand-green text-white p-4 rounded-full shadow-2xl flex items-center justify-center hover:bg-brand-green-hover transition-all duration-300 hover:scale-110 active:scale-95 group animate-pulse-slow hover:animate-none"
      title="Talk to Us on WhatsApp"
      aria-label="Talk to Us on WhatsApp"
    >
      {/* Decorative pulse glow rings */}
      <span className="absolute -inset-1 rounded-full bg-brand-green opacity-40 animate-ping group-hover:hidden" />
      
      {/* Playful bounce helper on hover */}
      <div className="relative z-10 transition-transform duration-300 group-hover:animate-bounce">
        <svg
          className="w-6.5 h-6.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      </div>
      
      {/* Tooltip on hover */}
      <span className="absolute right-16 bg-brand-navy text-white text-xs font-bold px-3 py-1.5 rounded-lg opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 whitespace-nowrap shadow-md">
        Chat with Sifu! 💬
      </span>
    </a>
  );
}
