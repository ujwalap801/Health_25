import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import About from "./components/About";
import Waitlist from "./components/Waitlist-2";
import Footer from "./components/Footer";
import { Toaster } from "@/components/ui/sonner";
import BackgroundAnimation from "./components/BackgroundAnimation";

export default function App() {
  return (
    <div className="min-h-screen relative overflow-hidden text-[#23423D]">
      <BackgroundAnimation/>
      <Navbar />
      <Hero />
      <Features />
      <About />
      <Waitlist />
      <Toaster richColors position="top-center" />
      <Footer />
    </div>
  );
}