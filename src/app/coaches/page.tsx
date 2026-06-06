import React from "react";
import Link from "next/link";
import PlaceholderImage from "@/components/PlaceholderImage";
import { ShieldAlert, Award, Star, Mail, MapPin } from "lucide-react";

export const metadata = {
  title: "Meet the Coaches / Sifus | Little Dragon UAE",
  description: "Get to know the certified instructors (Sifus) at Little Dragon Kung Fu Academy UAE. Fully background-checked mentors trained in child martial arts.",
};

interface Coach {
  name: string;
  role: string;
  avatarBg: "navy" | "red" | "blue" | "yellow";
  credentials: string[];
  philosophy: string;
  funFact: string;
  branches: string[];
}

export default function Coaches() {
  const coachesList: Coach[] = [
    {
      name: "Sifu Chen Wei",
      role: "Head Master Instructor",
      avatarBg: "navy",
      credentials: [
        "5th Duan Shaolin Kung Fu Black Belt",
        "20+ Years International Teaching Experience",
        "Former Chinese National Martial Arts Champion",
        "Certified Pediatric First Aid & Safeguarding",
      ],
      philosophy: "Martial arts is not about violence. It is a tool to master oneself: body, mind, and spirit.",
      funFact: "His favorite move is the Tiger Claw, and he can stand on one leg for over an hour!",
      branches: ["Al Barsha (Dubai)", "Khalidiya (Abu Dhabi)"],
    },
    {
      name: "Sifu Amina Al-Mansoori",
      role: "Director of Youth Programs",
      avatarBg: "red",
      credentials: [
        "M.Sc. in Child Psychology & Growth Development",
        "3rd Duan Wushu Black Belt",
        "Certified Kids Fitness Coach",
        "UAE Safeguarding Children in Sport Certified",
      ],
      philosophy: "Every child grows at their own pace. We focus on positive reinforcement and small daily improvements.",
      funFact: "She speaks three languages and loves to teach Kung Fu using coordinate game circles!",
      branches: ["Al Barsha (Dubai)", "Al Majaz (Sharjah)"],
    },
    {
      name: "Sifu Zayed Al-Harbi",
      role: "Self-Defense Coordinator",
      avatarBg: "blue",
      credentials: [
        "Black Belt in Traditional Kung Fu & Krav Maga",
        "Former Military Combat Self-Defense Instructor",
        "10+ Years Coaching Kids Sparring & Escaping Holds",
        "Child Safety & Bully Prevention Specialist",
      ],
      philosophy: "True self-defense is being aware of your surroundings, resolving conflicts, and knowing how to escape safely.",
      funFact: "He loves hiking in the Hatta mountains and has a collection of 50 different martial arts belts!",
      branches: ["Khalidiya (Abu Dhabi)", "Al Majaz (Sharjah)"],
    },
    {
      name: "Sifu Yasmin Al-Shehhi",
      role: "Preschool Coord (Pandas Program)",
      avatarBg: "yellow",
      credentials: [
        "B.A. in Early Childhood Education",
        "2nd Duan Northern Shaolin Belt",
        "Certified Motor Development Trainer",
        "First Aid & Child CPR Certified (UAE)",
      ],
      philosophy: "We teach children focus and coordinate balance through creative stories, dragon roleplay, and safe games.",
      funFact: "Her favorite dessert is Luqaimat, and she has trained a pet parrot to do a Kung Fu bow!",
      branches: ["Khalidiya (Abu Dhabi)"],
    },
  ];

  return (
    <div className="bg-brand-cream min-h-screen pb-20">
      {/* Banner */}
      <section className="bg-brand-navy text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-yellow/5 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-xs text-brand-yellow font-black tracking-widest uppercase block mb-3">Our Mentors</span>
          <h1 className="text-4xl md:text-5xl font-black mb-4">Meet Our Certified Sifus</h1>
          <p className="text-sm text-slate-300 max-w-xl mx-auto">
            Our coaches are background-checked, certified in child safety, and trained to make lessons fun, energetic, and safe.
          </p>
        </div>
      </section>

      {/* Safety Notice Badge */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="bg-white border-2 border-brand-green/30 rounded-3xl p-5 flex flex-col sm:flex-row items-center gap-4 shadow-sm">
          <div className="p-3 bg-brand-green/10 text-brand-green rounded-full shrink-0">
            <Award className="w-8 h-8" />
          </div>
          <div className="text-center sm:text-left">
            <h3 className="font-extrabold text-sm md:text-base text-brand-navy">Parents' Peace of Mind</h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Every instructor at Little Dragon Academy UAE has undergone rigorous background verification, holds a valid pediatric First Aid/CPR certificate, and participates in annual child safeguard coaching.
            </p>
          </div>
        </div>
      </section>

      {/* Coaches Grid list */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {coachesList.map((coach, idx) => (
            <div
              key={idx}
              className="group relative rounded-[2.5rem] overflow-hidden border-2 border-brand-yellow/15 shadow-lg bg-white aspect-[3/4.2] flex flex-col justify-end"
            >
              {/* Background image */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <img
                  src={
                    idx === 0 ? "/images/coach_chen_wei.png" :
                    idx === 1 ? "/images/coach_amina.png" :
                    idx === 2 ? "/images/coach_zayed.png" :
                    "/images/coach_yasmin.png"
                  }
                  alt={coach.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Normal card detail view */}
              <div className="relative z-10 p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent text-white pt-24">
                <span className="text-[10px] text-brand-yellow font-black uppercase tracking-wider block mb-1">
                  {coach.role}
                </span>
                <h3 className="text-xl font-black">{coach.name}</h3>
                <p className="text-xs text-slate-300 font-semibold mt-1.5 flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-current text-brand-yellow" />
                  Certified Instructor
                </p>
              </div>

              {/* Hover overlay detail panel */}
              <div className="absolute inset-x-0 bottom-0 z-20 p-6 glass-panel-dark text-white transform translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-out flex flex-col justify-between h-[82%]">
                <div className="space-y-4">
                  <div>
                    <span className="text-[9px] text-brand-yellow font-black uppercase tracking-widest block mb-0.5">
                      {coach.role}
                    </span>
                    <h3 className="text-base font-black">{coach.name}</h3>
                  </div>

                  {/* Credentials list */}
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Credentials:</h4>
                    <ul className="text-[10px] text-slate-300 space-y-1 font-semibold">
                      {coach.credentials.map((cred, i) => (
                        <li key={i} className="flex items-start gap-1">
                          <span className="text-brand-yellow shrink-0">&#10004;</span>
                          <span>{cred}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Sifu fun fact (playful element) */}
                  <div className="p-3 bg-brand-yellow/10 border border-brand-yellow/20 rounded-xl">
                    <h4 className="text-[9px] font-black text-brand-yellow uppercase tracking-wider mb-1">Sifu's Fun Fact:</h4>
                    <p className="text-[10px] text-slate-200 leading-normal font-semibold">"{coach.funFact}"</p>
                  </div>
                </div>

                <div className="border-t border-slate-700 pt-3 flex flex-col gap-1.5">
                  <div className="flex items-center gap-1.5 text-[9px] text-slate-300 font-bold">
                    <MapPin className="w-3 h-3 text-brand-red shrink-0" />
                    <span>Branches: {coach.branches.join(", ")}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Meet Sifu CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="bg-brand-navy text-white rounded-3xl p-8 md:p-12 text-center relative overflow-hidden shadow-xl border border-brand-yellow/10">
          <h3 className="text-2xl md:text-3xl font-black mb-4">Want to Meet Sifu in Person?</h3>
          <p className="text-sm text-slate-300 max-w-xl mx-auto mb-8 leading-relaxed">
            Reserve your spot for a free trial class. Sifu will assess your child's flexibility, focus level, and recommend the best training group.
          </p>
          <Link
            href="/register"
            className="inline-flex items-center bg-brand-red hover:bg-brand-red-hover text-white text-sm font-extrabold px-8 py-4 rounded-full transition-all hover:scale-105 active:scale-95 shadow-md"
          >
            Schedule Intro Session &rarr;
          </Link>
        </div>
      </section>
    </div>
  );
}
