"use client";

import { useState } from "react";

const LINKS = [
  { id: "inicio", label: "Inicio" },
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "tecnologias", label: "Tecnologías" },
  { id: "proyectos", label: "Proyectos" },
  { id: "pasantia", label: "Pasantía" },
  { id: "contacto", label: "Contacto" },
];

export default function Navbar({ activeView, onSelect }) {
  const [open, setOpen] = useState(false);

  function selectView(id) {
    onSelect(id);
    setOpen(false);
  }

  function renderLinks() {
    return LINKS.map((link) => (
      <li key={link.id}>
        <button
          type="button"
          aria-pressed={activeView === link.id}
          onClick={() => selectView(link.id)}
          className={`block w-full px-1 py-2 text-left transition-colors hover:text-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 ${
            activeView === link.id ? "text-emerald-400" : ""
          }`}
        >
          {link.label}
        </button>
      </li>
    ));
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/85 backdrop-blur-md">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6 font-mono text-sm">
        <button
          type="button"
          className="text-emerald-400 tracking-tight"
          onClick={() => selectView("inicio")}
        >
          camilo<span className="text-sky-400">.dev</span>
        </button>

        <ul className="hidden md:flex items-center gap-8 text-gray-300">
          {renderLinks()}
        </ul>

        <button
          type="button"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden flex flex-col gap-1.5 p-2 -mr-2"
        >
          <span
            className={`block h-0.5 w-6 bg-gray-200 transition-transform ${
              open ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-gray-200 transition-opacity ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-gray-200 transition-transform ${
              open ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      <ul
        id="mobile-navigation"
        className={`absolute inset-x-0 top-full flex-col gap-1 border-t border-white/10 bg-black px-6 py-4 font-mono text-sm text-gray-300 shadow-xl md:hidden ${
          open ? "flex" : "hidden"
        }`}
      >
        {renderLinks()}
      </ul>
    </header>
  );
}