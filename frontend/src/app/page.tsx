import Hero from "../components/Hero";
import Features from "../components/Features";
import Intelligence from "../components/Intelligence";
import Infrastructure from "../components/Infrastructure";
import Scalability from "../components/Scalability";
import Pricing from "../components/Pricing";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="relative">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

      {/* Radial Gradient for Glow Effect */}
      <div className="absolute top-0 right-0 -mr-[40%] -mt-[20%] w-[80%] h-[80%] rounded-full bg-cyan-900/20 blur-[120px] pointer-events-none z-0"></div>

      <Hero />
      <Features />
      <Intelligence />
      <Infrastructure />
      <Scalability />
      <Pricing />
      <Footer />
    </div>
  );
}