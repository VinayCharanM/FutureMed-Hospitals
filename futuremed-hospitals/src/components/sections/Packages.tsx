import { motion } from "framer-motion";
import { Link } from "wouter";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Packages() {
  const packages = [
    {
      name: "General Health Checkup",
      price: "999",
      features: ["Basic Blood Tests", "Vital Signs", "Physician Consultation", "Urine Analysis"],
      popular: false,
    },
    {
      name: "Executive Health Checkup",
      price: "2,499",
      features: ["Comprehensive Blood Panel", "ECG", "Chest X-Ray", "Specialist Consultation", "Ultrasound Abdomen"],
      popular: true,
    },
    {
      name: "Women's Health Package",
      price: "1,999",
      features: ["Gynaecological Checkup", "Hormonal Panel", "Bone Density", "Pap Smear", "Breast Examination"],
      popular: false,
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Preventive Health Packages</h2>
          <p className="text-muted-foreground text-lg">
            Proactive healthcare tailored to your needs. Early detection is the best prevention.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {packages.map((pkg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative bg-card rounded-3xl border ${pkg.popular ? 'border-primary shadow-2xl scale-105 z-10' : 'shadow-sm hover:shadow-lg'} p-8 flex flex-col`}
            >
              {pkg.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground text-sm font-bold px-4 py-1 rounded-full uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              
              <h3 className="text-2xl font-bold text-card-foreground mb-2">{pkg.name}</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-extrabold text-foreground">₹{pkg.price}</span>
              </div>
              
              <div className="space-y-4 mb-8 flex-1">
                {pkg.features.map((feature, j) => (
                  <div key={j} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
              
              <Button asChild className="w-full rounded-xl" variant={pkg.popular ? "default" : "outline"}>
                <Link href="/appointments">Book Now</Link>
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
