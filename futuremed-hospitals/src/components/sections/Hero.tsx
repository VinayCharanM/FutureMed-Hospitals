import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link } from "wouter";
import { ArrowRight, PhoneCall, ShieldPlus, Clock, Activity, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

function EcgLine() {
  return (
    <svg viewBox="0 0 600 60" className="w-full h-12 opacity-20" fill="none">
      <motion.path
        d="M0,30 L60,30 L80,30 L90,8 L100,52 L110,3 L120,57 L130,30 L160,30 L200,30 L220,30 L230,10 L240,50 L250,5 L260,55 L270,30 L310,30 L360,30 L380,30 L390,12 L400,48 L410,6 L420,54 L430,30 L480,30 L540,30 L600,30"
        stroke="#C9A84C"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2.5, ease: "easeInOut", repeat: Infinity, repeatDelay: 1.5 }}
      />
    </svg>
  );
}

const stats = [
  { val: "25+", label: "Years" },
  { val: "50+", label: "Doctors" },
  { val: "100k+", label: "Patients" },
  { val: "20+", label: "Specialities" },
];

const floatingCards = [
  { icon: Clock, title: "24/7", sub: "Emergency Care", delay: 0, pos: "top-20 right-[320px]", float: "animate-float" },
  { icon: ShieldPlus, title: "50+", sub: "Expert Doctors", delay: 0.5, pos: "top-[260px] right-4", float: "animate-float-delay" },
  { icon: Users, title: "100k+", sub: "Patients Served", delay: 1, pos: "bottom-28 right-[290px]", float: "animate-float-slow" },
  { icon: Activity, title: "Modern", sub: "Infrastructure", delay: 0.8, pos: "bottom-16 right-6", float: "animate-float" },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={ref} className="relative w-full min-h-[95vh] flex items-center overflow-hidden bg-[#0B0F1A]">

      {/* Hospital photo + layered overlays */}
      <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
        <img
          src="/hospital-bg.jpg"
          alt="FutureMed Hospitals — modern hospital facility"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Primary dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F1A]/97 via-[#0B0F1A]/85 to-[#0B0F1A]/60" />
        {/* Bottom fade */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F1A]/80 via-transparent to-transparent" />
        {/* Gold ambient glow */}
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-[#C9A84C]/8 rounded-full blur-[120px] pointer-events-none" />
        {/* Luxury grid */}
        <div className="luxury-grid absolute inset-0 opacity-30" />
      </motion.div>

      <div className="relative z-10 w-full container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center py-28 lg:py-0 lg:min-h-[95vh]">

        {/* ── Left Content ── */}
        <div className="max-w-2xl">

          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-7"
          >
            <div className="h-[1px] w-10 bg-gradient-to-r from-[#C9A84C] to-transparent" />
            <span className="text-[#C9A84C] text-xs font-semibold tracking-[0.25em] uppercase">
              Trusted Healthcare · Patancheru
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12 }}
            className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.05]"
          >
            Advanced<br />
            Healthcare<br />
            <span className="gold-text">With Compassion</span>
          </motion.h1>

          {/* Thin gold line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="origin-left h-[1.5px] w-16 bg-gradient-to-r from-[#C9A84C] to-[#E2C97A] mb-6"
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-base text-white/55 mb-10 leading-relaxed max-w-md font-light tracking-wide"
          >
            Providing world-class medical care, advanced diagnostics, emergency services, and specialized treatments for every patient at Patancheru, Hyderabad.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button
              asChild
              className="btn-gold border-0 h-13 px-8 text-xs font-bold tracking-[0.14em] uppercase rounded-none shadow-none"
            >
              <Link href="/appointments">
                Book Appointment <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-13 px-8 rounded-none border border-white/20 text-white/80 bg-transparent hover:border-[#C9A84C]/50 hover:text-[#C9A84C] transition-all text-xs tracking-[0.1em] uppercase font-medium"
            >
              <a href="tel:+919573738080">
                <PhoneCall className="mr-2 w-4 h-4 animate-heartbeat" />
                Emergency: +91 95737 38080
              </a>
            </Button>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap gap-0 mt-14 border-t border-white/8 pt-8"
          >
            {stats.map((s, i) => (
              <div key={s.label} className={`flex flex-col pr-8 ${i < stats.length - 1 ? "border-r border-white/10 mr-8" : ""}`}>
                <span className="font-serif text-3xl font-bold text-[#C9A84C] leading-none">{s.val}</span>
                <span className="text-white/40 text-xs tracking-widest uppercase mt-1">{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── Right Visual ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden lg:flex items-center justify-center min-h-[560px]"
        >
          {/* Outer ring */}
          <div className="absolute w-80 h-80 rounded-full border border-[#C9A84C]/10 animate-spin-slow" />
          <div className="absolute w-64 h-64 rounded-full border border-[#C9A84C]/8" style={{ animation: "spin-slow 35s linear infinite reverse" }} />

          {/* Centre badge */}
          <div className="relative w-52 h-52 rounded-full border border-[#C9A84C]/25 bg-[#0B0F1A]/60 backdrop-blur-xl flex items-center justify-center shadow-[0_0_60px_rgba(201,168,76,0.15),inset_0_0_40px_rgba(201,168,76,0.04)]">
            {/* Gold cross */}
            <svg viewBox="0 0 60 60" className="w-20 h-20">
              <motion.rect x="22" y="4" width="16" height="52" rx="2" fill="#C9A84C"
                initial={{ scaleY: 0 }} animate={{ scaleY: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }} style={{ transformOrigin: "center" }} />
              <motion.rect x="4" y="22" width="52" height="16" rx="2" fill="#C9A84C"
                initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, delay: 0.7 }} style={{ transformOrigin: "center" }} />
            </svg>
            {/* Pulse */}
            <motion.div
              className="absolute inset-0 rounded-full border border-[#C9A84C]/30"
              animate={{ scale: [1, 1.5, 2], opacity: [0.5, 0.2, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut" }}
            />
            <motion.div
              className="absolute inset-0 rounded-full border border-[#C9A84C]/20"
              animate={{ scale: [1, 1.5, 2], opacity: [0.4, 0.1, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut", delay: 0.8 }}
            />
          </div>

          {/* Floating info cards */}
          {floatingCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + card.delay * 0.2, duration: 0.5 }}
                className={`absolute ${card.pos} dark-glass rounded-sm px-4 py-3 flex items-center gap-3 shadow-xl ${card.float}`}
              >
                <div className="w-9 h-9 rounded-sm bg-[#C9A84C]/15 border border-[#C9A84C]/25 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-[#C9A84C]" />
                </div>
                <div>
                  <p className="font-bold text-white text-sm leading-none">{card.title}</p>
                  <p className="text-white/45 text-xs mt-0.5 tracking-wide">{card.sub}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* ECG line at bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none">
        <EcgLine />
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent z-20 pointer-events-none" />
    </section>
  );
}
