import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "next-themes";
import { useState, useEffect } from "react";

// Pages
import Home from "@/pages/home";
import AboutPage from "@/pages/about";
import Doctors from "@/pages/doctors";
import Specialities from "@/pages/specialities";
import FacilitiesPage from "@/pages/facilities";
import Contact from "@/pages/contact";
import Appointments from "@/pages/appointments";
import NotFound from "@/pages/not-found";

// Global Layout Components
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingActions from "@/components/layout/FloatingActions";
import LoadingScreen from "@/components/layout/LoadingScreen";

const queryClient = new QueryClient();

function Router() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/about" component={AboutPage} />
          <Route path="/doctors" component={Doctors} />
          <Route path="/specialities" component={Specialities} />
          <Route path="/facilities" component={FacilitiesPage} />
          <Route path="/contact" component={Contact} />
          <Route path="/appointments" component={Appointments} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" forcedTheme="dark">
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          {loading ? (
            <LoadingScreen />
          ) : (
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
              <Router />
            </WouterRouter>
          )}
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
