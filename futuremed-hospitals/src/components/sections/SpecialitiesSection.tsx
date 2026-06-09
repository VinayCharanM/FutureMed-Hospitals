import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Stethoscope, Activity, Bone, HeartPulse, Baby, Heart, Brain, Dna, Ear, Wind, Beaker, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";

const specialities = [
  { icon: Stethoscope, name: "General Medicine", desc: "Comprehensive care for adult diseases and chronic conditions" },
  { icon: Activity, name: "General Surgery", desc: "Advanced laparoscopic and open surgical interventions" },
  { icon: Bone, name: "Orthopedics", desc: "Bone, joint, spine surgery and sports injury rehabilitation" },
  { icon: HeartPulse, name: "Cardiology", desc: "Complete heart, vascular care and interventional procedures" },
  { icon: Baby, name: "Pediatrics", desc: "Expert healthcare for infants, children, and adolescents" },
  { icon: Heart, name: "Gynecology", desc: "Women's health, obstetrics, and reproductive medicine" },
  { icon: Brain, name: "Neurology", desc: "Brain, nervous system disorders and stroke management" },
  { icon: Dna, name: "Dermatology", desc: "Skin, hair, nail disorders and aesthetic dermatology" },
  { icon: Ear, name: "ENT", desc: "Ear, nose and throat specialists for all age groups" },
  { icon: Wind, name: "Pulmonology", desc: "Respiratory diseases, asthma, COPD and lung health" },
  { icon: Beaker, name: "Gastroenterology", desc: "Digestive system disorders, endoscopy and liver diseases" },
  { icon: Truck, name: "Emergency Medicine", desc: "Critical care, trauma and rapid emergency intervention" },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] } },
};

export default function SpecialitiesSection() {
  return (
    <section className="py-28 bg-background relative overflow-hidden">
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-[#C9A84C]/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div className="max-w-xl">
            <div className="section-pill mb-5">
              <HeartPulse className="w-3 h-3" /> Centres of Excellence
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-3 leading-tight">
              Our Medical{" "}
              <span className="gold-text">Specialities</span>
            </h2>
            <p className="text-muted-foreground text-base font-light leading-relaxed">
              Comprehensive care under one roof, equipped with advanced technology and led by expert physicians.
            </p>
          </div>
          <Button
            asChild
            variant="outline"
            className="hidden md:flex rounded-none border border-[#C9A84C]/40 text-[#C9A84C] hover:bg-[#C9A84C] hover:text-black transition-all text-xs tracking-widest uppercase font-semibold h-11 px-6"
          >
            <Link href="/specialities">View All <ArrowRight className="ml-2 w-4 h-4" /></Link>
          </Button>
        </motion.div>

        {/* Cards — grid with gap-px luxury style */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px bg-[#C9A84C]/10"
        >
          {specialities.map((spec, i) => {
            const Icon = spec.icon;
            return (
              <motion.div
                key={i}
                variants={cardVariants}
                className="group relative p-7 bg-background hover:bg-[#C9A84C]/3 transition-colors duration-300 cursor-pointer overflow-hidden"
              >
                {/* Top gold hover line */}
                <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-[#C9A84C] to-[#E2C97A] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                {/* Giant ghost icon */}
                <div className="absolute -bottom-3 -right-3 text-[#C9A84C]/4 group-hover:text-[#C9A84C]/8 transition-colors duration-300">
                  <Icon className="w-24 h-24" />
                </div>

                {/* Icon badge */}
                <div className="relative w-12 h-12 border border-[#C9A84C]/20 group-hover:border-[#C9A84C]/60 group-hover:bg-[#C9A84C]/8 flex items-center justify-center text-[#C9A84C] mb-5 transition-all duration-300">
                  <Icon className="w-5 h-5" />
                </div>

                <h3 className="text-base font-semibold text-foreground mb-2 group-hover:text-[#C9A84C] transition-colors tracking-wide">{spec.name}</h3>
                <p className="text-muted-foreground text-xs leading-relaxed mb-5 font-light">{spec.desc}</p>

                <Link
                  href="/specialities"
                  className="inline-flex items-center text-xs font-semibold text-[#C9A84C] tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-1 group-hover:translate-y-0"
                >
                  Learn More <ArrowRight className="ml-1 w-3.5 h-3.5" />
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="mt-6 text-center md:hidden">
          <Button asChild variant="outline" className="rounded-none border border-[#C9A84C]/40 text-[#C9A84C] text-xs tracking-widest uppercase font-semibold">
            <Link href="/specialities">View All Specialities <ArrowRight className="ml-2 w-4 h-4" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
