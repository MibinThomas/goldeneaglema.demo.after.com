import React from "react";
import Link from "next/link";
import PlaceholderImage from "@/components/PlaceholderImage";
import { Check, ShieldCheck, Heart, Award, ArrowRight } from "lucide-react";

export const metadata = {
  title: "About Our Academy | Little Dragon Kung Fu UAE",
  description: "Learn about the mission, values, safety standards, and team of the Little Dragon Kung Fu Academy, empowering children in the UAE.",
};

export default function About() {
  const values = [
    { title: "Safety First (As-Salamah)", desc: "Pristine training mats, non-contact routines for small kids, and sanitized modern facilities.", icon: <ShieldCheck className="w-6 h-6 text-brand-red" /> },
    { title: "Honor & Respect (Al-Ihtiram)", desc: "Teaching children to respect parents, instructors, peers, and their school academic environment.", icon: <Heart className="w-6 h-6 text-brand-yellow-hover" /> },
    { title: "Self-Discipline (Al-Inzibat)", desc: "Helping kids set belt journey milestones and build consistent practice habits.", icon: <Award className="w-6 h-6 text-brand-blue" /> },
  ];

  const milestones = [
    { year: "2018", title: "First Dojo in Dubai", desc: "Started with 15 students in Al Barsha, focusing on coordination classes." },
    { year: "2020", title: "Expansion to Abu Dhabi", desc: "Opened our second branch in Khalidiya, adapting classes to online and indoor spaces." },
    { year: "2023", title: "Sharjah Waterfront Branch", desc: "Inaugurated our waterfront training center in Al Majaz to serve Northern Emirates families." },
    { year: "2025", title: "UAE National Belt Grading", desc: "Recognized as the largest kids-focused traditional Kung Fu academy in the UAE with 1,500+ active students." },
  ];

  return (
    <div className="bg-brand-cream min-h-screen">
      {/* Header Banner */}
      <section className="bg-brand-navy text-white py-16 md:py-24 relative overflow-hidden text-center">
        <div className="absolute inset-0 bg-brand-yellow/5 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-xs text-brand-yellow font-black tracking-widest uppercase block mb-3">Who We Are</span>
          <h1 className="text-4xl md:text-5xl font-black mb-6">Empowering UAE's Young Generation</h1>
          <p className="text-sm md:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Little Dragon Kung Fu Academy UAE is dedicated to fostering physical strength, coordination, self-defense awareness, and positive character development in a welcoming space.
          </p>
        </div>
      </section>

      {/* Intro & Philosophy */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text block */}
          <div className="lg:col-span-7">
            <h2 className="text-3xl font-black text-brand-navy mb-6">Our Philosophy & Approach</h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-6">
              Unlike aggressive adult martial arts programs, our syllabus is tailored entirely for childhood development. We believe that martial arts should be a tool for self-growth, not conflict. 
            </p>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-8">
              At Little Dragon, we combine traditional Shaolin Kung Fu fundamentals with educational games that build spatial awareness, flexibility, and focus. Our coaches are trained in pediatric health, positive reinforcement methods, and safe training standards.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-2 font-bold text-sm text-brand-navy">
                <Check className="w-5 h-5 text-brand-green shrink-0" />
                <span>100% Non-Aggressive Methods</span>
              </div>
              <div className="flex items-center gap-2 font-bold text-sm text-brand-navy">
                <Check className="w-5 h-5 text-brand-green shrink-0" />
                <span>Fully Certified UAE Instructors</span>
              </div>
              <div className="flex items-center gap-2 font-bold text-sm text-brand-navy">
                <Check className="w-5 h-5 text-brand-green shrink-0" />
                <span>Fun, Rewarding Belt Gradings</span>
              </div>
              <div className="flex items-center gap-2 font-bold text-sm text-brand-navy">
                <Check className="w-5 h-5 text-brand-green shrink-0" />
                <span>Modern, Clean, Sanitized Mats</span>
              </div>
            </div>
          </div>

          {/* Image placeholder */}
          <div className="lg:col-span-5">
            <div className="relative p-2 bg-white rounded-[2rem] shadow-xl border-2 border-brand-yellow/10 overflow-hidden group">
              <img
                src="/images/about_dojo_academy.png"
                alt="Little Dragon Kung Fu Academy Dojo UAE"
                className="w-full h-auto object-cover aspect-[600/500] transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white border-y border-brand-yellow/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-black text-brand-navy mb-4">Our Core Values</h2>
            <p className="text-slate-600 text-sm">Every punch, kick, and bow teaches values that help kids excel in school and life.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((val, idx) => (
              <div key={idx} className="p-8 rounded-3xl glass-panel shadow-sm border-brand-yellow/15 hover:shadow-lg hover:scale-[1.02] transition-all duration-300">
                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-sm border border-brand-yellow/20 mb-6">
                  {val.icon}
                </div>
                <h3 className="text-xl font-bold text-brand-navy mb-3">{val.title}</h3>
                <p className="text-xs md:text-sm text-slate-600 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline of Expansion in the UAE */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-brand-navy mb-4">Our UAE Journey Timeline</h2>
            <p className="text-slate-600 text-sm">How we grew to serve families across Dubai, Abu Dhabi, and Sharjah.</p>
          </div>

          <div className="relative border-l-2 border-brand-yellow/30 ml-4 md:ml-32 space-y-12">
            {milestones.map((mil, idx) => (
              <div key={idx} className="relative pl-8 md:pl-12 group">
                {/* Year tag for desktop left positioning */}
                <span className="hidden md:block absolute right-full mr-12 top-0.5 text-right font-black text-brand-red text-lg">
                  {mil.year}
                </span>
                
                {/* Visual marker dot */}
                <span className="absolute left-[-9px] top-1.5 w-4.5 h-4.5 rounded-full bg-brand-yellow border-2 border-white ring-4 ring-brand-yellow/20 group-hover:bg-brand-red transition-all duration-300" />
                
                {/* Content card */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-brand-yellow/10 group-hover:shadow-md transition-shadow">
                  <span className="inline-block md:hidden font-black text-brand-red text-xs mb-1 uppercase tracking-wider">{mil.year}</span>
                  <h3 className="text-lg font-bold text-brand-navy mb-2">{mil.title}</h3>
                  <p className="text-xs md:text-sm text-slate-600 leading-relaxed">{mil.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Free Trial CTA */}
      <section className="bg-brand-red text-white py-16 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-3xl md:text-4xl font-black mb-4">Experience a Class for Free!</h2>
          <p className="text-sm text-red-100 max-w-xl mx-auto mb-8">
            Select a branch in Dubai, Abu Dhabi, or Sharjah. Schedule a free introductory lesson for your kids.
          </p>
          <Link
            href="/register"
            className="inline-flex items-center gap-1.5 bg-brand-navy hover:bg-brand-navy-hover text-white font-extrabold text-sm px-8 py-4 rounded-full transition-all hover:scale-105 active:scale-95 shadow-lg"
          >
            Register for Free Trial <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
