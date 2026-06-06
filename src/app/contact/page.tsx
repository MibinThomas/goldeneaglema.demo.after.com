"use client";

import React, { useState } from "react";
import PlaceholderImage from "@/components/PlaceholderImage";
import { Mail, Phone, MapPin, Clock, MessageSquare, AlertCircle, CheckCircle2 } from "lucide-react";

export default function Contact() {
  // Contact Form states
  const [formData, setFormData] = useState({
    parentName: "",
    email: "",
    phone: "",
    branch: "",
    message: "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const branches = [
    {
      city: "Dubai Branch (Main Dojo)",
      address: "Suite 104, Al Barsha Heights (Tecom), near Mall of the Emirates, Dubai, UAE",
      phone: "+971 4 123 4567",
      email: "dubai@littledragonkungfu.ae",
      hours: "Mon - Fri: 2:00 PM - 8:00 PM | Sat - Sun: 9:00 AM - 6:00 PM",
    },
    {
      city: "Abu Dhabi Branch",
      address: "Villa 12, Al Khalidiya Street, behind Khalidiyah Mall, Abu Dhabi, UAE",
      phone: "+971 2 765 4321",
      email: "abudhabi@littledragonkungfu.ae",
      hours: "Mon - Fri: 2:30 PM - 8:00 PM | Sat: 9:30 AM - 5:30 PM",
    },
    {
      city: "Sharjah Branch",
      address: "Level 1, Al Majaz Waterfront Commercial Center, Sharjah, UAE",
      phone: "+971 6 555 9876",
      email: "sharjah@littledragonkungfu.ae",
      hours: "Mon - Thu: 3:00 PM - 8:00 PM | Sat: 9:00 AM - 4:00 PM",
    },
  ];

  const validate = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.parentName.trim()) {
      newErrors.parentName = "Parent's Name is required.";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email Address is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "UAE Phone Number is required.";
    } else if (!/^\+?971[0-9]{8,9}$|^05[0-9]{8}$/.test(formData.phone.replace(/\s+/g, ""))) {
      newErrors.phone = "Enter a valid UAE number (e.g. +971 50 123 4567 or 050 123 4567).";
    }
    if (!formData.branch) {
      newErrors.branch = "Please select a preferred branch.";
    }
    if (!formData.message.trim()) {
      newErrors.message = "Message is required.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitted(true);
      // Dummy success logic reset
      setFormData({
        parentName: "",
        email: "",
        phone: "",
        branch: "",
        message: "",
      });
      setErrors({});
    }
  };

  return (
    <div className="bg-brand-cream min-h-screen pb-20">
      {/* Banner */}
      <section className="bg-brand-navy text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-yellow/5 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-xs text-brand-yellow font-black tracking-widest uppercase block mb-3">Get in Touch</span>
          <h1 className="text-4xl md:text-5xl font-black mb-4">Contact Our Team</h1>
          <p className="text-sm text-slate-300 max-w-xl mx-auto">
            Have questions about fees, branches, or classes? Shoot us a message or visit one of our premium UAE dojos.
          </p>
        </div>
      </section>

      {/* Main Grid: Form & Location Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Contact info cards */}
        <div className="lg:col-span-5 space-y-8">
          <h2 className="text-2xl font-black text-brand-navy border-l-4 border-brand-red pl-3 mb-6">
            UAE Dojo Locations
          </h2>

          <div className="space-y-6">
            {branches.map((b, idx) => (
              <div key={idx} className="bg-white p-6 rounded-3xl border border-brand-yellow/15 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="font-extrabold text-base text-brand-navy mb-3 flex items-center gap-1.5">
                  <MapPin className="w-4.5 h-4.5 text-brand-red shrink-0" />
                  {b.city}
                </h3>
                <div className="text-xs text-slate-600 space-y-2 font-medium">
                  <p>{b.address}</p>
                  <p className="flex items-center gap-1.5 text-brand-navy font-bold">
                    <Phone className="w-4 h-4 text-brand-green" />
                    <span>Phone: {b.phone}</span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Mail className="w-4 h-4 text-brand-blue" />
                    <span>Email: {b.email}</span>
                  </p>
                  <p className="flex items-start gap-1.5 text-slate-400">
                    <Clock className="w-4 h-4 text-brand-yellow-hover shrink-0 mt-0.5" />
                    <span>{b.hours}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Enquiry Form */}
        <div className="lg:col-span-7">
          <div className="bg-white p-8 md:p-10 rounded-[2.5rem] border-2 border-brand-yellow/15 shadow-lg">
            <h2 className="text-2xl font-black text-brand-navy mb-3 flex items-center gap-2">
              <MessageSquare className="w-6 h-6 text-brand-red" />
              General Enquiry Form
            </h2>
            <p className="text-xs text-slate-500 font-semibold mb-8">
              Fill out the form below, and our program coordinator will email or call you within 24 hours.
            </p>

            {isSubmitted ? (
              <div className="p-6 bg-brand-green/10 border-2 border-dashed border-brand-green text-brand-green rounded-3xl flex flex-col items-center text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-brand-green animate-bounce-gentle" />
                <h3 className="text-lg font-black text-brand-navy">Enquiry Submitted Successfully!</h3>
                <p className="text-xs text-slate-600 font-semibold max-w-sm">
                  Thank you for reaching out. We have logged your request and our registrar will contact you shortly.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-4 text-xs font-bold text-brand-navy underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Parent Name */}
                <div>
                  <label className="block text-xs font-black text-brand-navy uppercase tracking-wider mb-2">
                    Parent's Name <span className="text-brand-red">*</span>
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

                {/* Email & Phone Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email */}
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
                      placeholder="e.g. parent@domain.ae"
                    />
                    {errors.email && (
                      <p className="text-[10px] text-brand-red font-bold flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-black text-brand-navy uppercase tracking-wider mb-2">
                      UAE Mobile Number <span className="text-brand-red">*</span>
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
                      <p className="text-[10px] text-brand-red font-bold flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                {/* Branch Selection */}
                <div>
                  <label className="block text-xs font-black text-brand-navy uppercase tracking-wider mb-2">
                    Preferred Academy Branch <span className="text-brand-red">*</span>
                  </label>
                  <select
                    value={formData.branch}
                    onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                    className={`w-full px-4 py-3 rounded-2xl border text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-brand-red/10 bg-white ${
                      errors.branch ? "border-brand-red" : "border-brand-yellow/30"
                    }`}
                  >
                    <option value="">Select branch location...</option>
                    <option value="dubai">Dubai (Al Barsha Heights)</option>
                    <option value="abudhabi">Abu Dhabi (Al Khalidiya)</option>
                    <option value="sharjah">Sharjah (Al Majaz Waterfront)</option>
                  </select>
                  {errors.branch && (
                    <p className="text-[10px] text-brand-red font-bold flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.branch}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-black text-brand-navy uppercase tracking-wider mb-2">
                    Enquiry Details <span className="text-brand-red">*</span>
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={`w-full px-4 py-3 rounded-2xl border text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-brand-red/10 ${
                      errors.message ? "border-brand-red bg-red-50/20" : "border-brand-yellow/30 bg-brand-cream/30"
                    }`}
                    placeholder="Ask about uniform fees, schedules, belt upgrades, or family discounts..."
                  />
                  {errors.message && (
                    <p className="text-[10px] text-brand-red font-bold flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-red hover:bg-brand-red-hover text-white text-sm font-extrabold py-4 rounded-2xl transition-all duration-300 shadow-md hover:shadow-brand-red/20 active:scale-95"
                >
                  Submit Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Academy Reception & Map Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5">
          <h2 className="text-2xl font-black text-brand-navy border-l-4 border-brand-blue pl-3 mb-6">
            Our Welcoming Reception
          </h2>
          <div className="relative rounded-[2rem] overflow-hidden border-2 border-brand-yellow/15 shadow-md aspect-[4/3] group">
            <img
              src="/images/contact_reception.png"
              alt="Little Dragon Kung Fu Academy Reception lobby"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </div>
        <div className="lg:col-span-7">
          <h2 className="text-2xl font-black text-brand-navy border-l-4 border-brand-red pl-3 mb-6">
            Find Us in the UAE
          </h2>
          <div className="relative rounded-[2rem] overflow-hidden border-2 border-brand-yellow/15 shadow-md h-[300px] lg:h-[calc(100%-4rem)]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14444.606277636605!2d55.25368945!3d25.11322055!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f6be649f8cd6f%3A0xc3c5f555ab5b84c8!2sAl%20Barsha%20Heights%20-%20Tecom%20-%20Dubai!5e0!3m2!1sen!2sae!4v1717672200000!5m2!1sen!2sae"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
