"use client";

import React, { useState } from "react";
import Link from "next/link";
import PlaceholderImage from "@/components/PlaceholderImage";
import { Shield, Award, Users, MapPin, CheckCircle, ChevronRight, HelpCircle, Star, ArrowRight, Eye } from "lucide-react";

// Belt journey data
interface Belt {
  color: string;
  name: string;
  requirements: string;
  meaning: string;
  bgClass: string;
  textClass: string;
}

const BELTS: Belt[] = [
  { color: "white", name: "White Belt (Al-Abiad)", requirements: "Basic stances, initial blocking, and introductory courtesy.", meaning: "Represents a seed hidden beneath the winter snow, ready to grow.", bgClass: "bg-white border-slate-300", textClass: "text-slate-800" },
  { color: "yellow", name: "Yellow Belt (Al-Asfar)", requirements: "Front kick, palm strikes, and the Dragon-1 form.", meaning: "Represents the first rays of sunlight warming the growing seedling.", bgClass: "bg-yellow-400 border-yellow-500", textClass: "text-brand-navy" },
  { color: "orange", name: "Orange Belt (Al-Burtuqali)", requirements: "Side kick, elbow strikes, and intermediate stances.", meaning: "Represents the strengthening sun fueling the young plant's growth.", bgClass: "bg-orange-500 border-orange-600", textClass: "text-white" },
  { color: "green", name: "Green Belt (Al-Akhdar)", requirements: "Spinning kicks, advanced blocks, and Dragon-2 form.", meaning: "Represents the plant stretching towards the sky, green and strong.", bgClass: "bg-brand-green border-green-600", textClass: "text-white" },
  { color: "blue", name: "Blue Belt (Al-Azraq)", requirements: "Self-defense locks, board breaking, and focus techniques.", meaning: "Represents the sky towards which the growing tree reaches.", bgClass: "bg-brand-blue border-blue-600", textClass: "text-white" },
  { color: "black", name: "Black Belt (Al-Aswad)", requirements: "Mastery of all forms, weapon basics, and leadership teaching.", meaning: "Represents maturity, wisdom, and the beginning of a lifelong path.", bgClass: "bg-brand-navy border-slate-900", textClass: "text-white" },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<"dubai" | "abudhabi" | "sharjah">("dubai");
  const [activeDay, setActiveDay] = useState<"mon_wed" | "tue_thu" | "weekend">("mon_wed");
  const [activeBeltIndex, setActiveBeltIndex] = useState<number>(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const trustBadges = [
    { icon: <Shield className="w-8 h-8 text-brand-red" />, title: "Safe Training", desc: "Premium mats, child-safe gear, and structured rules." },
    { icon: <Award className="w-8 h-8 text-brand-yellow-hover" />, title: "Certified Coaches", desc: "International martial arts experts with child pedagogy training." },
    { icon: <Users className="w-8 h-8 text-brand-blue" />, title: "Kids Friendly", desc: "Fun games, positive reinforcements, and character building." },
    { icon: <MapPin className="w-8 h-8 text-brand-red" />, title: "UAE Academy", desc: "Branches in Dubai, Abu Dhabi, and Sharjah." },
  ];

  const ageGroups = [
    { age: "4 – 6 Years", title: "Little Pandas", bg: "bg-brand-red/10 border-brand-red/20", accent: "text-brand-red", desc: "Focuses on balance, motor skills, coordination, and learning simple listening directions." },
    { age: "7 – 10 Years", title: "Junior Tigers", bg: "bg-brand-yellow/10 border-brand-yellow/30", accent: "text-brand-navy", desc: "Builds foundations of traditional Shaolin Kung Fu, basic self-defense, and academic discipline." },
    { age: "11 – 14 Years", title: "Golden Eagles", bg: "bg-brand-blue/10 border-brand-blue/20", accent: "text-brand-blue-hover", desc: "Develops strength, agility, advanced sparring strategies, confidence, and leadership values." },
    { age: "Teens", title: "Teen Warriors", bg: "bg-brand-navy/10 border-brand-navy/30", accent: "text-brand-navy", desc: "Combines high-intensity fitness, practical street defense, and martial philosophies." },
  ];

  const scheduleData = {
    dubai: {
      mon_wed: [
        { time: "4:00 PM - 4:45 PM", class: "Little Pandas (Ages 4-6)", coach: "Sifu Chen", branch: "Al Barsha" },
        { time: "5:00 PM - 6:00 PM", class: "Junior Tigers (Ages 7-10)", coach: "Sifu Amina", branch: "Al Barsha" },
        { time: "6:15 PM - 7:15 PM", class: "Kids Self-Defense (Ages 7-14)", coach: "Sifu Chen", branch: "Al Barsha" },
      ],
      tue_thu: [
        { time: "4:00 PM - 5:00 PM", class: "Discipline & Fitness (Ages 6-12)", coach: "Sifu Amina", branch: "Al Barsha" },
        { time: "5:15 PM - 6:15 PM", class: "Golden Eagles (Ages 11-14)", coach: "Sifu Tariq", branch: "Al Barsha" },
        { time: "6:30 PM - 7:30 PM", class: "Belt Grading Prep (All Ages)", coach: "Sifu Tariq", branch: "Al Barsha" },
      ],
      weekend: [
        { time: "9:00 AM - 10:30 AM", class: "Weekend Camp (All Levels)", coach: "Sifu Chen", branch: "Al Barsha" },
        { time: "11:00 AM - 12:00 PM", class: "Little Pandas (Ages 4-6)", coach: "Sifu Amina", branch: "Al Barsha" },
      ]
    },
    abudhabi: {
      mon_wed: [
        { time: "4:30 PM - 5:15 PM", class: "Little Pandas (Ages 4-6)", coach: "Sifu Zayed", branch: "Khalidiya" },
        { time: "5:30 PM - 6:30 PM", class: "Junior Tigers (Ages 7-10)", coach: "Sifu Zayed", branch: "Khalidiya" },
      ],
      tue_thu: [
        { time: "4:30 PM - 5:30 PM", class: "Kids Self-Defense (Ages 7-14)", coach: "Sifu Yasmin", branch: "Khalidiya" },
        { time: "5:45 PM - 6:45 PM", class: "Golden Eagles (Ages 11-14)", coach: "Sifu Zayed", branch: "Khalidiya" },
      ],
      weekend: [
        { time: "10:00 AM - 11:30 AM", class: "Weekend Camp (All Levels)", coach: "Sifu Yasmin", branch: "Khalidiya" }
      ]
    },
    sharjah: {
      mon_wed: [
        { time: "4:00 PM - 5:00 PM", class: "Discipline & Fitness (Ages 6-12)", coach: "Sifu Fatima", branch: "Al Majaz" },
        { time: "5:15 PM - 6:15 PM", class: "Junior Tigers (Ages 7-10)", coach: "Sifu Fatima", branch: "Al Majaz" },
      ],
      tue_thu: [
        { time: "4:00 PM - 4:45 PM", class: "Little Pandas (Ages 4-6)", coach: "Sifu Fatima", branch: "Al Majaz" },
        { time: "5:00 PM - 6:00 PM", class: "Kids Self-Defense (Ages 7-14)", coach: "Sifu Zayed", branch: "Al Majaz" },
      ],
      weekend: [
        { time: "9:30 AM - 11:00 AM", class: "Weekend Camp (All Levels)", coach: "Sifu Fatima", branch: "Al Majaz" }
      ]
    }
  };

  const coaches = [
    { name: "Sifu Chen Wei", role: "Head Shaolin Instructor", certs: "20+ Yrs Exp, 5th Duan Black Belt", branch: "Dubai", bio: "Former national champion specializing in Shaolin forms and traditional weapons training." },
    { name: "Sifu Amina Al-Mansoori", role: "Kids Program Director", certs: "M.Sc. Child Psychology, Black Belt", branch: "Dubai / Sharjah", bio: "Focuses on preschool cognitive development and motor skills coordination." },
    { name: "Sifu Zayed Al-Harbi", role: "Self-Defense Specialist", certs: "Certified Krav Maga & Kung Fu Expert", branch: "Abu Dhabi", bio: "Teaches practical real-world self-defense, building spatial awareness for teens." },
  ];

  const galleryItems = [
    { title: "Grading Day Dubai", cat: "gradings", src: "/images/event_grading.png" },
    { title: "Junior Tigers Sparring", cat: "classes", src: "/images/program_junior_kungfu.png" },
    { title: "Summer Camp Abu Dhabi", cat: "camps", src: "/images/program_camp.png" },
    { title: "Parents Demo Day", cat: "events", src: "/images/about_dojo_academy.png" },
  ];

  const parentReviews = [
    { quote: "Our son's concentration in school has improved dramatically since he joined Little Dragon. The coaches are firm but extremely friendly and safe.", author: "Mariam Al-Suwaidi", role: "Parent of Fares (Age 8)", city: "Dubai" },
    { quote: "Absolutely love the weekend camps! My daughter has built so much physical confidence and agility. The UAE coaches are highly professional.", author: "David Vance", role: "Parent of Chloe (Age 6)", city: "Abu Dhabi" },
    { quote: "Safety is my number one priority, and the academy has pristine mats and child-friendly training setups. My kids enjoy every single belt grading class.", author: "Fatima Al-Marzooqi", role: "Parent of Hamdan & Reem", city: "Sharjah" },
  ];

  const faqs = [
    { q: "Is Kung Fu safe for very young children?", a: "Yes! Our Little Pandas program (ages 4-6) is structured entirely around non-contact coordination games, body alignment, and listening exercises. Children train on custom safety mats with certified, background-checked instructors." },
    { q: "Can we sign up for a free trial?", a: "Absolutely! We offer one free introductory trial class at any of our branches in Dubai, Abu Dhabi, or Sharjah. It's the perfect way to meet Sifu and see if your child enjoys the space." },
    { q: "How often do belt gradings happen?", a: "We hold belt gradings every 3-4 months. Advancement is based on class attendance, effort, mastering the required syllabus patterns, and Sifu's approval of their respectful behavior at home and school." },
    { q: "Do you offer sibling discounts?", a: "Yes, we offer a 10% discount for the second child and a 15% discount for the third and subsequent siblings registered under the same parent." },
  ];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--x", `${x}px`);
    e.currentTarget.style.setProperty("--y", `${y}px`);
  };

  return (
    <div className="relative spotlight-container" onMouseMove={handleMouseMove}>
      {/* Playful soft animated background blobs */}
      <div className="absolute top-[10%] left-[10%] w-[40vw] h-[40vw] rounded-full bg-brand-yellow/5 blur-3xl animate-blob-float-1 pointer-events-none z-0" />
      <div className="absolute top-[40%] right-[10%] w-[35vw] h-[35vw] rounded-full bg-brand-blue/5 blur-3xl animate-blob-float-2 pointer-events-none z-0" />
      <div className="absolute bottom-[20%] left-[15%] w-[45vw] h-[45vw] rounded-full bg-brand-red/5 blur-3xl animate-blob-float-1 pointer-events-none z-0" />

      {/* ================= HERO SECTION ================= */}
      <section className="relative bg-gradient-to-b from-[#F5EFEB] to-brand-cream pt-10 pb-20 md:py-28 overflow-hidden">
        {/* Curved background graphics */}
        <div className="absolute top-1/2 left-0 w-72 h-72 rounded-full bg-brand-yellow/10 blur-3xl pointer-events-none" />
        <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-brand-blue/15 blur-3xl pointer-events-none" />

        {/* Floating animated martial arts decorative icons */}
        <div className="absolute top-12 left-[8%] animate-float-icon opacity-20 pointer-events-none text-brand-red hidden md:block">
          <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
          </svg>
        </div>
        <div className="absolute bottom-16 right-[8%] animate-float-icon opacity-20 pointer-events-none text-brand-blue hidden md:block" style={{ animationDelay: "2s" }}>
          <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.75h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Content */}
          <div className="lg:col-span-6 text-center lg:text-left z-10">
            <div className="inline-flex items-center gap-1.5 bg-brand-yellow/20 border border-brand-yellow text-brand-navy-hover px-4 py-1.5 rounded-full text-xs font-black tracking-wider uppercase mb-6 animate-pulse-slow">
              🥋 UAE's #1 Kids Martial Arts Academy
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-brand-navy leading-tight tracking-tight mb-6">
              Build <span className="text-brand-red text-glow">Confidence</span>, Discipline & <span className="text-brand-blue text-glow">Strength</span>!
            </h1>
            <p className="text-base sm:text-lg text-slate-600 mb-8 max-w-xl mx-auto lg:mx-0">
              Welcome to the **Little Dragon Kung Fu Academy UAE**. We teach children coordination, traditional forms, safety, and respect through positive martial arts routines.
            </p>
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <Link
                href="/register"
                className="relative overflow-hidden inline-flex items-center justify-center bg-brand-red text-white text-base font-extrabold px-8 py-4.5 rounded-full transition-all duration-300 hover:bg-brand-red-hover hover:scale-105 shadow-lg hover:shadow-brand-red/30 group active:scale-95"
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
                <span className="relative z-10 flex items-center gap-1.5">
                  Book Free Trial Class
                  <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1.5" />
                </span>
              </Link>
              <Link
                href="/programs"
                className="inline-flex items-center justify-center bg-white text-brand-navy hover:text-brand-red border-2 border-brand-yellow/45 hover:border-brand-red text-base font-extrabold px-8 py-4.5 rounded-full transition-all duration-300 hover:scale-105 shadow-sm active:scale-95"
              >
                View Programs
              </Link>
            </div>
          </div>

          {/* Hero Image: Hero Image 1920 × 900 */}
          <div className="lg:col-span-6 relative z-10">
            <div className="relative p-2 bg-white rounded-[2.5rem] shadow-2xl border-4 border-brand-yellow/20 transform rotate-1 hover:rotate-0 transition-transform duration-500 overflow-hidden group">
              <div className="overflow-hidden rounded-[2.2rem]">
                <img
                  src="/images/hero_kids_martial_arts.png"
                  alt="Kids Kung Fu Hero Training UAE"
                  className="w-full h-auto object-cover aspect-[900/500] transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              {/* Playful Stickers on Hero Image */}
              <div className="absolute bottom-4 left-4 bg-brand-navy text-white text-xs font-black py-2 px-4 rounded-2xl shadow-md border border-brand-yellow animate-bounce-gentle">
                🏆 Respect & Honor
              </div>
              <div className="absolute top-4 right-4 bg-brand-yellow text-brand-navy text-xs font-black py-2 px-4 rounded-2xl shadow-md border border-white animate-float">
                ⚡ Safe & Playful
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TRUST BADGES ================= */}
      <section className="bg-white py-12 border-y border-brand-yellow/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {trustBadges.map((badge, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center text-center p-4 rounded-2xl hover:bg-brand-cream transition-all duration-300 group hover:scale-[1.02] cursor-default"
              >
                <div className="mb-3 p-3 bg-brand-cream rounded-full border border-brand-yellow/20 group-hover:animate-wiggle transition-all duration-300 shadow-sm">
                  {badge.icon}
                </div>
                <h3 className="font-extrabold text-sm md:text-base text-brand-navy mb-1">{badge.title}</h3>
                <p className="text-xs text-slate-500 max-w-[180px]">{badge.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= AGE GROUPS ================= */}
      <section className="py-20 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-brand-navy mb-4">
              Designed For Every Growth Stage
            </h2>
            <p className="text-slate-600 text-sm md:text-base">
              We group students by age to ensure peer training is supportive, age-appropriate, exciting, and pedagogically sound.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {ageGroups.map((group, idx) => (
              <div
                key={idx}
                className={`p-8 rounded-[2rem] border-2 flex flex-col justify-between transition-all duration-300 hover:scale-105 hover:-translate-y-2 hover:shadow-xl cursor-pointer ${group.bg}`}
              >
                <div>
                  <span className={`inline-block font-extrabold text-xs tracking-wider uppercase mb-3 px-3 py-1 rounded-full bg-white shadow-sm border border-brand-yellow/20 ${group.accent}`}>
                    {group.age}
                  </span>
                  <h3 className="text-xl font-black text-brand-navy mb-3">{group.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">{group.desc}</p>
                </div>
                <Link
                  href="/register"
                  className="font-bold text-xs text-brand-red flex items-center gap-1 group-hover:text-brand-red-hover transition-colors"
                >
                  Register Sibling <ChevronRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= KUNG FU PROGRAMS OVERVIEW ================= */}
      <section className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div className="max-w-2xl text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black text-brand-navy mb-4">
                Our Popular Training Programs
              </h2>
              <p className="text-slate-600 text-sm">
                Explore classes tailored specifically for physical conditioning, focus, dynamic self-defense, and character alignment.
              </p>
            </div>
            <Link
              href="/programs"
              className="mt-6 md:mt-0 inline-flex items-center gap-1.5 bg-brand-yellow hover:bg-brand-yellow-hover text-brand-navy font-extrabold text-sm px-6 py-3 rounded-full transition-all hover:scale-105 active:scale-95 shadow-sm"
            >
              See All Programs <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Program 1 */}
            <div className="group rounded-[2rem] border-2 border-brand-yellow/15 p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl bg-brand-cream/40 flex flex-col justify-between">
              <div>
                <div className="overflow-hidden rounded-2xl mb-4 relative aspect-[4/3]">
                  <img
                    src="/images/program_little_dragons.png"
                    alt="Little Dragons Kung Fu Program"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex justify-between items-center text-xs text-slate-500 font-bold mb-3">
                  <span>Ages 4-6</span>
                  <span>45 Mins</span>
                </div>
                <h3 className="text-xl font-extrabold text-brand-navy mb-2 group-hover:text-brand-red transition-colors">Little Dragons Kung Fu</h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-6">Focuses on sensory-motor skill coordination, flexibility, balance, and basic focus commands.</p>
              </div>
              <Link href="/register" className="w-full text-center bg-brand-navy text-white text-xs font-bold py-3 rounded-xl hover:bg-brand-navy-hover transition-colors">
                Book Free Trial
              </Link>
            </div>

            {/* Program 2 */}
            <div className="group rounded-[2rem] border-2 border-brand-yellow/15 p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl bg-brand-cream/40 flex flex-col justify-between">
              <div>
                <div className="overflow-hidden rounded-2xl mb-4 relative aspect-[4/3]">
                  <img
                    src="/images/program_junior_kungfu.png"
                    alt="Junior Kung Fu Program"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex justify-between items-center text-xs text-slate-500 font-bold mb-3">
                  <span>Ages 7-10</span>
                  <span>60 Mins</span>
                </div>
                <h3 className="text-xl font-extrabold text-brand-navy mb-2 group-hover:text-brand-red transition-colors">Junior Kung Fu</h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-6">Core martial forms, self-defense patterns, mental focus, and respect structures.</p>
              </div>
              <Link href="/register" className="w-full text-center bg-brand-navy text-white text-xs font-bold py-3 rounded-xl hover:bg-brand-navy-hover transition-colors">
                Book Free Trial
              </Link>
            </div>

            {/* Program 3 */}
            <div className="group rounded-[2rem] border-2 border-brand-yellow/15 p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl bg-brand-cream/40 flex flex-col justify-between">
              <div>
                <div className="overflow-hidden rounded-2xl mb-4 relative aspect-[4/3]">
                  <img
                    src="/images/program_self_defense.png"
                    alt="Kids Self Defense Program"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex justify-between items-center text-xs text-slate-500 font-bold mb-3">
                  <span>Ages 7-14</span>
                  <span>60 Mins</span>
                </div>
                <h3 className="text-xl font-extrabold text-brand-navy mb-2 group-hover:text-brand-red transition-colors">Kids Self-Defense</h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-6">Practical street-smart safety drills, spatial positioning, bullying management, and physical health.</p>
              </div>
              <Link href="/register" className="w-full text-center bg-brand-navy text-white text-xs font-bold py-3 rounded-xl hover:bg-brand-navy-hover transition-colors">
                Book Free Trial
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= BELT JOURNEY PROGRESSION TIMELINE ================= */}
      <section className="py-20 bg-brand-cream border-y border-brand-yellow/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-brand-navy mb-4">
              The Journey of Belt Grading (Sillam Al-Ahzima)
            </h2>
            <p className="text-slate-600 text-sm md:text-base">
              Hover or click each belt rank to discover technical requirements, focus achievements, and philosophical meanings.
            </p>
          </div>

          {/* Timeline Row */}
          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6 mb-12">
            {BELTS.map((belt, idx) => (
              <button
                key={idx}
                onClick={() => setActiveBeltIndex(idx)}
                onMouseEnter={() => setActiveBeltIndex(idx)}
                className={`px-5 py-3 rounded-full border-2 font-black text-sm tracking-wide shadow-sm hover:scale-105 active:scale-95 transition-all flex items-center gap-2 ${
                  belt.bgClass
                } ${belt.textClass} ${
                  activeBeltIndex === idx
                    ? "ring-4 ring-brand-red/30 scale-105 border-brand-red"
                    : "opacity-80"
                }`}
              >
                <span className="w-3.5 h-3.5 rounded-full border border-black/10 bg-current" />
                {belt.color.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Selected Belt Detail Card */}
          <div className="max-w-3xl mx-auto bg-white rounded-3xl p-8 shadow-xl border-2 border-brand-yellow/10 transition-all duration-300 relative overflow-hidden group">
            {/* Belt color highlight bar */}
            <div className={`absolute top-0 left-0 right-0 h-4 bg-brand-red transition-all duration-500 ${
              activeBeltIndex === 0 ? "bg-slate-300" :
              activeBeltIndex === 1 ? "bg-yellow-400" :
              activeBeltIndex === 2 ? "bg-orange-500" :
              activeBeltIndex === 3 ? "bg-brand-green" :
              activeBeltIndex === 4 ? "bg-brand-blue" : "bg-brand-navy"
            }`} />

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pt-2">
              <div className="md:col-span-8">
                <span className="text-xs text-brand-red font-black tracking-widest uppercase block mb-1">Active Level Info</span>
                <h3 className="text-2xl font-black text-brand-navy mb-4">
                  {BELTS[activeBeltIndex].name}
                </h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-extrabold text-xs text-slate-500 uppercase tracking-wide">Grading Syllabus Includes:</h4>
                    <p className="text-sm text-slate-700 font-medium">{BELTS[activeBeltIndex].requirements}</p>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-xs text-slate-500 uppercase tracking-wide">Symbolic Philosophy Meaning:</h4>
                    <p className="text-sm text-slate-600 italic font-medium">"{BELTS[activeBeltIndex].meaning}"</p>
                  </div>
                </div>
              </div>
              <div className="md:col-span-4 flex justify-center">
                {/* Visual custom belt graphics representation */}
                <div className="w-36 h-36 rounded-full border-4 border-dashed border-brand-yellow/20 flex items-center justify-center p-2">
                  <div className={`w-28 h-28 rounded-full shadow-inner flex flex-col items-center justify-center font-bold text-[10px] tracking-widest uppercase text-center ${BELTS[activeBeltIndex].bgClass} ${BELTS[activeBeltIndex].textClass}`}>
                    <span>Rank</span>
                    <span className="text-base font-black leading-none my-0.5">{BELTS[activeBeltIndex].color}</span>
                    <span>Level {activeBeltIndex + 1}</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Dummy extra details shown on hover */}
            <div className="mt-6 pt-6 border-t border-slate-100 text-center opacity-0 max-h-0 overflow-hidden group-hover:opacity-100 group-hover:max-h-[80px] transition-all duration-500 ease-out">
              <span className="text-xs font-semibold text-brand-blue flex items-center justify-center gap-1">
                ⭐ Average completion time: {activeBeltIndex === 0 ? "3 Weeks" : activeBeltIndex <= 3 ? "3 Months" : "6-8 Months"} of regular attendance.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= INTERACTIVE SCHEDULE PREVIEW ================= */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-brand-navy mb-4">
              Interactive Class Timetable Preview
            </h2>
            <p className="text-slate-600 text-sm">
              Check out schedules at different branches in the UAE. Toggle branches and days to find your perfect time.
            </p>
          </div>

          {/* Branch Toggle Tabs */}
          <div className="flex justify-center gap-4 mb-8">
            {(["dubai", "abudhabi", "sharjah"] as const).map((branch) => (
              <button
                key={branch}
                onClick={() => setActiveTab(branch)}
                className={`px-6 py-3 rounded-2xl font-black text-sm uppercase tracking-wide transition-all shadow-sm ${
                  activeTab === branch
                    ? "bg-brand-red text-white"
                    : "bg-brand-cream hover:bg-brand-yellow/10 text-brand-navy border border-brand-yellow/20"
                }`}
              >
                {branch === "dubai" ? "Dubai (Al Barsha)" : branch === "abudhabi" ? "Abu Dhabi" : "Sharjah"}
              </button>
            ))}
          </div>

          {/* Day Toggle Tabs */}
          <div className="flex justify-center gap-3 mb-12">
            {(["mon_wed", "tue_thu", "weekend"] as const).map((day) => (
              <button
                key={day}
                onClick={() => setActiveDay(day)}
                className={`px-5 py-2.5 rounded-full text-xs font-extrabold uppercase transition-all ${
                  activeDay === day
                    ? "bg-brand-navy text-white"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-600"
                }`}
              >
                {day === "mon_wed" ? "Mon / Wed" : day === "tue_thu" ? "Tue / Thu" : "Saturday"}
              </button>
            ))}
          </div>

          {/* Schedule Table Preview */}
          <div className="max-w-4xl mx-auto bg-brand-cream rounded-3xl overflow-hidden border-2 border-brand-yellow/15 shadow-lg">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-brand-navy text-white text-xs uppercase tracking-wider font-extrabold">
                    <th className="py-4.5 px-6">Class Time</th>
                    <th className="py-4.5 px-6">Program / Class</th>
                    <th className="py-4.5 px-6">Instructor</th>
                    <th className="py-4.5 px-6">Location</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-yellow/10 text-sm">
                  {scheduleData[activeTab][activeDay]?.map((row, idx) => (
                    <tr key={idx} className="hover:bg-brand-yellow/5 transition-colors duration-200 font-medium group">
                      <td className="py-4 px-6 text-brand-red font-bold">{row.time}</td>
                      <td className="py-4 px-6 text-brand-navy font-bold">{row.class}</td>
                      <td className="py-4 px-6 text-slate-600 font-semibold">{row.coach}</td>
                      <td className="py-4 px-6 text-slate-500 font-semibold">{row.branch}</td>
                    </tr>
                  ))}
                  {(!scheduleData[activeTab][activeDay] || scheduleData[activeTab][activeDay].length === 0) && (
                    <tr>
                      <td colSpan={4} className="py-8 text-center text-slate-400 font-semibold">
                        No classes scheduled for this day at this location.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="bg-white py-4.5 px-6 border-t border-brand-yellow/10 text-center">
              <Link href="/schedule" className="text-xs font-black text-brand-blue flex items-center justify-center gap-1.5 hover:underline">
                View Full Interactive Timetable <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= COACHES PREVIEW ================= */}
      <section className="py-20 bg-brand-cream border-t border-brand-yellow/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-brand-navy mb-4">
              Meet Our Certified Sifus
            </h2>
            <p className="text-slate-600 text-sm">
              Our instructors combine mastery of Shaolin martial arts with certified child fitness psychology.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coaches.map((coach, idx) => (
              <div
                key={idx}
                className="group relative rounded-[2rem] overflow-hidden border-2 border-brand-yellow/15 shadow-md bg-white aspect-[3/4] flex flex-col justify-end"
              >
                {/* Background image */}
                <div className="absolute inset-0 z-0 overflow-hidden">
                  <img
                    src={
                      idx === 0 ? "/images/coach_chen_wei.png" :
                      idx === 1 ? "/images/coach_amina.png" :
                      "/images/coach_zayed.png"
                    }
                    alt={coach.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                {/* Normal Panel Details (Base details) */}
                <div className="relative z-10 p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent text-white pt-20">
                  <span className="text-[10px] text-brand-yellow font-black uppercase tracking-wider">{coach.role}</span>
                  <h3 className="text-xl font-bold mb-1">{coach.name}</h3>
                  <p className="text-xs text-slate-300 font-semibold">{coach.certs}</p>
                </div>

                {/* Dynamic Overlay Panel Details revealed on hover */}
                <div className="absolute inset-x-0 bottom-0 z-20 p-6 bg-brand-navy/95 border-t border-brand-yellow/20 text-white transform translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-out flex flex-col justify-between h-[65%]">
                  <div>
                    <span className="text-[10px] text-brand-yellow font-black uppercase tracking-widest block mb-1">{coach.role}</span>
                    <h3 className="text-lg font-black">{coach.name}</h3>
                    <p className="text-xs text-slate-300 font-semibold mb-3">{coach.certs}</p>
                    <p className="text-xs text-slate-400 leading-relaxed font-medium">{coach.bio}</p>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-brand-blue">
                    <MapPin className="w-3.5 h-3.5 text-brand-red" />
                    <span>Serving Branch: {coach.branch}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/coaches" className="inline-flex items-center gap-1 bg-white text-brand-navy hover:text-brand-red border border-brand-yellow/45 font-extrabold text-xs px-6 py-3 rounded-full transition-all hover:scale-105 active:scale-95 shadow-sm">
              Learn More About Our Team
            </Link>
          </div>
        </div>
      </section>

      {/* ================= GALLERY PREVIEW ================= */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div className="max-w-2xl text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black text-brand-navy mb-4">
                Life Inside the Academy
              </h2>
              <p className="text-slate-600 text-sm">
                A peek into gradings, tournaments, camps, and standard classes. We focus on progress, safety, and proud smiles.
              </p>
            </div>
            <Link
              href="/gallery"
              className="mt-6 md:mt-0 inline-flex items-center gap-1.5 bg-brand-yellow hover:bg-brand-yellow-hover text-brand-navy font-extrabold text-sm px-6 py-3 rounded-full transition-all hover:scale-105 active:scale-95 shadow-sm"
            >
              Open Gallery <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Grid Placeholders with custom hovers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {galleryItems.map((item, idx) => (
              <div
                key={idx}
                className="group relative rounded-[2rem] overflow-hidden border border-slate-200 cursor-pointer aspect-square shadow-sm flex flex-col justify-end"
              >
                {/* Image Box */}
                <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105 group-hover:brightness-90">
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
                  <span className="text-xs font-bold uppercase tracking-wider">View Preview</span>
                </div>

                {/* Bottom title text */}
                <div className="absolute bottom-0 inset-x-0 z-20 p-4 bg-gradient-to-t from-black/70 to-transparent text-white pt-10">
                  <p className="text-xs font-black tracking-wide leading-none">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS FROM PARENTS ================= */}
      <section className="py-20 bg-brand-cream border-t border-brand-yellow/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-brand-navy mb-4">
              What Proud Parents Say
            </h2>
            <p className="text-slate-600 text-sm">
              Real feedback from families enrolled at our Dubai, Abu Dhabi, and Sharjah branches.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {parentReviews.map((rev, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-8 border-2 border-brand-yellow/10 shadow-md flex flex-col justify-between relative"
              >
                {/* Quote Icon */}
                <div className="absolute -top-4 -right-2 bg-brand-yellow text-brand-navy w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl shadow-md">
                  ”
                </div>
                <div>
                  {/* Stars */}
                  <div className="flex gap-0.5 text-brand-yellow mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-600 italic leading-relaxed mb-6">"{rev.quote}"</p>
                </div>
                <div className="border-t border-slate-100 pt-4 flex justify-between items-center">
                  <div>
                    <p className="font-extrabold text-sm text-brand-navy">{rev.author}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{rev.role}</p>
                  </div>
                  <span className="text-[10px] font-bold text-brand-blue bg-brand-blue/10 px-2.5 py-1 rounded-full">{rev.city}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FAQ SECTION (ACCORDION) ================= */}
      <section className="py-20 bg-white border-t border-brand-yellow/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-brand-navy mb-4">Frequently Asked Questions</h2>
            <p className="text-slate-600 text-sm">Have queries about membership formats, branch details, or age-groups? Here are the responses.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="border-2 border-brand-yellow/15 rounded-2xl overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full text-left py-5 px-6 flex justify-between items-center bg-brand-cream hover:bg-brand-yellow/10 transition-colors focus:outline-none"
                  >
                    <span className="font-extrabold text-sm md:text-base text-brand-navy flex items-center gap-2">
                      <HelpCircle className="w-5 h-5 text-brand-red shrink-0" />
                      {faq.q}
                    </span>
                    <span className={`transform transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
                      <svg className="w-5 h-5 text-brand-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                      </svg>
                    </span>
                  </button>
                  <div
                    className={`transition-all duration-300 ease-in-out overflow-hidden ${
                      isOpen ? "max-h-[300px] border-t border-brand-yellow/10 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="p-6 bg-white text-xs md:text-sm text-slate-600 leading-relaxed font-semibold">
                      {faq.a}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= FREE TRIAL CTA SECTION ================= */}
      <section className="bg-brand-navy text-white relative py-20 overflow-hidden">
        {/* Playful graphic overlay */}
        <div className="absolute inset-0 bg-brand-yellow/5 pointer-events-none" />
        <div className="absolute top-[-20%] right-[-10%] w-96 h-96 rounded-full bg-brand-red/10 blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="text-xs text-brand-yellow font-black tracking-widest uppercase block mb-3">Begin the Adventure Today</span>
          <h2 className="text-3xl md:text-5xl font-black mb-6">
            Get 1 Free Introductory Lesson!
          </h2>
          <p className="text-sm md:text-base text-slate-300 max-w-xl mx-auto mb-10 leading-relaxed">
            Reserve a trial class for your son or daughter. Meet our Sifus, tour our premium safe facility, and explore our training syllabus. No credit card required.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link
              href="/register"
              className="w-full sm:w-auto bg-brand-red hover:bg-brand-red-hover text-white font-extrabold px-8 py-4.5 rounded-full hover:scale-105 active:scale-95 transition-all shadow-lg hover:shadow-brand-red/20 text-center"
            >
              Book Free Trial Lesson
            </Link>
            <a
              href="https://wa.me/971500000000"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-brand-green hover:bg-brand-green-hover text-white font-extrabold px-8 py-4.5 rounded-full hover:scale-105 active:scale-95 transition-all shadow-lg hover:shadow-brand-green/20 text-center flex items-center justify-center gap-1.5"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg>
              Talk to Sifu on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
