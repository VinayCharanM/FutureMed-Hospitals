import { motion } from "framer-motion";
import { PhoneCall, Truck, Clock, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Emergency() {
  return (
    <section className="py-16 bg-destructive text-destructive-foreground relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          <div className="max-w-2xl text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 font-medium text-sm mb-6">
              <Clock className="w-4 h-4" />
              <span>Available 24/7 - 365 Days</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Medical Emergency? <br />We Are Ready.
            </h2>
            <p className="text-white/80 text-lg md:text-xl mb-8">
              State-of-the-art emergency department equipped to handle all types of trauma and critical care needs instantly.
            </p>
            
            <div className="flex flex-wrap justify-center lg:justify-start gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Truck className="w-5 h-5" />
                </div>
                <span className="font-semibold text-lg">Ambulance Support</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Activity className="w-5 h-5" />
                </div>
                <span className="font-semibold text-lg">Critical Care</span>
              </div>
            </div>
          </div>

          <motion.div 
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="bg-white text-destructive rounded-3xl p-8 md:p-12 text-center shadow-2xl w-full max-w-md"
          >
            <PhoneCall className="w-16 h-16 mx-auto mb-6 opacity-80" />
            <h3 className="text-xl font-bold text-slate-800 mb-2">Emergency Hotline</h3>
            <a href="tel:+919573738080" className="text-4xl md:text-5xl font-black block mb-6 hover:opacity-80 transition-opacity">
              +91 95737 38080
            </a>
            <Button size="lg" className="w-full h-14 text-lg rounded-xl bg-destructive hover:bg-destructive/90 text-white">
              Call Now
            </Button>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
