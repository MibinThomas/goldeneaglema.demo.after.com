import React from "react";
import Link from "next/link";
import PlaceholderImage from "@/components/PlaceholderImage";
import { Calendar, MapPin, Tag, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Events & Belt Tests | Little Dragon UAE",
  description: "View upcoming tournaments, belt gradings, and holiday camps at Little Dragon Kung Fu Academy in Dubai, Abu Dhabi, and Sharjah.",
};

interface AcademyEvent {
  title: string;
  type: "camp" | "grading" | "tournament" | "workshop";
  typeLabel: string;
  date: string;
  location: string;
  desc: string;
  imageBg: "red" | "yellow" | "blue" | "navy";
}

export default function Events() {
  const eventsList: AcademyEvent[] = [
    {
      title: "Summer Kung Fu & Dragon Camp",
      type: "camp",
      typeLabel: "Active Camp",
      date: "July 5 – July 25, 2026",
      location: "All UAE Branches (Dubai, Abu Dhabi, Sharjah)",
      desc: "An active multi-week indoor camp focusing on agility obstacles, Shaolin forms, introductory staff training, and team-building games. Includes daily snacks and camp uniform.",
      imageBg: "red",
    },
    {
      title: "Autumn Belt Grading Ceremony",
      type: "grading",
      typeLabel: "Belt Exam",
      date: "September 12, 2026",
      location: "Al Barsha Central Hall, Dubai",
      desc: "The official grading assessment for White, Yellow, Orange, and Green belts. Sifus will test stance alignment, form blocks, and coordination patterns. Parents are invited to the ceremony showcase.",
      imageBg: "yellow",
    },
    {
      title: "UAE Kids Agility & Kung Fu Championship",
      type: "tournament",
      typeLabel: "Friendly Tournament",
      date: "November 21, 2026",
      location: "Khalidiya Dojo Main Arena, Abu Dhabi",
      desc: "A friendly, safety-first kids tournament focusing on Forms (Taolu) demonstration and speed agility runs. Every single child participant receives a participation medal and certificate.",
      imageBg: "blue",
    },
    {
      title: "Winter Wushu & Dragon Dance Workshop",
      type: "workshop",
      typeLabel: "Special Seminar",
      date: "December 18 – December 20, 2026",
      location: "Al Majaz Waterfront Dojo, Sharjah",
      desc: "A unique 3-day workshop where kids learn basic coordination routines for traditional Chinese lion/dragon dance alongside Shaolin animal style movements.",
      imageBg: "navy",
    },
  ];

  return (
    <div className="bg-brand-cream min-h-screen pb-20">
      {/* Banner */}
      <section className="bg-brand-navy text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-yellow/5 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-xs text-brand-yellow font-black tracking-widest uppercase block mb-3">Activities</span>
          <h1 className="text-4xl md:text-5xl font-black mb-4">Academy Events</h1>
          <p className="text-sm text-slate-300 max-w-xl mx-auto">
            Stay updated with our belt tests, safety self-defense seminars, seasonal holiday camps, and active kids tournaments.
          </p>
        </div>
      </section>

      {/* Events List */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 space-y-12">
        {eventsList.map((item, idx) => {
          const isCamp = item.type === "camp";
          const isGrading = item.type === "grading";
          const isTournament = item.type === "tournament";

          return (
            <div
              key={idx}
              className="bg-white rounded-[2.5rem] border-2 border-brand-yellow/15 p-6 md:p-8 shadow-md hover:shadow-xl transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Event Image Placeholder */}
              <div className="lg:col-span-5 relative aspect-[16/10] overflow-hidden rounded-[2rem] shadow-inner">
                <img
                  src={
                    idx === 0 ? "/images/program_camp.png" :
                    idx === 1 ? "/images/event_grading.png" :
                    idx === 2 ? "/images/hero_kids_martial_arts.png" :
                    "/images/about_dojo_academy.png"
                  }
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              {/* Event Content Details */}
              <div className="lg:col-span-7 flex flex-col justify-between h-full space-y-5">
                <div>
                  {/* Badge Label */}
                  <span className={`inline-flex items-center gap-1 text-[10px] font-black uppercase px-3 py-1 rounded-full border mb-3 ${
                    isCamp ? "bg-brand-red/10 text-brand-red border-brand-red/20" :
                    isGrading ? "bg-brand-yellow/15 text-brand-yellow-hover border-brand-yellow/30" :
                    isTournament ? "bg-brand-blue/15 text-brand-blue-hover border-brand-blue/30" :
                    "bg-brand-navy/10 text-brand-navy border-brand-navy/20"
                  }`}>
                    <Tag className="w-3 h-3 shrink-0" />
                    {item.typeLabel}
                  </span>

                  <h3 className="text-2xl font-black text-brand-navy mb-3">
                    {item.title}
                  </h3>

                  <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-semibold">
                    {item.desc}
                  </p>
                </div>

                {/* Date & Location Grid info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-brand-yellow/10 pt-4 text-xs font-bold text-slate-500">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4.5 h-4.5 text-brand-red shrink-0" />
                    <span>{item.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4.5 h-4.5 text-brand-blue shrink-0" />
                    <span>{item.location}</span>
                  </div>
                </div>

                {/* Register CTA */}
                <div className="pt-2">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 bg-brand-navy hover:bg-brand-red text-white text-xs font-extrabold px-6 py-3 rounded-xl transition-all duration-300 hover:scale-105 active:scale-95 shadow-sm"
                  >
                    Enquire / Register
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
