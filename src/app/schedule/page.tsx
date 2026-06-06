"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, MapPin, Clock, Calendar, ShieldAlert } from "lucide-react";

export default function Schedule() {
  const [selectedBranch, setSelectedBranch] = useState<"dubai" | "abudhabi" | "sharjah">("dubai");
  const [selectedDay, setSelectedDay] = useState<"mon" | "tue" | "wed" | "thu" | "sat">("mon");
  const [selectedAge, setSelectedAge] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const branches = [
    { id: "dubai" as const, name: "Dubai (Al Barsha)" },
    { id: "abudhabi" as const, name: "Abu Dhabi (Khalidiya)" },
    { id: "sharjah" as const, name: "Sharjah (Al Majaz)" },
  ];

  const days = [
    { id: "mon" as const, name: "Monday" },
    { id: "tue" as const, name: "Tuesday" },
    { id: "wed" as const, name: "Wednesday" },
    { id: "thu" as const, name: "Thursday" },
    { id: "sat" as const, name: "Saturday" },
  ];

  const ageFilters = [
    { id: "all", name: "All Ages" },
    { id: "4-6", name: "Pandas (4-6)" },
    { id: "7-10", name: "Tigers (7-10)" },
    { id: "11-14", name: "Eagles (11-14)" },
    { id: "teens", name: "Teens" },
  ];

  // Schedule raw database
  const fullSchedule = [
    // DUBAI
    { branch: "dubai", day: "mon", time: "4:00 PM - 4:45 PM", className: "Little Pandas (Intro)", age: "4-6", ageLabel: "Ages 4-6", coach: "Sifu Chen", level: "Beginner", room: "Dragon Hall" },
    { branch: "dubai", day: "mon", time: "5:00 PM - 6:00 PM", className: "Junior Tigers (Form 1)", age: "7-10", ageLabel: "Ages 7-10", coach: "Sifu Amina", level: "Beginner/Int", room: "Dragon Hall" },
    { branch: "dubai", day: "mon", time: "6:15 PM - 7:15 PM", className: "Kids Self-Defense", age: "7-10", ageLabel: "Ages 7-14", coach: "Sifu Chen", level: "All Levels", room: "Phoenix Room" },
    
    { branch: "dubai", day: "tue", time: "4:00 PM - 5:00 PM", className: "Discipline & Fitness", age: "7-10", ageLabel: "Ages 6-12", coach: "Sifu Amina", level: "All Levels", room: "Phoenix Room" },
    { branch: "dubai", day: "tue", time: "5:15 PM - 6:15 PM", className: "Golden Eagles", age: "11-14", ageLabel: "Ages 11-14", coach: "Sifu Tariq", level: "Intermediate", room: "Dragon Hall" },
    { branch: "dubai", day: "tue", time: "6:30 PM - 7:30 PM", className: "Belt Grading Preparation", age: "all", ageLabel: "All Ages", coach: "Sifu Tariq", level: "Advanced", room: "Dragon Hall" },

    { branch: "dubai", day: "wed", time: "4:00 PM - 4:45 PM", className: "Little Pandas (Intro)", age: "4-6", ageLabel: "Ages 4-6", coach: "Sifu Chen", level: "Beginner", room: "Dragon Hall" },
    { branch: "dubai", day: "wed", time: "5:00 PM - 6:00 PM", className: "Junior Tigers (Form 1)", age: "7-10", ageLabel: "Ages 7-10", coach: "Sifu Amina", level: "Beginner/Int", room: "Dragon Hall" },
    { branch: "dubai", day: "wed", time: "6:15 PM - 7:15 PM", className: "Kids Self-Defense", age: "7-10", ageLabel: "Ages 7-14", coach: "Sifu Chen", level: "All Levels", room: "Phoenix Room" },

    { branch: "dubai", day: "thu", time: "4:00 PM - 5:00 PM", className: "Discipline & Fitness", age: "7-10", ageLabel: "Ages 6-12", coach: "Sifu Amina", level: "All Levels", room: "Phoenix Room" },
    { branch: "dubai", day: "thu", time: "5:15 PM - 6:15 PM", className: "Golden Eagles", age: "11-14", ageLabel: "Ages 11-14", coach: "Sifu Tariq", level: "Intermediate", room: "Dragon Hall" },
    { branch: "dubai", day: "thu", time: "6:30 PM - 7:30 PM", className: "Teen Warriors", age: "teens", ageLabel: "Teens", coach: "Sifu Tariq", level: "All Levels", room: "Dragon Hall" },

    { branch: "dubai", day: "sat", time: "9:00 AM - 10:30 AM", className: "Weekend Martial Arts Camp", age: "all", ageLabel: "All Ages", coach: "Sifu Chen", level: "All Levels", room: "Dragon Hall" },
    { branch: "dubai", day: "sat", time: "11:00 AM - 12:00 PM", className: "Little Pandas (Intro)", age: "4-6", ageLabel: "Ages 4-6", coach: "Sifu Amina", level: "Beginner", room: "Dragon Hall" },

    // ABU DHABI
    { branch: "abudhabi", day: "mon", time: "4:30 PM - 5:15 PM", className: "Little Pandas (Intro)", age: "4-6", ageLabel: "Ages 4-6", coach: "Sifu Zayed", level: "Beginner", room: "Tiger Room" },
    { branch: "abudhabi", day: "mon", time: "5:30 PM - 6:30 PM", className: "Junior Tigers", age: "7-10", ageLabel: "Ages 7-10", coach: "Sifu Zayed", level: "Beginner/Int", room: "Tiger Room" },
    
    { branch: "abudhabi", day: "tue", time: "4:30 PM - 5:30 PM", className: "Kids Self-Defense", age: "7-10", ageLabel: "Ages 7-14", coach: "Sifu Yasmin", level: "All Levels", room: "Tiger Room" },
    { branch: "abudhabi", day: "tue", time: "5:45 PM - 6:45 PM", className: "Golden Eagles", age: "11-14", ageLabel: "Ages 11-14", coach: "Sifu Zayed", level: "Intermediate", room: "Tiger Room" },

    { branch: "abudhabi", day: "wed", time: "4:30 PM - 5:15 PM", className: "Little Pandas (Intro)", age: "4-6", ageLabel: "Ages 4-6", coach: "Sifu Zayed", level: "Beginner", room: "Tiger Room" },
    { branch: "abudhabi", day: "wed", time: "5:30 PM - 6:30 PM", className: "Junior Tigers", age: "7-10", ageLabel: "Ages 7-10", coach: "Sifu Zayed", level: "Beginner/Int", room: "Tiger Room" },

    { branch: "abudhabi", day: "thu", time: "4:30 PM - 5:30 PM", className: "Kids Self-Defense", age: "7-10", ageLabel: "Ages 7-14", coach: "Sifu Yasmin", level: "All Levels", room: "Tiger Room" },
    { branch: "abudhabi", day: "thu", time: "5:45 PM - 6:45 PM", className: "Teen Warriors", age: "teens", ageLabel: "Teens", coach: "Sifu Zayed", level: "All Levels", room: "Tiger Room" },

    { branch: "abudhabi", day: "sat", time: "10:00 AM - 11:30 AM", className: "Weekend Martial Arts Camp", age: "all", ageLabel: "All Ages", coach: "Sifu Yasmin", level: "All Levels", room: "Tiger Room" },

    // SHARJAH
    { branch: "sharjah", day: "mon", time: "4:00 PM - 5:00 PM", className: "Discipline & Fitness", age: "7-10", ageLabel: "Ages 6-12", coach: "Sifu Fatima", level: "All Levels", room: "Falcon Dojo" },
    { branch: "sharjah", day: "mon", time: "5:15 PM - 6:15 PM", className: "Junior Tigers", age: "7-10", ageLabel: "Ages 7-10", coach: "Sifu Fatima", level: "Beginner", room: "Falcon Dojo" },

    { branch: "sharjah", day: "tue", time: "4:00 PM - 4:45 PM", className: "Little Pandas", age: "4-6", ageLabel: "Ages 4-6", coach: "Sifu Fatima", level: "Beginner", room: "Falcon Dojo" },
    { branch: "sharjah", day: "tue", time: "5:00 PM - 6:00 PM", className: "Kids Self-Defense", age: "7-10", ageLabel: "Ages 7-14", coach: "Sifu Zayed", level: "All Levels", room: "Falcon Dojo" },

    { branch: "sharjah", day: "wed", time: "4:00 PM - 5:00 PM", className: "Discipline & Fitness", age: "7-10", ageLabel: "Ages 6-12", coach: "Sifu Fatima", level: "All Levels", room: "Falcon Dojo" },
    { branch: "sharjah", day: "wed", time: "5:15 PM - 6:15 PM", className: "Junior Tigers", age: "7-10", ageLabel: "Ages 7-10", coach: "Sifu Fatima", level: "Beginner", room: "Falcon Dojo" },

    { branch: "sharjah", day: "thu", time: "4:00 PM - 4:45 PM", className: "Little Pandas", age: "4-6", ageLabel: "Ages 4-6", coach: "Sifu Fatima", level: "Beginner", room: "Falcon Dojo" },
    { branch: "sharjah", day: "thu", time: "5:00 PM - 6:00 PM", className: "Teen Warriors", age: "teens", ageLabel: "Teens", coach: "Sifu Zayed", level: "All Levels", room: "Falcon Dojo" },

    { branch: "sharjah", day: "sat", time: "9:30 AM - 11:00 AM", className: "Weekend Martial Arts Camp", age: "all", ageLabel: "All Ages", coach: "Sifu Fatima", level: "All Levels", room: "Falcon Dojo" },
  ];

  // Filters logic
  const filteredSchedule = fullSchedule.filter((item) => {
    const matchesBranch = item.branch === selectedBranch;
    const matchesDay = item.day === selectedDay;
    const matchesAge = selectedAge === "all" ? true : item.age === selectedAge;
    const matchesQuery = searchQuery === "" ? true : item.className.toLowerCase().includes(searchQuery.toLowerCase()) || item.coach.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesBranch && matchesDay && matchesAge && matchesQuery;
  });

  return (
    <div className="bg-brand-cream min-h-screen pb-20">
      {/* Banner */}
      <section className="bg-brand-navy text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-yellow/5 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-xs text-brand-yellow font-black tracking-widest uppercase block mb-3">Timetable</span>
          <h1 className="text-4xl md:text-5xl font-black mb-4">Class Schedule</h1>
          <p className="text-sm text-slate-300 max-w-xl mx-auto">
            Interactive daily timetable for Dubai, Abu Dhabi, and Sharjah branches. Book your child's free trial session.
          </p>
        </div>
      </section>

      {/* Control Bar Panel */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="bg-white p-6 rounded-[2rem] border-2 border-brand-yellow/15 shadow-sm space-y-6">
          {/* Branch & Search Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            {/* Branch Selector */}
            <div className="lg:col-span-8 flex flex-wrap gap-2">
              {branches.map((b) => (
                <button
                  key={b.id}
                  onClick={() => setSelectedBranch(b.id)}
                  className={`px-4.5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
                    selectedBranch === b.id
                      ? "bg-brand-red text-white shadow-md"
                      : "bg-brand-cream text-brand-navy hover:bg-brand-yellow/10"
                  }`}
                >
                  {b.name}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="lg:col-span-4 relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search class or coach..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-brand-yellow/30 bg-brand-cream/40 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red"
              />
            </div>
          </div>

          {/* Days selector */}
          <div className="border-t border-brand-yellow/10 pt-4 flex flex-wrap gap-2 justify-center lg:justify-start">
            {days.map((d) => (
              <button
                key={d.id}
                onClick={() => setSelectedDay(d.id)}
                className={`px-5 py-2 rounded-full text-xs font-extrabold uppercase transition-all ${
                  selectedDay === d.id
                    ? "bg-brand-navy text-white"
                    : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                }`}
              >
                {d.name}
              </button>
            ))}
          </div>

          {/* Age Group Buttons */}
          <div className="border-t border-brand-yellow/10 pt-4 flex flex-wrap gap-2 items-center justify-center lg:justify-start">
            <span className="text-xs font-bold text-slate-400 mr-2 uppercase tracking-wide">Filter by Age:</span>
            {ageFilters.map((a) => (
              <button
                key={a.id}
                onClick={() => setSelectedAge(a.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-extrabold transition-all border ${
                  selectedAge === a.id
                    ? "bg-brand-blue border-brand-blue text-white"
                    : "bg-white border-slate-200 text-slate-600 hover:border-brand-blue"
                }`}
              >
                {a.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Timetable Table Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="bg-white rounded-[2rem] overflow-hidden border-2 border-brand-yellow/15 shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-brand-navy text-white text-xs uppercase tracking-wider font-extrabold border-b border-brand-yellow/10">
                  <th className="py-5 px-6"><span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> Time Slot</span></th>
                  <th className="py-5 px-6"><span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> Class Type / Age</span></th>
                  <th className="py-5 px-6">Sifu (Coach)</th>
                  <th className="py-5 px-6">Training Room</th>
                  <th className="py-5 px-6">Level</th>
                  <th className="py-5 px-6 text-right">Trial Booking</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-yellow/10 text-sm">
                {filteredSchedule.map((row, idx) => (
                  <tr key={idx} className="hover:bg-brand-yellow/5 transition-colors duration-200 font-semibold text-brand-navy group">
                    <td className="py-4.5 px-6 text-brand-red font-black">{row.time}</td>
                    <td className="py-4.5 px-6">
                      <div>
                        <p className="font-extrabold text-sm">{row.className}</p>
                        <span className="inline-block text-[9px] bg-brand-blue/10 text-brand-blue-hover px-2 py-0.5 rounded-full mt-1 font-black">
                          {row.ageLabel}
                        </span>
                      </div>
                    </td>
                    <td className="py-4.5 px-6 text-slate-600">{row.coach}</td>
                    <td className="py-4.5 px-6 text-slate-500 font-medium">{row.room}</td>
                    <td className="py-4.5 px-6">
                      <span className={`text-[9px] font-black uppercase px-2.5 py-1 rounded-full border ${
                        row.level === "Beginner" ? "bg-brand-green/10 text-brand-green border-brand-green/20" :
                        row.level === "Advanced" ? "bg-brand-red/10 text-brand-red border-brand-red/20" :
                        "bg-brand-yellow/10 text-brand-yellow-hover border-brand-yellow/20"
                      }`}>
                        {row.level}
                      </span>
                    </td>
                    <td className="py-4.5 px-6 text-right">
                      <Link
                        href="/register"
                        className="inline-flex items-center justify-center bg-brand-navy group-hover:bg-brand-red text-white text-xs font-black py-2 px-4 rounded-xl transition-all duration-300 hover:scale-105 active:scale-95 shadow-sm"
                      >
                        Book Trial
                      </Link>
                    </td>
                  </tr>
                ))}
                
                {filteredSchedule.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-400 font-semibold bg-brand-cream/10">
                      <div className="flex flex-col items-center justify-center gap-2">
                        <ShieldAlert className="w-8 h-8 text-brand-yellow-hover animate-bounce-gentle" />
                        <p className="text-sm font-bold text-brand-navy/60">No classes found matching the filters.</p>
                        <button
                          onClick={() => {
                            setSelectedAge("all");
                            setSearchQuery("");
                          }}
                          className="text-xs text-brand-blue underline font-bold mt-1"
                        >
                          Reset Filters
                        </button>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* UAE Holidays Note banner */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 text-center">
        <p className="text-xs text-slate-500 italic">
          * Note: Classes do not run on official UAE National Holidays. Sifus will notify parents via the Academy App/WhatsApp group of make-up sessions.
        </p>
      </section>
    </div>
  );
}
