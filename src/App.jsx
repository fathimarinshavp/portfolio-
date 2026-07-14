import React, { useState } from "react";
import Home from "./Component/Home";
import Nav from "./Component/Nav";
import About from "./Component/About";
import Contact from "./Component/Contact";
import Skills from "./Component/Skills";
import Projects from "./Component/Projects";

function App() {
  const [activePage, setActivePage] = useState("home");

  return (
    <div className="bg-[#faf8f5] text-[#2e312f] min-h-screen flex flex-col">
      <Nav activePage={activePage} setActivePage={setActivePage} />
      
      <main className="flex-grow">
        {activePage === "home" ? (
          <>
            <Home setActivePage={setActivePage} />
            <About />
            <Skills />
            <Projects />
            <Contact />
          </>
        ) : activePage === "about" ? (
          <About />
        ) : activePage === "skills" ? (
          <Skills />
        ) : activePage === "projects" ? (
          <Projects />
        ) : activePage === "contact" ? (
          <Contact />
        ) : null}
      </main>
    </div>
  );
}

export default App;
