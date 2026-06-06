"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Programs", href: "/programs" },
    { name: "Schedule", href: "/schedule" },
    { name: "Coaches", href: "/coaches" },
    { name: "Gallery", href: "/gallery" },
    { name: "Pricing", href: "/pricing" },
    { name: "Events", href: "/events" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="w-full bg-brand-red text-white py-2 px-4 text-center text-xs md:text-sm font-bold tracking-wider z-50 relative shadow-sm">
        <span className="inline-flex items-center gap-1.5 animate-pulse-slow">
          🎉 Free Trial Class Available in UAE!
          <Link href="/register" className="underline hover:text-brand-yellow transition-colors ml-1">
            Book Now &rarr;
          </Link>
        </span>
      </div>

      {/* Main Sticky Navbar */}
      <nav
        className={`sticky top-0 w-full z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg py-2 border-b border-brand-yellow/10"
            : "bg-brand-cream py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo Placeholder: Logo 180 × 60 */}
            <Link href="/" className="flex-shrink-0 group">
              <div className="flex items-center justify-center bg-brand-navy border border-brand-yellow/30 text-white font-black text-xs md:text-sm tracking-wider w-[180px] h-[60px] rounded-2xl relative shadow-md transition-transform duration-300 group-hover:scale-[1.03]">
                {/* Visual badge highlight */}
                <div className="absolute top-0 right-0 transform translate-x-1 -translate-y-1 bg-brand-red text-[8px] text-white py-0.5 px-1.5 rounded-full font-bold border border-brand-yellow">
                  UAE
                </div>
                <div className="text-center">
                  <div className="text-brand-yellow font-extrabold text-[11px] leading-none">LITTLE DRAGON</div>
                  <div className="text-[9px] leading-tight opacity-75">KUNG FU ACADEMY</div>
                  <div className="text-[8px] font-mono tracking-tight text-white/50">Logo 180 × 60</div>
                </div>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`relative text-sm font-bold transition-colors py-2 group ${
                      isActive ? "text-brand-red" : "text-brand-navy hover:text-brand-red"
                    }`}
                  >
                    {link.name}
                    {/* Animated Underline Hover Effect */}
                    <span
                      className={`absolute bottom-0 left-0 w-full h-[3px] bg-brand-yellow rounded-full transition-transform duration-300 origin-bottom-left ${
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                );
              })}
            </div>

            {/* Navbar CTA Buttons */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="https://wa.me/971500000000"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm font-bold text-brand-navy hover:text-brand-green transition-colors"
              >
                <Phone className="w-4 h-4 text-brand-green" />
                <span className="text-xs">WhatsApp</span>
              </a>
              <Link
                href="/register"
                className="relative overflow-hidden inline-flex items-center justify-center bg-brand-red text-white text-sm font-extrabold px-6 py-3 rounded-full transition-all duration-300 hover:bg-brand-red-hover hover:scale-105 shadow-md hover:shadow-brand-red/30 group active:scale-95"
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
                <span className="relative z-10 flex items-center gap-1">
                  Book Free Trial
                  <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
                </span>
              </Link>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex lg:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-xl text-brand-navy hover:text-brand-red hover:bg-brand-yellow/10 transition-colors focus:outline-none"
                aria-expanded={isOpen}
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <div
          className={`lg:hidden fixed inset-0 z-50 bg-brand-navy/60 backdrop-blur-sm transition-opacity duration-300 ${
            isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
          onClick={() => setIsOpen(false)}
        >
          <div
            className={`fixed right-0 top-0 bottom-0 w-4/5 max-w-sm bg-brand-cream p-6 shadow-2xl flex flex-col justify-between transition-transform duration-300 ease-out ${
              isOpen ? "translate-x-0" : "translate-x-full"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-brand-yellow/10 pb-4 mb-6">
                <div className="flex items-center justify-center bg-brand-navy text-white font-extrabold text-xs w-[140px] h-[45px] rounded-xl">
                  <span className="text-brand-yellow">LITTLE DRAGON</span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-xl text-brand-navy hover:text-brand-red transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Mobile Links */}
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={`text-base font-bold py-2 px-3 rounded-xl transition-all ${
                        isActive
                          ? "bg-brand-red text-white"
                          : "text-brand-navy hover:bg-brand-yellow/10 hover:text-brand-red"
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Drawer Footer CTA */}
            <div className="border-t border-brand-yellow/10 pt-6 flex flex-col gap-4">
              <Link
                href="/register"
                onClick={() => setIsOpen(false)}
                className="w-full text-center bg-brand-red text-white font-bold py-3.5 rounded-full hover:bg-brand-red-hover transition-colors shadow-md active:scale-95 flex items-center justify-center gap-1.5"
              >
                Book Free Trial &rarr;
              </Link>
              <a
                href="https://wa.me/971500000000"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center bg-brand-green hover:bg-brand-green-hover text-white font-bold py-3.5 rounded-full transition-colors shadow-md flex items-center justify-center gap-1.5"
              >
                <Phone className="w-4 h-4" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
