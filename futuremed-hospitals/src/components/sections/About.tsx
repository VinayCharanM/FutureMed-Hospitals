import { motion } from "framer-motion";
import { Users, Award, ShieldCheck, Stethoscope, CheckCircle2, Target, Eye } from "lucide-react";
import { AnimatedCounter } from "@/components/ui/animated-counter";

const stats = [
  { label: "Years of Service", value: 25, suffix: "+", icon: Award },
  { label: "Patients Treated", value: 100, suffix: "k+", icon: Users },
  { label: "Specialities", value: 20, suffix: "+", icon: Stethoscope },
  { label: "Expert Doctors", value: 50, suffix: "+", icon: ShieldCheck },
];

const values = [
  "Patient safety above everything else",
  "Transparency in every interaction",
  "Clinical excellence and innovation",
  "Compassionate, family-like care",
  "Affordable world-class treatments",
];

const pillars = [
  {
    icon: Target,
    label: "Our Mission",
    text: "To provide accessible, high-quality, and compassionate healthcare to every individual, driven by innovation and excellence.",
  },
  {
    icon: Eye,
    label: "Our Vision",
    text: "To be the most trusted healthcare institution in the region, recognized for clinical excellence and patient-centric care.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-28 bg-background relative overflow-hidden">
      {/* Decorative gold ambient */}
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-[#C9A84C]/4 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-[#C9A84C]/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6">

        {/* Section header */}
        <div className="text-center mb-20">
          <div className="section-pill mx-auto mb-5 inline-flex">
            <ShieldCheck className="w-3 h-3" /> About FutureMed Hospitals
          </div>
          <h2 className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-5 leading-tight">
            A Legacy of{" "}
            <span className="gold-text">Healing</span>{" "}
            and Care
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-light leading-relaxed">
            For over two decades, FutureMed Hospitals has been the most trusted name in healthcare across the Patancheru community and greater Hyderabad region.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-20 items-start">

          {/* ── Left: Text + Values ── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-muted-foreground text-lg mb-4 leading-relaxed font-light">
              FutureMed Hospitals has been a beacon of hope and health in the Patancheru community. We combine state-of-the-art technology with compassionate human care to deliver world-class medical treatments at every level.
            </p>
            <p className="text-muted-foreground text-base mb-10 leading-relaxed font-light">
              Our multidisciplinary team of expert physicians, surgeons, and caregivers works tirelessly — every single day — to ensure that every patient receives personalized attention and the best possible outcome.
            </p>

            {/* Core Values */}
            <div className="mb-12">
              <h3 className="font-serif text-2xl font-bold text-foreground mb-5">Our Core Values</h3>
              <ul className="space-y-3">
                {values.map((v, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07, duration: 0.4 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-5 h-5 rounded-full border border-[#C9A84C]/50 flex items-center justify-center shrink-0">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#C9A84C]" />
                    </div>
                    <span className="text-foreground/80 font-medium">{v}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="group relative overflow-hidden border border-[#C9A84C]/15 hover:border-[#C9A84C]/40 transition-all duration-300 p-6 bg-background"
                  >
                    {/* gold corner accent */}
                    <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl from-[#C9A84C]/10 to-transparent" />
                    <Icon className="w-5 h-5 text-[#C9A84C] mb-3" />
                    <div className="font-serif text-3xl font-bold text-foreground">
                      <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="text-xs text-muted-foreground mt-1 tracking-widest uppercase">{stat.label}</div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* ── Right: Banner + Mission/Vision ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            {/* NABH Banner */}
            <div className="relative overflow-hidden h-[220px]" style={{ background: "linear-gradient(135deg, #0B0F1A 0%, #141927 60%, #1E2640 100%)" }}>
              <div className="luxury-grid absolute inset-0 opacity-40" />
              {/* Gold border top */}
              <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8">
                <motion.div
                  animate={{ scale: [1, 1.06, 1] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                  className="w-14 h-14 border border-[#C9A84C]/40 flex items-center justify-center mb-4"
                  style={{ boxShadow: "0 0 30px rgba(201,168,76,0.15)" }}
                >
                  <ShieldCheck className="w-7 h-7 text-[#C9A84C]" />
                </motion.div>
                <h3 className="font-serif text-2xl font-bold text-white mb-2">NABH Committed</h3>
                <p className="text-white/45 text-sm max-w-xs font-light leading-relaxed">
                  Following national standards for patient safety, quality, and clinical excellence
                </p>
              </div>
              {/* Rotating rings */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-40 h-40 rounded-full border border-[#C9A84C]/8 animate-spin-slow" />
                <div className="absolute w-56 h-56 rounded-full border border-[#C9A84C]/5" style={{ animation: "spin-slow 35s linear infinite reverse" }} />
              </div>
            </div>

            {/* Mission + Vision */}
            {pillars.map((p, i) => {
              const Icon = p.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                  className="group relative border border-[#C9A84C]/12 hover:border-[#C9A84C]/35 transition-all duration-300 p-6 bg-background flex gap-5 items-start"
                >
                  {/* Left gold bar */}
                  <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#C9A84C] to-[#A07830]" />
                  <div className="w-11 h-11 bg-[#C9A84C]/10 border border-[#C9A84C]/25 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#C9A84C]" />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl font-bold text-foreground mb-2">{p.label}</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed font-light">{p.text}</p>
                  </div>
                </motion.div>
              );
            })}

            {/* Tags strip */}
            <div className="border border-[#C9A84C]/12 p-5 bg-background">
              <p className="text-[10px] font-bold text-[#C9A84C] uppercase tracking-[0.2em] mb-3">Committed to Standards</p>
              <div className="flex flex-wrap gap-2">
                {["ISO Certified", "24/7 Emergency", "Digital Records", "Transparent Billing"].map((tag) => (
                  <span key={tag} className="px-3 py-1 border border-[#C9A84C]/25 text-[#C9A84C] text-xs font-medium tracking-wider">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
