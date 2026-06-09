import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, User, X, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";

export default function DoctorsSection() {
  const [selectedDoctor, setSelectedDoctor] = useState<typeof doctors[0] | null>(null);

  const doctors = [
    { name: "Dr. Ramesh Kumar", qual: "MBBS, MD", spec: "General Medicine", exp: "15 years", about: "Specializing in adult diseases, preventive healthcare, and managing complex medical conditions with a patient-centric approach." },
    { name: "Dr. Priya Sharma", qual: "MBBS, MS", spec: "General Surgery", exp: "12 years", about: "Expert in minimally invasive surgeries, laparoscopy, and emergency surgical interventions with an exceptional track record." },
    { name: "Dr. Anil Reddy", qual: "MBBS, MD, DM", spec: "Cardiology", exp: "18 years", about: "Renowned cardiologist with extensive experience in interventional cardiology, echocardiography, and heart failure management." },
    { name: "Dr. Sunita Patel", qual: "MBBS, MD", spec: "Pediatrics", exp: "10 years", about: "Compassionate pediatrician dedicated to child wellness, immunization, and treating acute and chronic childhood illnesses." },
    { name: "Dr. Venkat Rao", qual: "MBBS, MS, MCh", spec: "Orthopedics", exp: "14 years", about: "Leading orthopedic surgeon specializing in joint replacements, spine surgeries, and sports injuries rehabilitation." },
    { name: "Dr. Deepika Singh", qual: "MBBS, DGO, DNB", spec: "Gynecology", exp: "11 years", about: "Trusted gynecologist focusing on women's health, high-risk pregnancies, infertility treatments, and maternal care." },
  ];

  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Meet Our Experts</h2>
          <p className="text-muted-foreground text-lg">
            Our team of highly qualified and experienced doctors is dedicated to providing the best possible care.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctors.map((doctor, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-3xl overflow-hidden border shadow-sm hover:shadow-xl transition-all group flex flex-col h-full cursor-pointer"
              onClick={() => setSelectedDoctor(doctor)}
            >
              <div className="aspect-square bg-gradient-to-br from-primary/5 to-secondary/10 flex items-center justify-center relative overflow-hidden">
                <User className="w-32 h-32 text-primary/20" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="mb-4">
                  <h3 className="text-2xl font-bold text-card-foreground mb-1 group-hover:text-primary transition-colors">{doctor.name}</h3>
                  <p className="text-primary font-medium text-sm mb-2">{doctor.qual}</p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md">{doctor.spec}</span>
                    <span>•</span>
                    <span>{doctor.exp} Exp</span>
                  </div>
                </div>
                <div className="mt-auto pt-4 border-t">
                  <Button className="w-full rounded-xl" variant="outline" onClick={(e) => {
                    e.stopPropagation();
                    window.location.href = '/appointments';
                  }}>
                    Book Appointment
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button asChild size="lg" className="rounded-full">
            <Link href="/doctors">View All Doctors <ArrowRight className="ml-2 w-5 h-5" /></Link>
          </Button>
        </div>

        {/* Doctor Profile Modal */}
        <Dialog open={!!selectedDoctor} onOpenChange={(open) => !open && setSelectedDoctor(null)}>
          <DialogContent className="max-w-2xl p-0 overflow-hidden bg-card border-none rounded-3xl shadow-2xl">
            <DialogTitle className="sr-only">Doctor Profile</DialogTitle>
            <DialogDescription className="sr-only">Details about the doctor</DialogDescription>
            
            {selectedDoctor && (
              <div className="grid sm:grid-cols-5 h-full">
                <div className="sm:col-span-2 bg-gradient-to-br from-primary/10 to-secondary/20 flex flex-col items-center justify-center p-8 border-b sm:border-b-0 sm:border-r">
                  <div className="w-32 h-32 rounded-full bg-background flex items-center justify-center shadow-lg mb-6">
                    <User className="w-16 h-16 text-primary/40" />
                  </div>
                  <h3 className="text-2xl font-bold text-center mb-1">{selectedDoctor.name}</h3>
                  <p className="text-primary font-semibold mb-4 text-center">{selectedDoctor.spec}</p>
                  <div className="flex gap-2">
                    <a href="mailto:contact@futuremed.com" className="w-10 h-10 rounded-full bg-background flex items-center justify-center hover:bg-primary hover:text-white transition-colors shadow-sm">
                      <Mail className="w-4 h-4" />
                    </a>
                    <a href="tel:+919573738080" className="w-10 h-10 rounded-full bg-background flex items-center justify-center hover:bg-primary hover:text-white transition-colors shadow-sm">
                      <Phone className="w-4 h-4" />
                    </a>
                  </div>
                </div>
                <div className="sm:col-span-3 p-8 flex flex-col justify-center">
                  <h4 className="font-bold text-lg mb-2">Qualifications</h4>
                  <p className="text-muted-foreground mb-6">{selectedDoctor.qual}</p>
                  
                  <h4 className="font-bold text-lg mb-2">Experience</h4>
                  <p className="text-muted-foreground mb-6">{selectedDoctor.exp}</p>
                  
                  <h4 className="font-bold text-lg mb-2">About</h4>
                  <p className="text-muted-foreground mb-8 leading-relaxed">
                    {selectedDoctor.about}
                  </p>
                  
                  <div className="mt-auto">
                    <Button asChild size="lg" className="w-full rounded-xl">
                      <Link href="/appointments">Book Appointment Now</Link>
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
