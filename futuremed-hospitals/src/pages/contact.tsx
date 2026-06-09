import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Contact() {
  return (
    <div className="w-full pb-24">
      {/* Page Header */}
      <div className="bg-slate-900 text-white py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            We are here to assist you. Reach out to us for appointments, emergency services, or general inquiries.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-12">
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Contact Information Cards */}
          <div className="lg:col-span-1 space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card p-8 rounded-2xl shadow-xl border"
            >
              <h3 className="text-2xl font-bold mb-6 text-foreground">Get In Touch</h3>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground mb-1">Our Location</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      H No. 14-25, Beside Union Bank, Sreeram Nagar Colony, Patancheru, Hyderabad, Telangana 502319
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-full bg-destructive/10 flex items-center justify-center text-destructive">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground mb-1">24/7 Emergency</h4>
                    <a href="tel:+919573738080" className="text-destructive font-semibold hover:underline text-lg">
                      +91 95737 38080
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground mb-1">Email Us</h4>
                    <a href="mailto:info@futuremedhospitals.com" className="text-muted-foreground hover:text-secondary text-sm">
                      info@futuremedhospitals.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground mb-1">Working Hours</h4>
                    <p className="text-muted-foreground text-sm font-semibold">
                      Open 24 Hours, 7 Days a week
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-card p-8 md:p-12 rounded-2xl shadow-xl border h-full flex flex-col"
            >
              <h3 className="text-2xl font-bold mb-2 text-foreground">Send Us a Message</h3>
              <p className="text-muted-foreground mb-8">Our support team will get back to you within 24 hours.</p>
              
              <form className="space-y-6 flex-1 flex flex-col" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Full Name</label>
                    <Input placeholder="John Doe" className="bg-background" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Phone Number</label>
                    <Input placeholder="+91 98765 43210" className="bg-background" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email Address</label>
                  <Input type="email" placeholder="john@example.com" className="bg-background" />
                </div>
                
                <div className="space-y-2 flex-1 flex flex-col">
                  <label className="text-sm font-medium">Your Message</label>
                  <Textarea 
                    placeholder="How can we help you?" 
                    className="bg-background flex-1 min-h-[150px] resize-none" 
                  />
                </div>
                
                <Button type="submit" size="lg" className="w-full sm:w-auto h-14 px-8 text-lg rounded-xl">
                  Send Message <Send className="ml-2 w-5 h-5" />
                </Button>
              </form>
            </motion.div>
          </div>
        </div>

        {/* Map Embed Placeholder */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-12 rounded-2xl overflow-hidden shadow-xl border aspect-[21/9] bg-slate-200 dark:bg-slate-800 relative flex items-center justify-center"
        >
          {/* This would be an actual iframe in production */}
          <div className="absolute inset-0 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=Patancheru,Telangana&zoom=14&size=1200x400&key=placeholder')] bg-cover bg-center opacity-50 blur-sm"></div>
          
          <div className="relative z-10 text-center p-6 bg-background/90 backdrop-blur-md rounded-2xl shadow-lg border max-w-md">
            <MapPin className="w-12 h-12 mx-auto text-primary mb-4" />
            <h3 className="text-xl font-bold mb-2">FutureMed Hospitals</h3>
            <p className="text-sm text-muted-foreground mb-4">G7GC+CF Patancheru, Telangana</p>
            <Button variant="outline" className="w-full">
              Get Directions
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
