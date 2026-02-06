import CursorBeam from "@/components/CursorBeam";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SymptomSelector from "@/components/SymptomSelector";
import WallOfIntegrity from "@/components/WallOfIntegrity";
import SpecSheet from "@/components/SpecSheet";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative bg-grid-terminal min-h-screen">
      <CursorBeam />
      <Header />
      <main className="relative z-10">
        <Hero />
        <SymptomSelector />
        <WallOfIntegrity />
        <SpecSheet />
        <Footer />
      </main>
    </div>
  );
}
