import { useState } from "react";
import Cursor from "./Cursor";
import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import Skills from "./Skills";
import Projects from "./Projects";
import Contact from "./Contact";
import Experience from "./Experience";
import FavoriteSongs from "./FavoriteSongs";
import Footer from "./Footer";
import ProjectDetail from "./ProjectDetail";

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    
    <>
      <Cursor/>
      {selectedProject && (
        <ProjectDetail project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
      <Navbar />
      <Hero />
      <main className="main-content">
        <About />
        <Skills />
        <Projects onProjectClick={setSelectedProject} />
        <Experience/>
        <FavoriteSongs/>
        <Contact/>
      </main>
    </>
  );
}