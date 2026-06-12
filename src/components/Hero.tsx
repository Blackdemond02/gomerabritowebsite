/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MessageSquare, ArrowRight, Shield, Award, Clock } from 'lucide-react';
import { CONTACTO_GENERAL } from '../data';
import { assetUrl } from '../utils/assetUrl';

export default function Hero() {
  const handleScrollToGomas = () => {
    const element = document.getElementById('gomas');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const whatsappLink = `https://wa.me/${CONTACTO_GENERAL.phone}?text=${encodeURIComponent(CONTACTO_GENERAL.whatsappMessage)}`;

  return (
    <section id="inicio" className="relative min-h-screen pt-24 flex items-center justify-center overflow-hidden bg-slate-950">
      
      {/* Background Image of High Quality Wheel/Tire Showroom with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={assetUrl('assets/images/hero_tire_showroom_1781038591622.png')}
          alt="Gomera Brito Comercial Showroom"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center scale-105 animate-fade-in filter brightness-45 contrast-105"
        />
        {/* Colorful Modern Gradients on top */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-brand-blue/30 via-transparent to-brand-red/10"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16 md:py-24 text-center" id="hero-content-wrapper">
        
        {/* Top Tagline Badge */}
        <div className="inline-flex items-center gap-2 bg-brand-red/15 border border-brand-red/30 text-white font-medium text-xs md:text-sm px-4 py-1.5 rounded-full mb-8 animate-bounce" id="hero-badge">
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-red opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-red"></span>
          </span>
          <span className="uppercase tracking-wider font-bold">Líderes en Neumáticos y Servicios</span>
        </div>

        {/* Brand Main Heading Title */}
        <div className="max-w-4xl mx-auto mb-6">
          <h1 className="flex justify-center" id="hero-title">
            <img
              src={assetUrl('assets/images/gomera_brito_comercial_logo_blanco.png')}
              alt="Brito Polanco Comercial SRL"
              className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl h-auto object-contain"
            />
          </h1>
        </div>

        {/* Brand Subtitle and Value prop */}
        <div className="max-w-2xl mx-auto mb-10">
          <p className="text-slate-300 text-base sm:text-lg md:text-xl font-normal leading-relaxed" id="hero-subtitle">
            Venta de neumáticos nuevos y usados para todo tipo de vehículos. Garantizamos seguridad, alto rendimiento y los precios más competitivos del mercado.
          </p>
        </div>

        {/* Call to Actions CTA Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16" id="hero-ctas">
          <button
            onClick={handleScrollToGomas}
            className="w-full sm:w-auto bg-white hover:bg-slate-100 text-brand-blue font-bold px-8 py-4 rounded-xl transition-all duration-300 shadow-xl hover:shadow-white/5 hover:scale-105 flex items-center justify-center gap-2.5 cursor-pointer text-sm md:text-base group"
            id="hero-btn-ver-gomas"
          >
            <span>Ver Gomas</span>
            <ArrowRight className="w-4 h-4 text-brand-blue group-hover:translate-x-1 transition-transform" />
          </button>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-brand-red hover:bg-brand-red-hover text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 shadow-xl hover:shadow-brand-red/20 hover:scale-105 flex items-center justify-center gap-2.5 cursor-pointer text-sm md:text-base"
            id="hero-btn-whatsapp"
          >
            <MessageSquare className="w-5 h-5 fill-white text-brand-red" />
            <span>Contactar por WhatsApp</span>
          </a>
        </div>

        {/* Direct Trust Factors / Badges at bottom of Hero */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto border-t border-white/10 pt-10 text-left" id="hero-trust-elements">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-brand-red">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-white text-sm uppercase tracking-wide">Calidad Suprema</h3>
              <p className="text-xs text-slate-400 mt-1">Inspección certificada en gomas nuevas y usadas.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-brand-red">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-white text-sm uppercase tracking-wide">Precios Bajos</h3>
              <p className="text-xs text-slate-400 mt-1">Las mejores cotizaciones del país directas a usted.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-brand-red">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-white text-sm uppercase tracking-wide">Servicio Ágil</h3>
              <p className="text-xs text-slate-400 mt-1">Montura, reparación y balanceo en minutos.</p>
            </div>
          </div>
        </div>

        {/* Smooth scroll down indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-60 hover:opacity-100 transition-opacity cursor-pointer hidden md:flex" onClick={handleScrollToGomas}>
          <span className="text-[10px] text-white uppercase tracking-widest font-black">Explorar</span>
          <div className="w-6 h-10 border-2 border-white rounded-full p-1 flex justify-center">
            <div className="w-1.5 h-2 bg-brand-red rounded-full animate-bounce"></div>
          </div>
        </div>

      </div>
    </section>
  );
}
