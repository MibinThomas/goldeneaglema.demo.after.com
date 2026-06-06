import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

const FacebookIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const InstagramIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const YoutubeIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
    <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.508 9.388.508 9.388.508s7.517 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

const TwitterIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
  </svg>
);

export default function Footer() {
  const branches = [
    { city: "Dubai Branch", loc: "Al Barsha 1, near Mall of the Emirates", tel: "+971 4 123 4567" },
    { city: "Abu Dhabi Branch", loc: "Khalidiya, behind Khalidiyah Mall", tel: "+971 2 765 4321" },
    { city: "Sharjah Branch", loc: "Al Majaz Waterfront Area", tel: "+971 6 555 9876" },
  ];

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Academy", href: "/about" },
    { name: "Kung Fu Programs", href: "/programs" },
    { name: "Class Schedule", href: "/schedule" },
    { name: "Meet the Coaches", href: "/coaches" },
    { name: "Photo Gallery", href: "/gallery" },
    { name: "Membership Plans", href: "/pricing" },
    { name: "Academy Events", href: "/events" },
    { name: "Contact Us", href: "/contact" },
  ];

  const socialIcons = [
    { name: "Facebook", icon: <FacebookIcon />, href: "#", color: "hover:bg-[#1877F2] hover:text-white" },
    { name: "Instagram", icon: <InstagramIcon />, href: "#", color: "hover:bg-gradient-to-tr hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7] hover:text-white" },
    { name: "Youtube", icon: <YoutubeIcon />, href: "#", color: "hover:bg-[#FF0000] hover:text-white" },
    { name: "Twitter", icon: <TwitterIcon />, href: "#", color: "hover:bg-[#1DA1F2] hover:text-white" },
  ];

  return (
    <footer className="relative bg-brand-navy text-white pt-20 pb-8 overflow-hidden">
      {/* Curved SVG Wave Divider at the top to make the transition from white content soft & playful */}
      <div className="absolute top-0 left-0 right-0 w-full overflow-hidden leading-[0] transform rotate-180 bg-transparent pointer-events-none">
        <svg className="relative block w-full h-[50px] text-brand-cream fill-current" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0 0,1,0,27.35V120H1200V95.8C1130.49,103.8,1053.86,110.89,985.66,92.83Z"></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Branding section */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center justify-center bg-brand-red border border-brand-yellow text-white font-extrabold text-sm w-[40px] h-[40px] rounded-xl">
              LD
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight block">LITTLE DRAGON</span>
              <span className="text-xs text-brand-yellow font-semibold tracking-wide uppercase">Kung Fu Academy UAE</span>
            </div>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed mb-6">
            Empowering children in the UAE through traditional martial arts. We focus on safety, confidence, self-defense, and character development in a safe, exciting, and supportive space.
          </p>
          {/* Social Icons Section */}
          <div className="flex gap-3">
            {socialIcons.map((soc) => (
              <a
                key={soc.name}
                href={soc.href}
                className={`w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center text-slate-300 transition-all duration-300 hover:scale-115 active:scale-90 ${soc.color}`}
                aria-label={`Follow us on ${soc.name}`}
              >
                {soc.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Branches Grid */}
        <div>
          <h3 className="font-bold text-base text-brand-yellow tracking-wider uppercase mb-5 border-l-4 border-brand-red pl-3">
            Our UAE Branches
          </h3>
          <div className="flex flex-col gap-4 text-sm text-slate-300">
            {branches.map((branch) => (
              <div key={branch.city} className="group hover:text-white transition-colors">
                <p className="font-bold text-white flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-brand-red" />
                  {branch.city}
                </p>
                <p className="text-xs text-slate-400 pl-5">{branch.loc}</p>
                <p className="text-xs text-brand-yellow pl-5 mt-0.5">{branch.tel}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-bold text-base text-brand-yellow tracking-wider uppercase mb-5 border-l-4 border-brand-blue pl-3">
            Quick Navigation
          </h3>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {quickLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-slate-300 hover:text-brand-yellow transition-colors hover:translate-x-1 duration-200 transform inline-block py-0.5"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Operating Hours & Contacts */}
        <div>
          <h3 className="font-bold text-base text-brand-yellow tracking-wider uppercase mb-5 border-l-4 border-brand-yellow pl-3">
            Academy Office
          </h3>
          <div className="flex flex-col gap-4 text-sm text-slate-300">
            <div className="flex items-start gap-2.5">
              <Clock className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-white">Opening Hours</p>
                <p className="text-xs text-slate-400">Weekdays: 2:00 PM – 8:00 PM</p>
                <p className="text-xs text-slate-400">Weekends: 9:00 AM – 6:00 PM</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-5 h-5 text-brand-red shrink-0" />
              <div>
                <p className="font-bold text-white">Email Address</p>
                <a href="mailto:info@littledragonkungfu.ae" className="text-xs text-slate-400 hover:text-brand-yellow transition-colors">
                  info@littledragonkungfu.ae
                </a>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-5 h-5 text-brand-yellow shrink-0" />
              <div>
                <p className="font-bold text-white">Toll-Free Call</p>
                <p className="text-xs text-slate-400">800-KUNGFU (586438)</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-slate-800 text-center">
        <p className="text-xs text-slate-400">
          &copy; {new Date().getFullYear()} Little Dragon Kung Fu Academy UAE. All rights reserved. Designed for active kids and proud parents.
        </p>
        <p className="text-[10px] text-slate-600 mt-2">
          This is a premium Next.js demonstration website template with placeholder components.
        </p>
      </div>
    </footer>
  );
}
