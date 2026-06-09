import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import SpecialitiesSection from "@/components/sections/SpecialitiesSection";
import DoctorsSection from "@/components/sections/DoctorsSection";
import Facilities from "@/components/sections/Facilities";
import Packages from "@/components/sections/Packages";
import Emergency from "@/components/sections/Emergency";
import AppointmentSection from "@/components/sections/AppointmentSection";
import Testimonials from "@/components/sections/Testimonials";
import Gallery from "@/components/sections/Gallery";
import Blog from "@/components/sections/Blog";

export default function Home() {
  return (
    <div className="w-full">
      <Hero />
      <About />
      <WhyChooseUs />
      <SpecialitiesSection />
      <DoctorsSection />
      <Facilities />
      <Packages />
      <Emergency />
      <AppointmentSection />
      <Testimonials />
      <Gallery />
      <Blog />
    </div>
  );
}
