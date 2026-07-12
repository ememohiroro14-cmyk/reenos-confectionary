"use client";

import { useEffect, useState } from "react";
import Loader from "@/app/components/Loader";
import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import About from "@/app/components/About";
import Products from "@/app/components/Products";
import WhyChoose from "@/app/components/WhyChoose";
import HealthyLiving from "@/app/components/HealthyLiving";
import Stockists from "@/app/components/Stockists";
import Gallery from "@/app/components/Gallery";
import Contact from "@/app/components/Contact";
import FloatingWhatsApp from "@/app/components/FloatingWhatsApp";
import Footer from "@/app/components/Footer";
import BackToTop from "@/app/components/BackToTop";

export default function Home() {

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => clearTimeout(timer);

  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <WhyChoose />
      <Products />
      <HealthyLiving />
      <Stockists />
      <Gallery />
      <Contact />
      <FloatingWhatsApp />
      <BackToTop />
      <Footer />
    </main>
  );
}