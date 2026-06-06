"use client";

import React, { useState } from "react";
import PlaceholderImage from "@/components/PlaceholderImage";
import { Eye, Images, Star } from "lucide-react";

export default function Gallery() {
  const [selectedFilter, setSelectedFilter] = useState<"all" | "classes" | "gradings" | "camps" | "events">("all");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const filters = [
    { id: "all" as const, name: "All Photos" },
    { id: "classes" as const, name: "Daily Classes" },
    { id: "gradings" as const, name: "Belt Gradings" },
    { id: "camps" as const, name: "Holiday Camps" },
    { id: "events" as const, name: "Academy Events" },
  ];

  const galleryItems = [
    { id: 1, title: "Pandas Balance Drills", category: "classes", src: "/images/program_little_dragons.png" },
    { id: 2, title: "Junior Tigers Forms Practice", category: "classes", src: "/images/program_junior_kungfu.png" },
    { id: 3, title: "Grading Day Dubai - Yellow Belts", category: "gradings", src: "/images/event_grading.png" },
    { id: 4, title: "Summer Camp Obstacle Course", category: "camps", src: "/images/program_camp.png" },
    { id: 5, title: "National Day Demo Performance", category: "events", src: "/images/about_dojo_academy.png" },
    { id: 6, title: "Eagles Sparring Drills", category: "classes", src: "/images/program_self_defense.png" },
    { id: 7, title: "Abu Dhabi Belt Ceremony", category: "gradings", src: "/images/hero_kids_martial_arts.png" },
    { id: 8, title: "Spring Martial Arts Camp", category: "camps", src: "/images/program_camp.png" },
    { id: 9, title: "Parent-Child Kung Fu Seminar", category: "events", src: "/images/event_grading.png" },
    { id: 10, title: "Teens Kickboxing Conditioning", category: "classes", src: "/images/program_fitness.png" },
    { id: 11, title: "Sharjah Belt Grading Triumphs", category: "gradings", src: "/images/event_grading.png" },
    { id: 12, title: "Winter Camp Dragon Dance", category: "camps", src: "/images/about_dojo_academy.png" },
  ];

  const filteredItems = galleryItems.filter(
    (item) => selectedFilter === "all" || item.category === selectedFilter
  );

  return (
    <div className="bg-brand-cream min-h-screen pb-20">
      {/* Banner */}
      <section className="bg-brand-navy text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-yellow/5 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-xs text-brand-yellow font-black tracking-widest uppercase block mb-3">Snapshots</span>
          <h1 className="text-4xl md:text-5xl font-black mb-4">Photo Gallery</h1>
          <p className="text-sm text-slate-300 max-w-xl mx-auto">
            Witness our Little Dragons in action! Glimpses of graduation ceremonies, daily routines, and team camps across the UAE.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 flex justify-center">
        <div className="bg-white p-2 rounded-2xl md:rounded-full border border-brand-yellow/20 flex flex-wrap gap-1.5 justify-center shadow-sm">
          {filters.map((filt) => (
            <button
              key={filt.id}
              onClick={() => setSelectedFilter(filt.id)}
              className={`px-5 py-2 rounded-xl md:rounded-full text-xs font-black uppercase tracking-wider transition-all duration-300 ${
                selectedFilter === filt.id
                  ? "bg-brand-red text-white shadow-md"
                  : "bg-white hover:bg-brand-cream text-brand-navy"
              }`}
            >
              {filt.name}
            </button>
          ))}
        </div>
      </section>

      {/* Media Wall Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              className="group relative rounded-3xl overflow-hidden border border-slate-200 cursor-pointer aspect-square shadow-sm flex flex-col justify-end"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              {/* Image Box */}
              <div className="absolute inset-0 transition-all duration-500 group-hover:scale-105 group-hover:brightness-[0.85]">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* View Preview Overlay */}
              <div className="absolute inset-0 bg-brand-navy/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white z-10">
                <div className="p-3 bg-brand-yellow text-brand-navy rounded-full shadow-lg scale-75 group-hover:scale-100 transition-transform duration-300 mb-2">
                  <Eye className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-brand-yellow">View Preview</span>
              </div>

              {/* Bottom label */}
              <div className="absolute bottom-0 inset-x-0 z-20 p-4 bg-gradient-to-t from-black/80 to-transparent text-white pt-10">
                <p className="text-xs font-black tracking-wide leading-none">{item.title}</p>
                <span className="inline-block text-[8px] bg-brand-red text-white py-0.5 px-2 rounded-full uppercase font-black tracking-wider mt-1.5">
                  {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Media Disclaimer footer notice */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 text-center">
        <div className="inline-flex items-center gap-1.5 text-xs text-slate-500 font-bold bg-white px-5 py-3.5 rounded-2xl border border-brand-yellow/15 shadow-sm">
          <Star className="w-4 h-4 text-brand-yellow shrink-0 animate-spin-slow" />
          <span>Note: Parents receive access to secure private folders with high-definition action shots and graduation clips.</span>
        </div>
      </section>
    </div>
  );
}
