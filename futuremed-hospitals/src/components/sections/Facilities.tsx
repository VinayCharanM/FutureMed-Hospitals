import { motion } from "framer-motion";
import { Bed, HeartPulse, Scissors, TestTube, Pill, Truck, Building, Activity, Monitor, Users } from "lucide-react";

const facilities = [
  { icon: HeartPulse, name: "Intensive Care Unit", desc: "State-of-the-art life support and continuous monitoring for critical patients." },
  { icon: Activity, name: "Emergency Department", desc: "24/7 trauma care with rapid response and zero waiting time protocols." },
  { icon: Scissors, name: "Operation Theatres", desc: "Modular, infection-free laminar-flow surgical suites with latest equipment." },
  { icon: TestTube, name: "Diagnostic Lab", desc: "NABL-accredited pathology with precise, rapid results round the clock." },
  { icon: Pill, name: "24/7 Pharmacy", desc: "Fully stocked in-house pharmacy with genuine, regulated medicines." },
  { icon: Truck, name: "Ambulance Service", desc: "ALS and BLS ambulances on standby with trained paramedics." },
  { icon: Bed, name: "Inpatient Rooms", desc: "Comfortable private and semi-private rooms designed for rapid recovery." },
  { icon: Monitor, name: "Digital Diagnostics", desc: "Latest X-Ray, high-field MRI, and multi-slice CT scanning." },
  { icon: Building, name: "Advanced Imaging", desc: "High-resolution ultrasound, 3D mammography, and nuclear imaging." },
  { icon: Users, name: "Patient Lounges", desc: "Spacious, calm, and hygienic waiting areas for patients and families." },
];

export default function Facilities() {
  return (
    <section id="facilities" className="py-24 bg-background relative overflow-hidden">
      {/* Ambient gold glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#C9A84C]/4 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#C9A84C]/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="section-pill mx-auto mb-5 inline-flex">
            <Building className="w-3 h-3" /> Our Infrastructure
          </div>
          <h2 className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-5 leading-tight">
            World-Class <span className="gold-text">Facilities</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Equipped with cutting-edge medical technology and modern infrastructure to deliver the highest standard of care.
          </p>
        </div>

        {/* Facilities grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {facilities.map((facility, i) => {
            const Icon = facility.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.06, duration: 0.5 }}
                className="group relative overflow-hidden border border-[#C9A84C]/12 hover:border-[#C9A84C]/45 transition-all duration-300 p-6 bg-[#141927] text-center cursor-default"
                style={{ boxShadow: "0 0 0 0 transparent" }}
                whileHover={{ boxShadow: "0 8px 40px rgba(201,168,76,0.08)" }}
              >
                {/* Gold corner accent */}
                <div className="absolute top-0 right-0 w-10 h-10 bg-gradient-to-bl from-[#C9A84C]/12 to-transparent" />
                <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-gradient-to-r from-[#C9A84C] to-[#E2C97A] transition-all duration-500 group-hover:w-full" />

                <div
                  className="w-14 h-14 mx-auto border border-[#C9A84C]/25 bg-[#C9A84C]/8 flex items-center justify-center mb-5 transition-all duration-300 group-hover:bg-[#C9A84C]/15 group-hover:border-[#C9A84C]/50"
                >
                  <Icon className="w-6 h-6 text-[#C9A84C]" />
                </div>

                <h3 className="font-serif text-base font-bold text-foreground mb-2 leading-tight">{facility.name}</h3>
                <p className="text-xs text-muted-foreground font-light leading-relaxed">{facility.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 border border-[#C9A84C]/15 p-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          style={{ background: "linear-gradient(135deg, #0B0F1A 0%, #141927 100%)" }}
        >
          {[
            { value: "10+", label: "Facilities" },
            { value: "24/7", label: "Emergency Care" },
            { value: "100%", label: "Digital Records" },
            { value: "NABH", label: "Committed" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="font-serif text-3xl font-bold text-[#C9A84C] mb-1">{stat.value}</div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-widest font-medium">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
