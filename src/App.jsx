import React from "react";
import Navbar from "./components/Navbar";
import Herosection from "./components/Herosection";
import About from "./components/About";
import Skills from "./components/Skills";
import Project from "./components/Project";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";

function App() {
  return (
    <>
      <Navbar />
      <main className="w-full bg-black text-white px-6 py-2">
        <Herosection />
        <About />
        <Skills />
        <Project />
        <Contact />
        <Services />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}

export default App;
