/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Phone, Clock, Mail, ChevronRight, MessageSquare } from 'lucide-react';
import { CONTACTO_GENERAL } from '../data';
import { assetUrl } from '../utils/assetUrl';

export default function Footer() {
  const handleScrollTo = (id: string) => {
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

  const currentYear = new Date().getFullYear();
  const whatsappLink = `https://wa.me/${CONTACTO_GENERAL.phone}?text=${encodeURIComponent(CONTACTO_GENERAL.whatsappMessage)}`;

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 pt-16 pb-8" id="footer-section">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">

        {/* Main Grid structure */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/5" id="footer-links-grid">

          {/* Column 1: Company Profile Logo */}
          <div className="space-y-4" id="footer-col-brand">
            <div className="flex items-center" id="footer-brand-logo">
              <img
                src={assetUrl('assets/images/gomera_brito_comercial_logo_blanco.png')}
                alt="Gomera Brito Comercial Logo"
                className="h-16 md:h-20 w-auto object-contain"
              />
            </div>

            <p className="text-slate-500 text-xs leading-relaxed max-w-sm">
              Su aliado experto en neumáticos nuevos y usados en República Dominicana. Es nuestro deber garantizar la excelencia, servicio ágil y máxima seguridad en cada una de sus rodaduras.
            </p>
          </div>

          {/* Column 2: Quick Links (Enlaces rápidos) */}
          <div className="space-y-4" id="footer-col-links">
            <h4 className="font-heading font-bold text-white text-xs uppercase tracking-widest border-l-2 border-brand-red pl-3">
              Enlaces Rápidos
            </h4>
            <ul className="space-y-2 text-xs" id="footer-quick-links-ul">
              {[
                { label: 'Inicio', target: 'inicio' },
                { label: 'Nosotros', target: 'nosotros' },
                { label: 'Galería', target: 'gomas' },
                { label: 'Servicios', target: 'servicios' },
                { label: 'Contacto', target: 'contacto' }
              ].map((link, idx) => (
                <li key={idx}>
                  <a
                    href={`#${link.target}`}
                    onClick={(e) => { e.preventDefault(); handleScrollTo(link.target); }}
                    className="flex items-center gap-1.5 hover:text-white hover:translate-x-1 transition-all duration-200 cursor-pointer text-slate-400 font-medium"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-brand-red" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact metrics info */}
          <div className="space-y-4" id="footer-col-contact">
            <h4 className="font-heading font-bold text-white text-xs uppercase tracking-widest border-l-2 border-brand-red pl-3">
              Contacto Directo
            </h4>
            <ul className="space-y-3.5 text-xs" id="footer-contact-metrics-ul">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-red shrink-0" />
                <a href={`tel:${CONTACTO_GENERAL.phone}`} className="hover:text-white transition-colors font-semibold">
                  {CONTACTO_GENERAL.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-brand-red shrink-0" />
                <span>{CONTACTO_GENERAL.hours}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-red shrink-0" />
                <span className="text-slate-500">info@gomerabritocomercial.com</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Call-To-Action highlight */}
          <div className="space-y-4" id="footer-col-wh-cta">
            <h4 className="font-heading font-bold text-white text-xs uppercase tracking-widest border-l-2 border-brand-red pl-3">
              Cotización Rápida
            </h4>
            <p className="text-slate-500 text-xs leading-relaxed">
              ¿Busca una numeración o medida específica? Enscríbanos a WhatsApp y le cotizaremos de inmediato.
            </p>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex bg-brand-red hover:bg-brand-red-hover text-white text-xs font-bold py-2.5 px-4 rounded-xl shadow-md transition-colors duration-200 items-center gap-2 cursor-pointer w-full justify-center"
              id="footer-quote-cta-btn"
            >
              <MessageSquare className="w-4 h-4 fill-white text-brand-red" />
              <span>Chatear por WhatsApp</span>
            </a>
          </div>

        </div>

        {/* Copyright claims */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs" id="footer-copyright-claims">
          <p>© {currentYear} Gomera Brito Comercial. Todos los derechos reservados.</p>
          <div className="flex items-center gap-4 text-[11px] font-medium">
            <span className="text-slate-600">Desarrollado con alto estándar de seguridad</span>
            <span className="h-3 w-px bg-slate-800"></span>
            <span>República Dominicana</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
