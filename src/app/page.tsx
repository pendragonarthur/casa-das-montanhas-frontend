"use client"
import { useState } from "react";

import FeaturesSection from "./features/page";
import HeroSection from './hero/page'
import AboutSection from "./about/page";
import NavBar from "./components/NavBar";
import HospedagemEventosSection from "./hospedagem-eventos/page";
import AddressSection from "./address/page";

import { Uso } from "./hospedagem-eventos/page";

export default function Home() {

  const [uso, setUso] = useState<Uso>('hospedagem');

  return (
      <main className="h-screen">
        <NavBar/>
        <HeroSection/>
        <AboutSection/>
        <HospedagemEventosSection uso={uso} setUso={setUso}/>
        <FeaturesSection/>
        <AddressSection/>
        {/* TODO: ADD FORM DE RESERVA */}
      </main>
  );
}
