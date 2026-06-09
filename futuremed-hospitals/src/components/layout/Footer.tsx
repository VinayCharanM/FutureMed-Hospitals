import { Link } from "wouter";
import { MapPin, Phone, Mail, Clock, Facebook, Twitter, Instagram, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#07090F] text-white/55 pt-20 pb-8 border-t border-[#C9A84C]/12">
      <div className="container mx-auto px-6">

        {/* Top gold rule */}
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#C9A84C]/40 to-transparent mb-16" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand Col */}
          <div className="space-y-5">
            <Link href="/" className="flex items-center gap-3 group mb-6 inline-flex">
              <div className="w-9 h-9 bg-gradient-to-br from-[#C9A84C] to-[#A07830] flex items-center justify-center shadow-[0_0_20px_rgba(201,168,76,0.25)]">
                <svg viewBox="0 0 24 24" className="w-4 h-4"><path d="M12 2L12 22M2 12L22 12" stroke="white" strokeWidth="3" strokeLinecap="round"/></svg>
              </div>
              <div className="flex flex-col">
                <span className="text-base font-bold text-white tracking-[0.12em] uppercase" style={{ fontFamily: "'Cormorant Garamond', serif" }}>FutureMed</span>
                <span className="text-[8px] font-semibold text-[#C9A84C] uppercase tracking-[0.3em] leading-none">Hospitals</span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-white/40 font-light">
              Providing world-class medical care, advanced diagnostics, and compassionate treatment for the Patancheru community.
            </p>
            <div className="flex space-x-3 pt-2">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 border border-white/10 flex items-center justify-center hover:border-[#C9A84C]/50 hover:text-[#C9A84C] transition-all duration-300">
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-6 tracking-[0.15em] uppercase gold-line">Quick Links</h3>
            <ul className="space-y-3 mt-4">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/#about" },
                { label: "Our Doctors", href: "/doctors" },
                { label: "Book Appointment", href: "/appointments" },
                { label: "Contact Us", href: "/contact" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-sm text-white/40 hover:text-[#C9A84C] transition-colors tracking-wide flex items-center gap-2 group">
                    <span className="w-4 h-[1px] bg-[#C9A84C]/30 group-hover:w-6 group-hover:bg-[#C9A84C] transition-all duration-300 inline-block" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Specialities */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-6 tracking-[0.15em] uppercase gold-line">Specialities</h3>
            <ul className="space-y-3 mt-4">
              {["Cardiology", "Neurology", "Orthopedics", "Pediatrics", "General Surgery"].map((spec) => (
                <li key={spec}>
                  <Link href="/specialities" className="text-sm text-white/40 hover:text-[#C9A84C] transition-colors tracking-wide flex items-center gap-2 group">
                    <span className="w-4 h-[1px] bg-[#C9A84C]/30 group-hover:w-6 group-hover:bg-[#C9A84C] transition-all duration-300 inline-block" />
                    {spec}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-6 tracking-[0.15em] uppercase gold-line">Contact Info</h3>
            <ul className="space-y-4 mt-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C9A84C] shrink-0 mt-0.5" />
                <span className="text-xs text-white/40 leading-relaxed">H No. 14-25, Beside Union Bank, Sreeram Nagar Colony, Patancheru, Hyderabad 502319</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#C9A84C] shrink-0" />
                <span className="text-xs text-white/40">+91 95737 38080 (24/7)</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#C9A84C] shrink-0" />
                <span className="text-xs text-white/40">info@futuremedhospitals.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#C9A84C] shrink-0" />
                <span className="text-xs text-white/40">Open 24 Hours, 7 Days</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom rule */}
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#C9A84C]/20 to-transparent mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/25 tracking-wider">
          <p>© {new Date().getFullYear()} FutureMed Hospitals. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#C9A84C] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#C9A84C] transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
