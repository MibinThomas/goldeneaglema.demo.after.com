import React from "react";

interface PlaceholderImageProps {
  width: number;
  height: number;
  text?: string;
  className?: string;
  bgType?: "red" | "yellow" | "blue" | "navy" | "cream";
  showIcon?: boolean;
}

export default function PlaceholderImage({
  width,
  height,
  text = "Image Placeholder",
  className = "",
  bgType = "blue",
  showIcon = true,
}: PlaceholderImageProps) {
  // Brand background styles
  const bgStyles = {
    red: "bg-brand-red/10 border-brand-red/20 text-brand-red",
    yellow: "bg-brand-yellow/10 border-brand-yellow/30 text-brand-yellow-hover",
    blue: "bg-brand-blue/10 border-brand-blue/20 text-brand-blue-hover",
    navy: "bg-brand-navy/10 border-brand-navy/30 text-brand-navy",
    cream: "bg-white border-brand-yellow/20 text-brand-navy/70",
  };

  // Determine an icon to show for kids martial arts feeling
  const renderIcon = () => {
    switch (bgType) {
      case "red":
        // A simple playful dragon/fist martial arts design SVG
        return (
          <svg className="w-12 h-12 mb-2 animate-bounce-gentle opacity-80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1A3.75 3.75 0 0012 18z" />
          </svg>
        );
      case "yellow":
        // Star or belt award icon
        return (
          <svg className="w-12 h-12 mb-2 animate-wiggle opacity-80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499c.176-.427.772-.427.948 0l1.819 4.296 4.637.378c.461.038.646.6.301.9l-3.522 3.085 1.05 4.542c.105.454-.383.811-.772.578L12 14.84l-4.148 2.502c-.389.233-.877-.124-.772-.578l1.05-4.542-3.522-3.085c-.345-.3-.16-.862.301-.9l4.637-.378 1.82-4.296z" />
          </svg>
        );
      case "blue":
        // Shield / Safe Training icon
        return (
          <svg className="w-12 h-12 mb-2 animate-pulse-slow opacity-80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.75h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
          </svg>
        );
      case "navy":
      default:
        // Fist/Fighter/Kungfu pose simple silhouette or trophy SVG
        return (
          <svg className="w-12 h-12 mb-2 opacity-80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.504-1.125-1.125-1.125h-.75V8.25h1.875c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-9.75c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125h1.875v5.062h-.75c-.621 0-1.125.504-1.125 1.125v3.375m9 0H7.5" />
          </svg>
        );
    }
  };

  return (
    <div
      className={`relative w-full h-full min-h-[150px] flex flex-col items-center justify-center border-2 border-dashed rounded-3xl overflow-hidden transition-all duration-500 ease-out select-none ${bgStyles[bgType]} ${className}`}
      style={{ aspectRatio: `${width}/${height}` }}
    >
      {/* Playful circular background shapes for premium texture */}
      <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] rounded-full bg-current opacity-5 blur-2xl pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-20%] w-[60%] h-[60%] rounded-full bg-current opacity-5 blur-2xl pointer-events-none" />

      {/* Decorative corners */}
      <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-current opacity-40 rounded-tl" />
      <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-current opacity-40 rounded-tr" />
      <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-current opacity-40 rounded-bl" />
      <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-current opacity-40 rounded-br" />

      {/* Visual content */}
      <div className="z-10 flex flex-col items-center justify-center p-4 text-center">
        {showIcon && renderIcon()}
        <span className="font-bold text-sm tracking-wide uppercase px-3 py-1 rounded-full bg-white/70 shadow-sm border border-current/10 mb-1">
          {text}
        </span>
        <span className="text-xs font-semibold opacity-60">
          {width} × {height}
        </span>
      </div>
    </div>
  );
}
