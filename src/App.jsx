import BackgroundFX from "./components/BackgroundFX";
import Spotlight from "./components/Spotlight";
import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Reviews from "./components/Reviews";
import Quote from "./components/Quote";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";

export default function App() {
  return (
    <>
      <BackgroundFX />
      <Spotlight />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Projects />
        <Skills />
        <Reviews />
        <Quote />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
