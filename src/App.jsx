import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import AnimatedBackground from './components/AnimatedBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Founder from './components/Founder';
import Education from './components/Education';
import Projects from './components/Projects';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useState } from 'react';

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="relative min-h-screen bg-[#07090e] text-slate-100 selection:bg-cyan-500 selection:text-black">
      {/* Interactive Custom Cursor */}
      <CustomCursor />

      {/* Preloader */}
      {loading && <Preloader onComplete={() => setLoading(false)} />}

      {/* Background & Progress */}
      <ScrollProgress />
      <AnimatedBackground />

      {/* Main Structure */}
      <Navbar />
      
      <main id="main-content" tabIndex="-1">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Founder />
        <Education />
        <Projects />
        <Services />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}