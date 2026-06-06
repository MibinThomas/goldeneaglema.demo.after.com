"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Info, Star, Award } from "lucide-react";

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "term">("monthly");

  const plans = [
    {
      name: "Dragon Basic",
      monthlyPrice: 350,
      termPrice: 900, // 300 per month
      termMonths: 3,
      desc: "Perfect for kids testing the waters or combining with other weekend sports.",
      features: [
        "1 Class Per Week (Choice of day)",
        "Standard Belt Curriculum access",
        "Fully Certified Sifu instruction",
        "Pristine training facility & gear",
      ],
      tag: "Starter",
      popular: false,
      color: "blue",
    },
    {
      name: "Dragon Champion",
      monthlyPrice: 550,
      termPrice: 1350, // 450 per month
      termMonths: 3,
      desc: "Our most popular package. Build stamina, complete forms, and grade belts.",
      features: [
        "2 Classes Per Week (Flexible)",
        "Belt Grading Exam Fees Included",
        "Free Academy T-Shirt",
        "Access to both Branch locations",
        "Annual Tournament invite",
      ],
      tag: "Most Popular",
      popular: true,
      color: "red",
    },
    {
      name: "Dragon Elite",
      monthlyPrice: 790,
      termPrice: 1950, // 650 per month
      termMonths: 3,
      desc: "Unlimited training. Recommended for kids committed to the Black Belt journey.",
      features: [
        "Unlimited Classes (Daily access)",
        "Free Traditional Wushu Uniform (Dobok)",
        "All Belt Grading & Exam Fees",
        "Personal Sifu Progress Mentoring",
        "15% Sibling Discount eligible",
        "Saturday Camps included",
      ],
      tag: "All-Inclusive",
      popular: false,
      color: "navy",
    },
  ];

  return (
    <div className="bg-brand-cream min-h-screen pb-20">
      {/* Banner */}
      <section className="bg-brand-navy text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-yellow/5 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-xs text-brand-yellow font-black tracking-widest uppercase block mb-3">Memberships</span>
          <h1 className="text-4xl md:text-5xl font-black mb-4">Membership Plans</h1>
          <p className="text-sm text-slate-300 max-w-xl mx-auto">
            Choose a plan that fits your family's budget. We offer simple monthly subscriptions and discounted 3-month term options.
          </p>
        </div>
      </section>

      {/* Toggle Billing Selector */}
      <section className="max-w-md mx-auto px-4 mt-12 text-center">
        <div className="inline-flex items-center bg-white p-1.5 rounded-full border border-brand-yellow/20 shadow-sm">
          <button
            onClick={() => setBillingCycle("monthly")}
            className={`px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-300 ${
              billingCycle === "monthly" ? "bg-brand-navy text-white shadow-md" : "text-brand-navy hover:bg-slate-100"
            }`}
          >
            Monthly Plan
          </button>
          <button
            onClick={() => setBillingCycle("term")}
            className={`px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-300 flex items-center gap-1 ${
              billingCycle === "term" ? "bg-brand-navy text-white shadow-md" : "text-brand-navy hover:bg-slate-100"
            }`}
          >
            Term (3 Months)
            <span className="bg-brand-red text-white text-[8px] font-black px-1.5 py-0.5 rounded-full animate-bounce-gentle">
              SAVE
            </span>
          </button>
        </div>
        <p className="text-[10px] text-slate-400 mt-2 font-bold uppercase tracking-wider">
          {billingCycle === "term" ? "Billing details: Charged once every 3 months. No registration fee." : "Billing details: Cancel anytime. Charged monthly."}
        </p>
      </section>

      {/* Pricing Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, idx) => {
            const isRed = plan.color === "red";
            const isNavy = plan.color === "navy";
            
            const price = billingCycle === "monthly" ? plan.monthlyPrice : plan.termPrice;
            const perMonth = billingCycle === "monthly" ? plan.monthlyPrice : Math.round(plan.termPrice / 3);

            return (
              <div
                key={idx}
                className={`relative bg-white rounded-[2.5rem] p-8 md:p-10 border-2 shadow-md hover:shadow-2xl transition-all duration-500 flex flex-col justify-between cursor-pointer ${
                  isRed
                    ? "border-brand-red/30 hover:border-brand-red hover:scale-105 hover:rotate-1 red-glow"
                    : isNavy
                    ? "border-brand-navy/30 hover:border-brand-navy hover:scale-103 hover:-rotate-1"
                    : "border-brand-blue/20 hover:border-brand-blue hover:scale-103 hover:rotate-1 blue-glow"
                }`}
              >
                {/* Popular Ribbon Sticker */}
                {plan.popular && (
                  <div className="absolute top-6 right-6 bg-brand-red text-white text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full border border-brand-yellow flex items-center gap-1 shadow-sm">
                    <Star className="w-3 h-3 fill-current text-brand-yellow" />
                    {plan.tag}
                  </div>
                )}
                
                {!plan.popular && (
                  <div className="absolute top-6 right-6 text-slate-400 text-[10px] font-black uppercase tracking-wider">
                    {plan.tag}
                  </div>
                )}

                <div>
                  {/* Name */}
                  <h3 className="text-2xl font-black text-brand-navy mb-2 pt-4">
                    {plan.name}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-semibold mb-6">
                    {plan.desc}
                  </p>

                  {/* Price */}
                  <div className="mb-6 pb-6 border-b border-brand-yellow/10">
                    <div className="flex items-baseline">
                      <span className="text-sm font-black text-slate-400 uppercase mr-1">AED</span>
                      <span className="text-5xl font-black text-brand-navy tracking-tight">{price}</span>
                      <span className="text-xs text-slate-400 font-bold ml-1">
                        / {billingCycle === "monthly" ? "mo" : "term"}
                      </span>
                    </div>
                    {billingCycle === "term" && (
                      <p className="text-[10px] text-brand-red font-black uppercase mt-1">
                        Equivalent to AED {perMonth} / month (Saved AED {plan.monthlyPrice * 3 - plan.termPrice}!)
                      </p>
                    )}
                  </div>

                  {/* Features List */}
                  <div className="space-y-3.5 mb-8">
                    {plan.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs md:text-sm font-semibold text-slate-600">
                        <Check className={`w-4 h-4 shrink-0 mt-0.5 ${isRed ? "text-brand-red" : "text-brand-blue"}`} />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Submit CTA */}
                <div>
                  <Link
                    href="/register"
                    className={`w-full text-center block text-sm font-extrabold py-4 rounded-2xl transition-all duration-300 active:scale-95 shadow-sm hover:shadow-lg ${
                      isRed
                        ? "bg-brand-red text-white hover:bg-brand-red-hover"
                        : isNavy
                        ? "bg-brand-navy text-white hover:bg-slate-800"
                        : "bg-brand-blue text-white hover:bg-brand-blue-hover"
                    }`}
                  >
                    Select Membership
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Sibling & FAQ note section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 text-center">
        <div className="inline-flex flex-col sm:flex-row items-center gap-2 text-xs text-slate-500 font-semibold bg-white p-5 rounded-2xl border border-brand-yellow/15 shadow-sm">
          <span className="flex items-center gap-1 text-brand-navy">
            <Info className="w-4 h-4 text-brand-blue shrink-0" />
            Have questions about registrations or pricing?
          </span>
          <span>We support sibling registrations. Sibling discounts are calculated on checkout. Contact us for custom group plans.</span>
        </div>
      </section>
    </div>
  );
}
