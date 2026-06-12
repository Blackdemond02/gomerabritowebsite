/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X, Phone, Clock, MessageSquare } from 'lucide-react';
import { CONTACTO_GENERAL } from '../data';
import { assetUrl } from '../utils/assetUrl';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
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
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top bar (Hidden on scroll for a more compact sticky header) */}
      <div className={`bg-brand-blue text-white text-xs py-2 px-4 transition-all duration-300 flex flex-col sm:flex-row justify-between items-center gap-2 ${isScrolled ? 'h-0 py-0 overflow-hidden opacity-0' : 'opacity-100'}`}>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5" id="header-phone-top">
            <Phone className="w-3.5 h-3.5 text-brand-red" />
            <span className="font-medium">{CONTACTO_GENERAL.phoneDisplay}</span>
          </span>
          <span className="h-3 w-px bg-blue-400/40 hidden sm:inline"></span>
          <span className="flex items-center gap-1.5" id="header-hours-top">
            <Clock className="w-3.5 h-3.5 text-brand-red" />
            <span>{CONTACTO_GENERAL.hours}</span>
          </span>
        </div>
        <div className="text-blue-100 font-medium text-[11px] uppercase tracking-wider hidden md:block">
          ¡Seguridad y Confianza para su Camino!
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav id="sticky-navbar" className={`transition-all duration-300 border-b ${isScrolled ? 'bg-white shadow-md border-slate-100 py-3' : 'bg-white/95 backdrop-blur-md border-transparent py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 flex justify-between items-center">
          
          {/* Logo Brand Brand */}
          <a href="#inicio" onClick={(e) => { e.preventDefault(); handleScrollTo('inicio'); }} className="flex items-center group cursor-pointer" id="brand-logo">
            <img 
              src={assetUrl('assets/images/gomera_brito_comercial_logo.png')} 
              alt="Gomera Brito Comercial Logo" 
              className="h-14 md:h-20 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-8" id="desktop-menu-links">
            <ul className="flex items-center gap-8 font-bold text-slate-700 text-[15px] uppercase tracking-wide">
              {['inicio', 'nosotros', 'gomas', 'servicios', 'contacto'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item}`}
                    onClick={(e) => { e.preventDefault(); handleScrollTo(item); }}
                    className="hover:text-brand-red transition-colors duration-200 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-brand-red after:transition-all after:duration-300 hover:after:w-full"
                  >
                    {item === 'gomas' ? 'Galería' : item}
                  </a>
                </li>
              ))}
            </ul>

            {/* CTA Button */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-red hover:bg-brand-red-hover text-white text-[13px] font-black uppercase tracking-wider py-3.5 px-7 rounded-full shadow-lg hover:shadow-xl hover:shadow-brand-red/20 transition-all duration-300 flex items-center gap-2 group cursor-pointer"
              id="header-cta-whatsapp"
            >
              <MessageSquare className="w-5 h-5 fill-white text-brand-red" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-slate-600 hover:text-brand-red transition-colors rounded-lg hover:bg-slate-50"
            aria-label="Abrir menú"
            id="mobile-menu-btn"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Flyout Menu */}
        <div
          className={`lg:hidden fixed inset-x-0 bg-white/95 backdrop-blur-md shadow-lg border-b border-slate-100 transition-all duration-300 ease-in-out z-40 ${isOpen ? 'top-[57px] opacity-100 h-auto py-6 visible' : 'top-[-200px] opacity-0 h-0 invisible'}`}
          id="mobile-menu-container"
        >
          <div className="px-4 space-y-4">
            <ul className="space-y-3 font-semibold text-slate-700 text-base" id="mobile-menu-links">
              {['inicio', 'nosotros', 'gomas', 'servicios', 'contacto'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item}`}
                    onClick={(e) => { e.preventDefault(); handleScrollTo(item); }}
                    className="block py-2 px-3 hover:bg-slate-50 rounded-lg hover:text-brand-red capitalize transition-colors"
                  >
                    {item === 'gomas' ? 'Galería' : item}
                  </a>
                </li>
              ))}
            </ul>
            <div className="h-px bg-slate-100 my-2"></div>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-brand-red hover:bg-brand-red-hover text-white text-center font-bold py-3 px-4 rounded-xl shadow-md transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              id="mobile-menu-whatsapp-btn"
            >
              <MessageSquare className="w-5 h-5 fill-white text-brand-red" />
              <span>Contáctanos por WhatsApp</span>
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
