import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { About } from "@/components/sections/About";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { ImmersiveExperience } from "@/components/sections/ImmersiveExperience";
import { MenuSection } from "@/components/sections/MenuSection";
import { Reservations } from "@/components/sections/Reservations";
import { Testimonials } from "@/components/sections/Testimonials";
import { VipPackages } from "@/components/sections/VipPackages";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-[1280px]">
        <Hero />
        <MenuSection />
        <About />
        <VipPackages />
        <ImmersiveExperience />
        <Testimonials />
        <Reservations />
        <Gallery />
      </main>
      <Footer />
    </>
  );
}
