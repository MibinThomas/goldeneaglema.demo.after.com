import React from "react";
import Link from "next/link";
import PlaceholderImage from "@/components/PlaceholderImage";
import { Clock, User, Shield, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Kung Fu Programs & Classes | Little Dragon UAE",
  description: "Explore our child-friendly martial arts classes in Dubai, Abu Dhabi, and Sharjah, including Little Dragons, Junior Kung Fu, Self-Defense, and Weekend Camps.",
};

interface Program {
  title: string;
  age: string;
  duration: string;
  level: string;
  desc: string;
  bgType: "red" | "yellow" | "blue" | "navy" | "cream";
}

export default function Programs() {
  const classPrograms: Program[] = [
    {
      title: "Little Dragons Kung Fu",
      age: "Ages 4 - 6",
      duration: "45 Minutes",
      level: "Beginner (No Exp Required)",
      desc: "Focuses on building balance, coordination, sensory-motor skills, simple postures, and positive listening patterns using martial-based learning games.",
      bgType: "red",
    },
    {
      title: "Junior Kung Fu",
      age: "Ages 7 - 10",
      duration: "60 Minutes",
      level: "Beginner to Intermediate",
      desc: "Teaches core Shaolin Kung Fu stances, punching and kicking drills, historical forms (Taolu), and traditional values like respect and self-control.",
      bgType: "yellow",
    },
    {
      title: "Kids Self-Defense",
      age: "Ages 7 - 14",
      duration: "60 Minutes",
      level: "All Skill Levels",
      desc: "Practical, street-smart safety training. Kids learn spatial awareness, conflict resolution, verbal de-escalation, and simple escaping holds.",
      bgType: "blue",
    },
    {
      title: "Discipline & Fitness Program",
      age: "Ages 6 - 12",
      duration: "60 Minutes",
      level: "All Skill Levels",
      desc: "A high-energy conditioning class to boost cardiovascular health, agility, flexibility, and core strength, while building strong focus stamina.",
      bgType: "cream",
    },
    {
      title: "Belt Grading Preparation",
      age: "Ages 5 - 14",
      duration: "60 Minutes",
      level: "Intermediate to Advanced",
      desc: "Structured training path specifically designed to master forms, board-breaking elements, and sparring combinations required for belt promotion exams.",
      bgType: "navy",
    },
    {
      title: "Weekend Martial Arts Camp",
      age: "Ages 4 - 14",
      duration: "90 Minutes",
      level: "All Skill Levels",
      desc: "An exciting weekend combination class featuring martial arts drills, teamwork games, active obstacle courses, and introductory weapons training.",
      bgType: "red",
    },
  ];

  return (
    <div className="bg-brand-cream min-h-screen pb-20">
      {/* Banner */}
      <section className="bg-brand-navy text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-yellow/5 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-xs text-brand-yellow font-black tracking-widest uppercase block mb-3">Training Plans</span>
          <h1 className="text-4xl md:text-5xl font-black mb-4">Kung Fu Classes for Kids</h1>
          <p className="text-sm text-slate-300 max-w-xl mx-auto">
            Choose the program that best matches your child's age, physical skills, and scheduling availability.
          </p>
        </div>
      </section>

      {/* Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {classPrograms.map((prog, idx) => (
            <div
              key={idx}
              className="group bg-white rounded-[2.5rem] border-2 border-brand-yellow/15 overflow-hidden shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:border-brand-red/30 flex flex-col justify-between"
            >
              <div>
                {/* Image zoom wrapper on hover */}
                <div className="overflow-hidden relative aspect-[4/3] p-1 bg-white">
                  <div className="rounded-[2.2rem] overflow-hidden w-full h-full transition-transform duration-500 group-hover:scale-105">
                    <img
                      src={
                        idx === 0 ? "/images/program_little_dragons.png" :
                        idx === 1 ? "/images/program_junior_kungfu.png" :
                        idx === 2 ? "/images/program_self_defense.png" :
                        idx === 3 ? "/images/program_fitness.png" :
                        idx === 4 ? "/images/event_grading.png" :
                        "/images/program_camp.png"
                      }
                      alt={prog.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Details */}
                <div className="p-8">
                  {/* Metadata labels */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase bg-brand-yellow/20 text-brand-navy-hover px-2.5 py-1 rounded-full">
                      <User className="w-3 h-3 text-brand-red" />
                      {prog.age}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase bg-brand-blue/15 text-brand-blue-hover px-2.5 py-1 rounded-full">
                      <Clock className="w-3 h-3 text-brand-blue" />
                      {prog.duration}
                    </span>
                  </div>

                  <h3 className="text-2xl font-black text-brand-navy mb-3 group-hover:text-brand-red transition-colors duration-300">
                    {prog.title}
                  </h3>
                  
                  <p className="text-xs font-bold text-slate-500 mb-4 flex items-center gap-1">
                    <Shield className="w-3.5 h-3.5 text-brand-red" />
                    Level: {prog.level}
                  </p>

                  <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-semibold">
                    {prog.desc}
                  </p>
                </div>
              </div>

              {/* Action */}
              <div className="px-8 pb-8">
                <Link
                  href="/register"
                  className="w-full text-center bg-brand-navy text-white text-sm font-extrabold py-3.5 rounded-2xl hover:bg-brand-red transition-all duration-300 flex items-center justify-center gap-1.5 hover:shadow-lg group/btn active:scale-95"
                >
                  Book Free Trial Class
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sibling discounts notice */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="bg-white border-2 border-dashed border-brand-yellow rounded-3xl p-8 text-center shadow-md">
          <span className="text-2xl mb-2 block">💡</span>
          <h3 className="text-xl font-black text-brand-navy mb-2">Registering Siblings?</h3>
          <p className="text-xs md:text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
            We support family fitness! Sibling discounts are applied automatically: **10% off** for the second child, and **15% off** for the third and subsequent siblings enrolled together.
          </p>
        </div>
      </section>
    </div>
  );
}
