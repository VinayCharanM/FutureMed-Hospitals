import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Building2, HeartPulse, Stethoscope, Microscope, Beaker, Users, Activity, Bed } from "lucide-react";

const categories = ["All", "Building", "Rooms", "Labs", "Equipment"];

const images = [
  { id: 1, cat: "Building", icon: Building2, color: "from-blue-500/20 to-blue-600/20", text: "Main Hospital Building" },
  { id: 2, cat: "Rooms", icon: HeartPulse, color: "from-teal-500/20 to-teal-600/20", text: "Intensive Care Unit" },
  { id: 3, cat: "Rooms", icon: Stethoscope, color: "from-indigo-500/20 to-indigo-600/20", text: "Consultation Room" },
  { id: 4, cat: "Labs", icon: Microscope, color: "from-purple-500/20 to-purple-600/20", text: "Pathology Lab" },
  { id: 5, cat: "Equipment", icon: Activity, color: "from-rose-500/20 to-rose-600/20", text: "Advanced MRI Machine" },
  { id: 6, cat: "Building", icon: Users, color: "from-orange-500/20 to-orange-600/20", text: "Spacious Reception" },
  { id: 7, cat: "Rooms", icon: Bed, color: "from-cyan-500/20 to-cyan-600/20", text: "Private Patient Suite" },
  { id: 8, cat: "Labs", icon: Beaker, color: "from-fuchsia-500/20 to-fuchsia-600/20", text: "Diagnostic Center" },
  { id: 9, cat: "Equipment", icon: HeartPulse, color: "from-emerald-500/20 to-emerald-600/20", text: "Operation Theatre" },
];

export default function Gallery() {
  const [filter, setFilter] = useState("All");
  const [selectedImg, setSelectedImg] = useState<typeof images[0] | null>(null);

  const filtered = filter === "All" ? images : images.filter(img => img.cat === filter);

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Photo Gallery</h2>
          <p className="text-muted-foreground text-lg">
            Take a virtual tour of our state-of-the-art facilities and modern infrastructure.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                filter === cat 
                  ? "bg-primary text-primary-foreground shadow-md" 
                  : "bg-secondary/10 text-secondary-foreground hover:bg-secondary/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <AnimatePresence>
            {filtered.map((img) => {
              const Icon = img.icon;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={img.id}
                  onClick={() => setSelectedImg(img)}
                  className={`aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer bg-gradient-to-br ${img.color} flex flex-col items-center justify-center border hover:shadow-xl hover:-translate-y-1 transition-all group relative`}
                >
                  <Icon className="w-16 h-16 text-foreground/40 group-hover:scale-110 transition-transform mb-4" />
                  <span className="font-semibold text-foreground/70 group-hover:text-foreground transition-colors">{img.text}</span>
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors" />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <Dialog open={!!selectedImg} onOpenChange={() => setSelectedImg(null)}>
          <DialogContent className="max-w-4xl p-1 bg-transparent border-none shadow-none">
            <DialogTitle className="sr-only">Gallery Image Full View</DialogTitle>
            <DialogDescription className="sr-only">{selectedImg?.text}</DialogDescription>
            
            {selectedImg && (
              <div className={`w-full aspect-video rounded-3xl bg-gradient-to-br ${selectedImg.color} flex flex-col items-center justify-center relative overflow-hidden`}>
                <selectedImg.icon className="w-32 h-32 text-foreground/50 mb-8" />
                <h3 className="text-3xl font-bold text-foreground/80">{selectedImg.text}</h3>
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-6 py-2 bg-background/80 backdrop-blur-md rounded-full text-sm font-semibold">
                  {selectedImg.cat}
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
