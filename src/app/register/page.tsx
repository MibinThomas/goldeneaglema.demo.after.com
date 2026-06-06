"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Award, CheckCircle, AlertCircle, PhoneCall, Calendar, ShieldCheck } from "lucide-react";

export default function Register() {
  const [formData, setFormData] = useState({
    parentName: "",
    childName: "",
    childAge: "",
    phone: "",
    email: "",
    branch: "",
    className: "",
    message: "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const branches = [
    { id: "dubai", name: "Dubai (Al Barsha Heights)" },
    { id: "abudhabi", name: "Abu Dhabi (Al Khalidiya)" },
    { id: "sharjah", name: "Sharjah (Al Majaz Waterfront)" },
  ];

  const classes = [
    { id: "pandas", name: "Little Pandas Kung Fu (Ages 4-6)" },
    { id: "tigers", name: "Junior Tigers Kung Fu (Ages 7-10)" },
    { id: "eagles", name: "Golden Eagles Kung Fu (Ages 11-14)" },
    { id: "defense", name: "Kids Self-Defense (Ages 7-14)" },
    { id: "fitness", name: "Discipline & Fitness Program (Ages 6-12)" },
    { id: "camp", name: "Weekend Martial Arts Camp (All Ages)" },
  ];

  const validate = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.parentName.trim()) {
      newErrors.parentName = "Parent Name is required.";
    }
    if (!formData.childName.trim()) {
      newErrors.childName = "Child Name is required.";
    }
    if (!formData.childAge.trim()) {
      newErrors.childAge = "Child Age is required.";
    } else {
      const ageNum = parseInt(formData.childAge, 10);
      if (isNaN(ageNum) || ageNum < 4 || ageNum > 17) {
        newErrors.childAge = "Child must be between 4 and 17 years old to register.";
      }
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email Address is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone Number is required.";
    } else if (!/^\+?971[0-9]{8,9}$|^05[0-9]{8}$/.test(formData.phone.replace(/\s+/g, ""))) {
      newErrors.phone = "Please enter a valid UAE Mobile (e.g. 050 123 4567).";
    }
    if (!formData.branch) {
      newErrors.branch = "Please select a preferred branch location.";
    }
    if (!formData.className) {
      newErrors.className = "Please select a preferred Kung Fu class.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setShowSuccessModal(true);
    }
  };

  const resetForm = () => {
    setShowSuccessModal(false);
    setFormData({
      parentName: "",
      childName: "",
      childAge: "",
      phone: "",
      email: "",
      branch: "",
      className: "",
      message: "",
    });
    setErrors({});
  };

  return (
    <div className="bg-brand-cream min-h-screen pb-20">
      {/* Banner */}
      <section className="bg-brand-navy text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-yellow/5 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-xs text-brand-yellow font-black tracking-widest uppercase block mb-3">Free Lesson</span>
          <h1 className="text-4xl md:text-5xl font-black mb-4">Trial Class Registration</h1>
          <p className="text-sm text-slate-300 max-w-xl mx-auto">
            Secure one free introductory lesson for your child. Pick a branch, select a suitable class, and we'll handle the rest!
          </p>
        </div>
      </section>

      {/* Main Registration Layout */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Side: Guarantees Info */}
        <div className="lg:col-span-4 space-y-6">
          <h3 className="text-xl font-black text-brand-navy border-l-4 border-brand-red pl-3">
            What to Expect?
          </h3>
          
          <div className="space-y-4">
            <div className="bg-white p-5 rounded-2xl border border-brand-yellow/15 shadow-sm flex gap-3">
              <span className="text-xl shrink-0 mt-0.5">🐉</span>
              <div>
                <h4 className="font-extrabold text-sm text-brand-navy">Introductory Assessment</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Sifu will assess coordination, focus stamina, and motor control to identify the perfect training group.
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-brand-yellow/15 shadow-sm flex gap-3">
              <span className="text-xl shrink-0 mt-0.5">👕</span>
              <div>
                <h4 className="font-extrabold text-sm text-brand-navy">What to Wear?</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Please dress your child in comfortable sweatpants, a plain T-shirt, and running shoes. We provide training pads.
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-brand-yellow/15 shadow-sm flex gap-3">
              <span className="text-xl shrink-0 mt-0.5">🔒</span>
              <div>
                <h4 className="font-extrabold text-sm text-brand-navy">No Commitments</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Your trial class is 100% free. No credit card or registration fee required.
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 bg-brand-yellow/10 border border-brand-yellow/30 rounded-3xl text-center">
            <h4 className="font-black text-xs text-brand-navy uppercase mb-1">Need help registering?</h4>
            <a href="tel:800KUNGFU" className="text-base font-black text-brand-red block mb-1">
              800-KUNGFU (586438)
            </a>
            <span className="text-[10px] text-slate-500 block">Toll-free customer hotline in the UAE</span>
          </div>
        </div>

        {/* Right Side: Registration Form */}
        <div className="lg:col-span-8">
          <div className="bg-white p-8 md:p-10 rounded-[2.5rem] border-2 border-brand-yellow/15 shadow-lg relative">
            <h3 className="text-2xl font-black text-brand-navy mb-6">Free Trial Form</h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Names row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Parent Name */}
                <div>
                  <label className="block text-xs font-black text-brand-navy uppercase tracking-wider mb-2">
                    Parent Name <span className="text-brand-red">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.parentName}
                    onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                    className={`w-full px-4 py-3 rounded-2xl border text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-brand-red/10 ${
                      errors.parentName ? "border-brand-red bg-red-50/20" : "border-brand-yellow/30 bg-brand-cream/30"
                    }`}
                    placeholder="Enter parent's full name"
                  />
                  {errors.parentName && (
                    <p className="text-[10px] text-brand-red font-bold flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.parentName}
                    </p>
                  )}
                </div>

                {/* Child Name */}
                <div>
                  <label className="block text-xs font-black text-brand-navy uppercase tracking-wider mb-2">
                    Child Name <span className="text-brand-red">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.childName}
                    onChange={(e) => setFormData({ ...formData, childName: e.target.value })}
                    className={`w-full px-4 py-3 rounded-2xl border text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-brand-red/10 ${
                      errors.childName ? "border-brand-red bg-red-50/20" : "border-brand-yellow/30 bg-brand-cream/30"
                    }`}
                    placeholder="Enter child's first & last name"
                  />
                  {errors.childName && (
                    <p className="text-[10px] text-brand-red font-bold flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.childName}
                    </p>
                  )}
                </div>
              </div>

              {/* Age, Phone & Email Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Child Age */}
                <div>
                  <label className="block text-xs font-black text-brand-navy uppercase tracking-wider mb-2">
                    Child Age <span className="text-brand-red">*</span>
                  </label>
                  <input
                    type="number"
                    value={formData.childAge}
                    onChange={(e) => setFormData({ ...formData, childAge: e.target.value })}
                    className={`w-full px-4 py-3 rounded-2xl border text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-brand-red/10 ${
                      errors.childAge ? "border-brand-red bg-red-50/20" : "border-brand-yellow/30 bg-brand-cream/30"
                    }`}
                    placeholder="Ages 4 - 17"
                  />
                  {errors.childAge && (
                    <p className="text-[10px] text-brand-red font-bold flex items-center gap-1 mt-1 leading-tight">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.childAge}
                    </p>
                  )}
                </div>

                {/* Parent Email */}
                <div>
                  <label className="block text-xs font-black text-brand-navy uppercase tracking-wider mb-2">
                    Email Address <span className="text-brand-red">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`w-full px-4 py-3 rounded-2xl border text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-brand-red/10 ${
                      errors.email ? "border-brand-red bg-red-50/20" : "border-brand-yellow/30 bg-brand-cream/30"
                    }`}
                    placeholder="parent@domain.ae"
                  />
                  {errors.email && (
                    <p className="text-[10px] text-brand-red font-bold flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Parent Phone */}
                <div>
                  <label className="block text-xs font-black text-brand-navy uppercase tracking-wider mb-2">
                    Mobile Number <span className="text-brand-red">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={`w-full px-4 py-3 rounded-2xl border text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-brand-red/10 ${
                      errors.phone ? "border-brand-red bg-red-50/20" : "border-brand-yellow/30 bg-brand-cream/30"
                    }`}
                    placeholder="e.g. 050 123 4567"
                  />
                  {errors.phone && (
                    <p className="text-[10px] text-brand-red font-bold flex items-center gap-1 mt-1 leading-tight">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              {/* Branch & Class Selectors Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Branch Selection */}
                <div>
                  <label className="block text-xs font-black text-brand-navy uppercase tracking-wider mb-2">
                    Academy Branch <span className="text-brand-red">*</span>
                  </label>
                  <select
                    value={formData.branch}
                    onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                    className={`w-full px-4 py-3 rounded-2xl border text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-brand-red/10 bg-white ${
                      errors.branch ? "border-brand-red" : "border-brand-yellow/30"
                    }`}
                  >
                    <option value="">Select branch...</option>
                    {branches.map((b) => (
                      <option key={b.id} value={b.id}>{b.name}</option>
                    ))}
                  </select>
                  {errors.branch && (
                    <p className="text-[10px] text-brand-red font-bold flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.branch}
                    </p>
                  )}
                </div>

                {/* Class Selection */}
                <div>
                  <label className="block text-xs font-black text-brand-navy uppercase tracking-wider mb-2">
                    Kung Fu Program <span className="text-brand-red">*</span>
                  </label>
                  <select
                    value={formData.className}
                    onChange={(e) => setFormData({ ...formData, className: e.target.value })}
                    className={`w-full px-4 py-3 rounded-2xl border text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-brand-red/10 bg-white ${
                      errors.className ? "border-brand-red" : "border-brand-yellow/30"
                    }`}
                  >
                    <option value="">Select program...</option>
                    {classes.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                  {errors.className && (
                    <p className="text-[10px] text-brand-red font-bold flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.className}
                    </p>
                  )}
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-black text-brand-navy uppercase tracking-wider mb-2">
                  Special Notes / Message (Optional)
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border border-brand-yellow/30 bg-brand-cream/30 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-brand-red/10"
                  placeholder="Mention sibling pairings, physical injuries, or preferred time slots..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-brand-red hover:bg-brand-red-hover text-white text-sm font-extrabold py-4 rounded-2xl transition-all duration-300 shadow-md hover:shadow-brand-red/20 active:scale-95 flex items-center justify-center gap-1.5"
              >
                Book Free Trial Class
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Success Modal Overlay */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 bg-brand-navy/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white p-8 md:p-10 rounded-[2.5rem] border-2 border-brand-yellow max-w-md w-full shadow-2xl relative text-center space-y-6 transform scale-100 transition-transform">
            
            <div className="w-16 h-16 rounded-full bg-brand-green/10 text-brand-green flex items-center justify-center mx-auto border-2 border-dashed border-brand-green">
              <CheckCircle className="w-10 h-10 animate-bounce-gentle" />
            </div>

            <div>
              <h3 className="text-2xl font-black text-brand-navy mb-2">Registration Complete!</h3>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                Free Trial Logged for: {formData.childName}
              </p>
            </div>

            <div className="p-4 bg-brand-cream rounded-2xl text-left text-xs font-medium text-slate-600 space-y-2.5">
              <p className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-brand-green shrink-0" />
                <span>**Location**: {branches.find(b => b.id === formData.branch)?.name}</span>
              </p>
              <p className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-brand-red shrink-0" />
                <span>**Class**: {classes.find(c => c.id === formData.className)?.name}</span>
              </p>
              <p className="flex items-center gap-1.5">
                <PhoneCall className="w-4 h-4 text-brand-blue shrink-0" />
                <span>**Notification**: Sifu will SMS you shortly at {formData.phone}</span>
              </p>
            </div>

            <div className="pt-2">
              <button
                onClick={resetForm}
                className="w-full bg-brand-navy hover:bg-slate-800 text-white font-extrabold py-3.5 rounded-2xl transition-colors active:scale-95 shadow-md"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
