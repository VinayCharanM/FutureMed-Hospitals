import { useEffect } from "react";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  { name: "Suresh Gupta", role: "General Medicine", initial: "S", rating: 5, text: "Excellent care and very professional doctors. The staff made sure I was comfortable throughout my entire stay. I felt genuinely looked after." },
  { name: "Lakshmi Devi", role: "Orthopedics Patient", initial: "L", rating: 5, text: "Best hospital in Patancheru area, highly recommended. They have all the advanced facilities and the doctors are outstanding specialists." },
  { name: "Mohammed Farhan", role: "Emergency Care", initial: "M", rating: 5, text: "Staff is very friendly and cooperative. The billing process was completely transparent with no hidden charges — rare to find today." },
  { name: "Kavitha Reddy", role: "Cardiology Patient", initial: "K", rating: 5, text: "Modern facilities and spotlessly clean environment. The doctors gave me enough time to explain my symptoms and never rushed." },
  { name: "Ravi Teja", role: "ICU Family Member", initial: "R", rating: 5, text: "My mother recovered quickly thanks to the dedicated ICU team. Eternally grateful for their round-the-clock commitment and expertise." },
  { name: "Anita Sharma", role: "Pediatrics Patient", initial: "A", rating: 5, text: "Very affordable and exceptional quality of care. It's rare to find such high medical standards at these reasonable, transparent prices." },
];

export default function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start", slidesToScroll: 1 });

  useEffect(() => {
    if (!emblaApi) return;
    const id = setInterval(() => emblaApi.scrollNext(), 4500);
    return () => clearInterval(id);
  }, [emblaApi]);

  return (
    <section className="py-28 relative overflow-hidden" style={{ background: "linear-gradient(160deg, #07090F 0%, #0B0F1A 100%)" }}>
      {/* Luxury grid */}
      <div className="luxury-grid absolute inset-0 opacity-40" />
      {/* Gold glows */}
      <div className="absolute top-0 left-1/3 w-[400px] h-[400px] bg-[#C9A84C]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C9A84C]/25 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C9A84C]/25 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="section-pill mx-auto mb-5 inline-flex">
            <Star className="w-3 h-3 fill-current" /> Patient Stories
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
            What Our Patients{" "}
            <span className="gold-text">Say</span>
          </h2>
          <p className="text-white/40 text-base font-light leading-relaxed">
            Real experiences from real patients — stories of healing, compassion, and exceptional care.
          </p>
        </motion.div>

        <div className="overflow-hidden cursor-grab active:cursor-grabbing" ref={emblaRef}>
          <div className="flex gap-6 pb-4">
            {testimonials.map((t, i) => (
              <div key={i} className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%] min-w-0">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="h-full border border-[#C9A84C]/12 hover:border-[#C9A84C]/35 transition-all duration-300 p-8 relative overflow-hidden group"
                  style={{ background: "rgba(14,18,30,0.8)" }}
                >
                  {/* Top hover accent */}
                  <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-[#C9A84C] to-[#E2C97A] scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left" />

                  {/* Quote icon */}
                  <div className="absolute top-6 right-6 opacity-[0.06]">
                    <Quote className="w-16 h-16 text-[#C9A84C]" />
                  </div>

                  {/* Stars */}
                  <div className="flex gap-1 mb-5">
                    {[...Array(t.rating)].map((_, j) => (
                      <Star key={j} className="w-3.5 h-3.5 fill-[#C9A84C] text-[#C9A84C]" />
                    ))}
                  </div>

                  <p className="text-white/55 leading-relaxed mb-7 relative z-10 text-sm font-light">
                    "{t.text}"
                  </p>

                  <div className="flex items-center gap-3 pt-5 border-t border-[#C9A84C]/10">
                    {/* Initial avatar */}
                    <div className="w-10 h-10 border border-[#C9A84C]/35 flex items-center justify-center font-bold text-[#C9A84C] text-sm shrink-0 font-serif">
                      {t.initial}
                    </div>
                    <div>
                      <h4 className="font-semibold text-white text-sm tracking-wide">{t.name}</h4>
                      <span className="text-xs text-white/35 tracking-wider">{t.role}</span>
                    </div>
                    <div className="ml-auto">
                      <span className="text-[10px] text-[#C9A84C] font-semibold border border-[#C9A84C]/30 px-2 py-1 tracking-widest uppercase">
                        Verified
                      </span>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        {/* Gold dot indicators */}
        <div className="flex justify-center gap-2 mt-10">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => emblaApi?.scrollTo(i)}
              className="w-6 h-[2px] bg-[#C9A84C]/25 hover:bg-[#C9A84C] transition-colors rounded-none"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
