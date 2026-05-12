import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Ecosystem from "@/components/Ecosystem";
import Sensemaking from "@/components/Sensemaking";
import LogoWall from "@/components/LogoWall";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-white selection:bg-yellow-accent/30 selection:text-navy">
      <Navbar />
      <Hero />
      <Ecosystem />
      <Sensemaking />
      <LogoWall />
      <Footer />
    </main>
  );
}
