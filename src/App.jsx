import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import AnimatedBackground from "./components/AnimatedBackground";
import BeforeAfter from "./components/BeforeAfter";
import Booking from "./components/Booking";
import Contact from "./components/Contact";
import CursorGlow from "./components/CursorGlow";
import DemoIntroPopup from "./components/DemoIntroPopup";
import Experience from "./components/Experience";
import FAQ from "./components/FAQ";
import FloatingCTA from "./components/FloatingCTA";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Hero from "./components/Hero";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import Packages from "./components/Packages";
import ScrollProgress from "./components/ScrollProgress";
import Services from "./components/Services";
import SmoothScroll from "./components/SmoothScroll";
import Stats from "./components/Stats";
import Team from "./components/Team";
import Testimonials from "./components/Testimonials";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 1450);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="luxury-shell">
      <LoadingScreen isLoading={isLoading} />
      <ScrollProgress />
      <CursorGlow />
      <AnimatedBackground />
      <SmoothScroll />
      <Navbar />
      <DemoIntroPopup />

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0.35 : 1 }}
        transition={{ duration: 0.6, delay: isLoading ? 0 : 0.08 }}
      >
        <Hero />
        <Services />
        <Experience />
        <Packages />
        <Gallery />
        <BeforeAfter />
        <Team />
        <Testimonials />
        <Stats />
        <FAQ />
        <Booking />
        <Contact />
      </motion.main>

      <Footer />
      <FloatingCTA />
    </div>
  );
}
