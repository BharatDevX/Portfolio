import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Cursor from "./components/Cursor";
import ParticleBackground from "./components/ParticleBackground";
import Loader from "./components/Loader";
import useScrollAnimations from "./hooks/useScrollAnimation";
import ScrollRobot from "../src/components/ScrollRobot";
function App() {
  useScrollAnimations();

  return (
    <>
      <Loader />
      <Cursor />

      {/* Ambient effects */}
      <div className="glow-orb glow-orb-1" />
      <div className="glow-orb glow-orb-2" />
      <div className="grid-overlay" />
      <div className="noise-overlay" />

      <ParticleBackground />
  <ScrollRobot />
      {/* Availability badge */}
      <div className="availability-strip">
        <span className="avail-dot" />
        Available for hire
      </div>

      <Navbar />
      <Hero />

      <div className="section-divider" />
      <About />

      <div className="section-divider" />
      <Skills />

      <div className="section-divider" />
      <Projects />

      <div className="section-divider" />
      <Experience />

      <div className="section-divider" />
      <Contact />

      <Footer />
    </>
  );
}

export default App;