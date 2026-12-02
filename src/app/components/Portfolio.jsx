"use client";

import { useState } from "react";
import About from "./About";
import Contact from "./Contact";
import Hero from "./Hero";
import Internship from "./Internship";
import Navbar from "./Navbar";
import Projects from "./Projects";
import TechStack from "./TechStack";
import WhatsAppButton from "./WhatsAppButton";

const VIEWS = {
  inicio: Hero,
  "sobre-mi": About,
  tecnologias: TechStack,
  proyectos: Projects,
  pasantia: Internship,
  contacto: Contact,
};

export default function Portfolio() {
  const [activeView, setActiveView] = useState("inicio");
  const ActiveView = VIEWS[activeView];

  return (
    <>
      <Navbar activeView={activeView} onSelect={setActiveView} />
      <div aria-hidden="true" className="h-14" />
      <main className="flex-1">
        <div key={activeView} className="view-enter">
          <ActiveView onNavigate={setActiveView} />
        </div>
      </main>
      <WhatsAppButton />
    </>
  );
}
