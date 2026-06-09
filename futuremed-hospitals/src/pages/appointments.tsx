import AppointmentSection from "@/components/sections/AppointmentSection";
import { Link } from "wouter";
import { ArrowRight, CalendarCheck } from "lucide-react";

export default function Appointments() {
  return (
    <div className="w-full pb-24">
      {/* Page Header */}
      <div className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-16 md:py-24 border-b">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-6">
            <CalendarCheck className="w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Book Your Consultation</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Schedule an appointment with our experts easily and securely.
          </p>
          <div className="flex items-center justify-center gap-2 text-sm font-medium">
            <Link href="/" className="text-primary hover:underline">Home</Link>
            <ArrowRight className="w-4 h-4 text-muted-foreground" />
            <span className="text-muted-foreground">Book Appointment</span>
          </div>
        </div>
      </div>
      
      {/* Booking Form Section */}
      <div className="pt-12">
        <AppointmentSection />
      </div>
    </div>
  );
}
