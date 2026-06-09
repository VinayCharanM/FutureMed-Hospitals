import About from "@/components/sections/About";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <div className="w-full pb-24">
      {/* Page Header */}
      <div
        className="relative py-20 md:py-28 border-b border-[#C9A84C]/15 overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0B0F1A 0%, #141927 60%, #1E2640 100%)" }}
      >
        {/* Gold top line */}
        <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent" />
        {/* Ambient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#C9A84C]/5 rounded-full blur-[80px] pointer-events-none" />

        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 border border-[#C9A84C]/30 px-4 py-1.5 text-[10px] font-bold text-[#C9A84C] uppercase tracking-[0.25em] mb-6">
              Who We Are
            </div>
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-white mb-5 leading-tight">
              About <span style={{ color: "#C9A84C" }}>FutureMed</span> Hospitals
            </h1>
            <p className="text-white/50 text-lg max-w-2xl mx-auto mb-8 font-light leading-relaxed">
              Over two decades of clinical excellence, compassionate care, and unwavering commitment to your health.
            </p>
            <div className="flex items-center justify-center gap-2 text-sm font-medium">
              <Link href="/" className="text-[#C9A84C] hover:text-[#E2C97A] transition-colors">Home</Link>
              <ArrowRight className="w-4 h-4 text-white/30" />
              <span className="text-white/40">About</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <About />
      <WhyChooseUs />
    </div>
  );
}
