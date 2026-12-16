"use client";

import type { MouseEvent } from "react";

export default function NavBar() {
  function scrollToSection(event: MouseEvent<HTMLAnchorElement>) {
    const hash = event.currentTarget.hash;
    const section = document.getElementById(hash.slice(1));

    if (!section) return;

    event.preventDefault();
    section.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
    window.history.pushState(null, "", hash);
  }

  return (
    <nav className="fixed w-full flex justify-between items-center px-6 py-4 bg-[#2B2016]">
      <div>
        <a href="#hero" onClick={scrollToSection} className="font-bold text-[#F5EFE6] text-xl font-slabo">
          Casa das Montanhas
        </a>
      </div>
      <div className="flex font-bold gap-6 text-[#FFFFFF]">
        <a href="#home" onClick={scrollToSection}>Início</a>
        <a href="#about" onClick={scrollToSection}>O espaço</a>
        <a href="#hospedagemeventos" onClick={scrollToSection}>Hospedagem</a> {/* TODO: Mudar href para hospedagem */}
        <a href="#hospedagemeventos" onClick={scrollToSection}>Eventos</a> {/* TODO: Mudar href para eventos*/}
        <a href="#features" onClick={scrollToSection}>Galeria</a> {/* TODO: Mudar href para galeria */}
        <a href="#bookings" onClick={scrollToSection}>Entrar</a>
      </div>
    </nav>
  );
}