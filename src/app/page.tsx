"use client"
import { useState } from "react";

import FeaturesSection from "./house-features/page";
import HeroSection from './hero/page'
import AboutSection from "./about/page";
import NavBar from "./components/NavBar";
import HospedagemEventosSection from "./hospedagem-eventos/page";
import AddressSection from "./address/page";

import { Uso } from "./hospedagem-eventos/page";
import BookingsForm from "./bookings-form/page";
import Footer from "./components/Footer";

export default function Home() {

  const [uso, setUso] = useState<Uso>('hospedagem');

  return (
      <main className="h-screen">
        <NavBar/>
        <HeroSection/>
        <FeaturesSection/>
        <AboutSection/>
        <HospedagemEventosSection uso={uso} setUso={setUso}/>
        <AddressSection/>
        <BookingsForm/>
        <Footer/>
      </main>
  );
}
