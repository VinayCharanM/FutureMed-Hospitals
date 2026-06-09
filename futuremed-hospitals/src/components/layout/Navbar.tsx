import { useState, useEffect, useCallback } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", path: "/", hash: null },
  { name: "About", path: "/about", hash: null },
  { name: "Specialities", path: "/specialities", hash: null },
  { name: "Doctors", path: "/doctors", hash: null },
  { name: "Facilities", path: "/facilities", hash: null },
  { name: "Contact", path: "/contact", hash: null },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location, navigate] = useLocation();

  const handleNavClick = useCallback((e: React.MouseEvent, path: string, hash: string | null) => {
    if (hash) {
      e.preventDefault();
      // If we're not on the home page, navigate there first then scroll
      if (location !== "/") {
        navigate(path);
        setTimeout(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      } else {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [location, navigate]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
      const totalHeight = document.body.scrollHeight - window.innerHeight;
      setScrollProgress(totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-500 ${
          isScrolled
            ? "bg-[#0B0F1A]/95 backdrop-blur-xl border-b border-[#C9A84C]/15 shadow-[0_4px_30px_rgba(0,0,0,0.4)]"
            : "bg-transparent border-b border-white/5"
        }`}
      >
        {/* Gold scroll progress bar */}
        <div
          className="absolute bottom-0 left-0 h-[1.5px] bg-gradient-to-r from-[#A07830] via-[#E2C97A] to-[#A07830] transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />

        <div className="container mx-auto px-6 h-20 flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="relative w-10 h-10 rounded-sm bg-gradient-to-br from-[#C9A84C] to-[#A07830] flex items-center justify-center shadow-[0_0_20px_rgba(201,168,76,0.3)] group-hover:shadow-[0_0_30px_rgba(201,168,76,0.5)] transition-shadow duration-300">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="white">
                <path d="M12 2L12 22M2 12L22 12" stroke="white" strokeWidth="3" strokeLinecap="round"/>
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-[1.1rem] font-bold leading-tight text-white tracking-widest uppercase" style={{ fontFamily: "'Cormorant Garamond', serif", letterSpacing: "0.12em" }}>
                FutureMed
              </span>
              <span className="text-[8px] font-semibold text-[#C9A84C] uppercase tracking-[0.3em] leading-none">
                Hospitals
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = !link.hash && location === link.path;
              return (
                <Link
                  key={link.name}
                  href={link.hash ? `${link.path}#${link.hash}` : link.path}
                  onClick={(e) => handleNavClick(e, link.path, link.hash)}
                  className={`relative px-4 py-2 text-[0.8rem] font-medium tracking-wider uppercase transition-colors duration-200 ${
                    isActive
                      ? "text-[#C9A84C]"
                      : "text-white/60 hover:text-white/90"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="nav-gold-line"
                      className="absolute bottom-0 left-4 right-4 h-[1.5px] bg-gradient-to-r from-[#C9A84C] to-[#E2C97A] rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:+919573738080"
              className="flex items-center gap-2 text-[0.78rem] text-white/70 hover:text-[#C9A84C] transition-colors font-medium tracking-wide"
            >
              <PhoneCall className="w-3.5 h-3.5 animate-heartbeat text-[#C9A84C]" />
              +91 95737 38080
            </a>

            <Button
              asChild
              className="btn-gold rounded-none h-10 px-6 text-xs font-bold tracking-[0.12em] uppercase border-0 shadow-none"
            >
              <Link href="/appointments">Book Appointment</Link>
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex md:hidden items-center justify-center w-10 h-10 text-white/70 hover:text-[#C9A84C] transition-colors"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileMenuOpen ? (
                <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <X className="h-5 w-5" />
                </motion.div>
              ) : (
                <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <Menu className="h-5 w-5" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="fixed top-20 left-0 right-0 z-30 bg-[#0B0F1A]/98 backdrop-blur-xl border-b border-[#C9A84C]/15 md:hidden overflow-hidden"
          >
            <nav className="flex flex-col px-6 py-8 space-y-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.hash ? `${link.path}#${link.hash}` : link.path}
                    onClick={(e) => { handleNavClick(e, link.path, link.hash); setMobileMenuOpen(false); }}
                    className={`block text-sm font-medium px-4 py-3 uppercase tracking-widest border-b border-white/5 transition-colors ${
                      !link.hash && location === link.path
                        ? "text-[#C9A84C]"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <div className="pt-6 flex flex-col gap-3">
                <a href="tel:+919573738080" className="flex items-center justify-center gap-2 p-3 border border-[#C9A84C]/30 text-[#C9A84C] font-semibold text-sm tracking-wide rounded-none">
                  <PhoneCall className="w-4 h-4" /> +91 95737 38080
                </a>
                <Button asChild className="btn-gold border-0 rounded-none text-xs tracking-widest uppercase font-bold">
                  <Link href="/appointments" onClick={() => setMobileMenuOpen(false)}>
                    Book Appointment
                  </Link>
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
