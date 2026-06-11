/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MessageSquare } from 'lucide-react';
import { CONTACTO_GENERAL } from '../data';

export default function WhatsappButton() {
  const whatsappUrl = `https://wa.me/${CONTACTO_GENERAL.phone}?text=${encodeURIComponent(CONTACTO_GENERAL.whatsappMessage)}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 group" id="whatsapp-floating-trigger">
      {/* Dynamic Pulse Ring Backdrop Effect */}
      <span className="absolute inset-0 rounded-full bg-emerald-500/30 scale-110 animate-ping group-hover:scale-125 transition-transform duration-300"></span>
      
      {/* Floating Button Anchor */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center justify-center w-14 h-14 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 cursor-pointer"
        aria-label="Contactar por WhatsApp"
        id="whatsapp-floating-anchor"
      >
        <MessageSquare className="w-7 h-7 fill-white text-emerald-500" />
        
        {/* Hover label pill - pops on hover of floating trigger */}
        <span className="absolute right-16 bg-slate-900 text-white text-[11px] font-bold px-3.5 py-2 rounded-xl opacity-0 transform translate-x-4 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 shadow-md whitespace-nowrap border border-white/5 uppercase tracking-wider">
          ¿En qué le ayudamos?
        </span>
      </a>
    </div>
  );
}
