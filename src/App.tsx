import { LangProvider } from "./i18n";
import { Preloader } from "./components/Preloader";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { BigMarquee } from "./components/BigMarquee";
import { Services } from "./components/Services";
import { MenuSection } from "./components/MenuSection";
import { Gallery } from "./components/Gallery";
import { About } from "./components/About";
import { Feedbacks } from "./components/Feedbacks";
import { InstagramSection } from "./components/InstagramSection";
import { MapSection } from "./components/MapSection";
import { ReserveForm } from "./components/ReserveForm";
import { FAQ } from "./components/FAQ";
import { Footer } from "./components/Footer";
import { StickyBar } from "./components/StickyBar";

export default function App() {
  return (
    <LangProvider>
      <Preloader />
      <Header />
      <main>
        <Hero />
        <BigMarquee />
        <Services />
        <MenuSection />
        <BigMarquee reverse dark />
        <Gallery />
        <About />
        <Feedbacks />
        <InstagramSection />
        <MapSection />
        <ReserveForm />
        <FAQ />
      </main>
      <Footer />
      <StickyBar />
    </LangProvider>
  );
}
