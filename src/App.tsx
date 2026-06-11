/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import Nosotros from './components/Nosotros';
import GomasGallery from './components/GomasGallery';
import Servicios from './components/Servicios';
import Contacto from './components/Contacto';
import Footer from './components/Footer';
import WhatsappButton from './components/WhatsappButton';

export default function App() {
  return (
    <div className="relative min-h-screen bg-slate-50 flex flex-col text-slate-800 selection:bg-brand-red selection:text-white" id="main-scroller">
      
      {/* 1. Header / Navigation (Sticky Navbar) */}
      <Header />

      <main className="flex-grow">
        
        {/* 2. Hero Section (Inicio) - custom banner & title props */}
        <Hero />

        {/* 3. Nosotros Section - elegant corporate grid & values cards */}
        <Nosotros />

        {/* 4. Gomas Section - interactive brand selector/filtered gallery */}
        <GomasGallery />

        {/* 5. Servicios Section - detailed icons & titles cards */}
        <Servicios />

        {/* 6. Contacto Section - 2-columns (info & map) + custom interactive WA form */}
        <Contacto />

      </main>

      {/* 7. Footer - logo, quick links, schedule & copyrights */}
      <Footer />

      {/* 8. WhatsApp Floating CTA button */}
      <WhatsappButton />

    </div>
  );
}

