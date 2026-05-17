import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Customizer3D } from "./components/Customizer3D";
import { Features } from "./components/Features";
import { OpenSource } from "./components/OpenSource";
import { Pricing } from "./components/Pricing";
import { Footer } from "./components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Customizer3D />
        <Features />
        <OpenSource />
        <Pricing />
      </main>
      <Footer />
    </>
  );
}
