import { motion } from "framer-motion";
import { UserCheck, Clock, Building2, Microscope, HeartHandshake, IndianRupee, GraduationCap, FileCheck } from "lucide-react";

const features = [
  { icon: UserCheck, title: "Experienced Specialists", desc: "Renowned doctors across 20+ medical disciplines with decades of collective expertise." },
  { icon: Clock, title: "24/7 Emergency Care", desc: "Round-the-clock trauma care, ambulance support, and immediate intervention." },
  { icon: Building2, title: "Modern Infrastructure", desc: "State-of-the-art facilities designed for patient comfort, safety, and recovery." },
  { icon: Microscope, title: "Advanced Diagnostics", desc: "Precision imaging, pathology labs, and digital tools for accurate results." },
  { icon: HeartHandshake, title: "Patient-Centered Care", desc: "A compassionate approach that treats every patient with dignity — like family." },
  { icon: IndianRupee, title: "Affordable Healthcare", desc: "Transparent billing, insurance support, and cost-effective treatment plans." },
  { icon: GraduationCap, title: "Highly Trained Staff", desc: "Dedicated nursing and support teams with ongoing specialization training." },
  { icon: FileCheck, title: "Digital Health Records", desc: "Secure, instant access to your complete medical history from anywhere." },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] } },
};

export default function WhyChooseUs() {
  return (
    <section className="py-28 relative overflow-hidden" style={{ background: "linear-gradient(160deg, #07090F 0%, #0B0F1A 50%, #0F1526 100%)" }}>
      {/* Luxury grid */}
      <div className="luxury-grid absolute inset-0 opacity-50" />
      {/* Gold glow spots */}
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-[#C9A84C]/6 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[300px] h-[300px] bg-[#C9A84C]/5 rounded-full blur-[80px] pointer-events-none" />

      {/* Top gold rule */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C9A84C]/30 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <div className="section-pill mx-auto mb-5 inline-flex">
            Why Patients Choose Us
          </div>
          <h2 className="font-serif text-4xl md:text-6xl font-bold text-white mb-5 leading-tight">
            The FutureMed{" "}
            <span className="gold-text">Difference</span>
          </h2>
          <p className="text-white/40 text-base font-light leading-relaxed">
            We stand apart through clinical excellence, advanced technology, and genuine compassion — every single day.
          </p>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#C9A84C]/8"
        >
          {features.map((feature, i) => {
            const Icon = feature.icon;
            const num = String(i + 1).padStart(2, "0");
            return (
              <motion.div
                key={i}
                variants={cardVariants}
                whileHover={{ backgroundColor: "rgba(201,168,76,0.04)" }}
                className="group relative p-8 cursor-default overflow-hidden transition-colors duration-300"
                style={{ background: "rgba(11,15,26,0.95)" }}
              >
                {/* Hover gold top line */}
                <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-[#C9A84C] to-[#E2C97A] scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left" />

                {/* Number */}
                <div className="text-6xl font-bold text-white/4 group-hover:text-[#C9A84C]/8 transition-colors select-none leading-none font-serif mb-4">
                  {num}
                </div>

                {/* Icon */}
                <div className="w-11 h-11 border border-[#C9A84C]/20 group-hover:border-[#C9A84C]/50 flex items-center justify-center text-[#C9A84C] mb-5 transition-all duration-300 group-hover:bg-[#C9A84C]/8">
                  <Icon className="w-5 h-5" />
                </div>

                <h3 className="text-base font-semibold text-white mb-3 tracking-wide">{feature.title}</h3>
                <p className="text-white/38 text-sm leading-relaxed font-light">{feature.desc}</p>

                {/* Bottom gold corner */}
                <div className="absolute bottom-0 right-0 w-8 h-8 bg-gradient-to-tl from-[#C9A84C]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Bottom gold rule */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C9A84C]/30 to-transparent" />
    </section>
  );
}
