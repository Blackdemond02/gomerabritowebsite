/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sparkles, RotateCcw, Hammer, Droplet, Disc, ArrowUpRight } from 'lucide-react';
import { SERVICIOS_DE_GOMERA, CONTACTO_GENERAL } from '../data';

// Map string names to actual Lucide Components for services
const ServiceIcons: { [key: string]: any } = {
  Sparkles: Sparkles,
  RotateCcw: RotateCcw,
  Hammer: Hammer,
  Droplet: Droplet,
  Disc: Disc
};

export default function Servicios() {
  const getWhatsappServiceUrl = (serviceTitle: string) => {
    const customMsg = `Hola! Estoy buscando información y precios sobre el servicio de: ${serviceTitle}. ¿Me podrían asistir?`;
    return `https://wa.me/${CONTACTO_GENERAL.phone}?text=${encodeURIComponent(customMsg)}`;
  };

  return (
    <section id="servicios" className="py-20 md:py-28 bg-white relative overflow-hidden">
      
      {/* Decorative side shape styling for auto feel */}
      <div className="absolute right-0 top-1/4 w-96 h-96 bg-brand-blue/5 rounded-full filter blur-3xl -z-10"></div>
      <div className="absolute left-0 bottom-1/4 w-96 h-96 bg-brand-red/5 rounded-full filter blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="servicios-section-header">
          <span className="text-xs font-black uppercase text-brand-red tracking-widest bg-red-50 py-1.5 px-4 rounded-full inline-block mb-3">
            Nuestra Especialidad
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-brand-blue tracking-tight uppercase">
            Servicios Profesionales
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-2">
            Equipados con tecnología de punta y personal experimentado para garantizar la máxima seguridad vial.
          </p>
          <div className="h-1.5 w-16 bg-brand-red mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Services Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center" id="servicios-cards-grid">
          {SERVICIOS_DE_GOMERA.map((serv) => {
            const IconComponent = ServiceIcons[serv.iconName] || Disc;
            return (
              <div
                key={serv.id}
                className="bg-slate-50 border border-slate-100 hover:border-brand-red/20 rounded-2xl p-8 hover:bg-white hover:shadow-xl transition-all duration-300 group relative flex flex-col justify-between"
                id={`servicio-card-${serv.id}`}
              >
                {/* Accent line top */}
                <div className="absolute top-0 inset-x-8 h-1 bg-gradient-to-r from-transparent via-brand-red to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-full"></div>

                <div>
                  {/* Icon Area */}
                  <div className="mb-6 inline-flex p-4 rounded-2xl bg-brand-blue text-white group-hover:bg-brand-red shadow-lg shadow-brand-blue/10 group-hover:shadow-brand-red/10 group-hover:scale-105 transition-all duration-350">
                    <IconComponent className="w-6 h-6" />
                  </div>

                  {/* Title */}
                  <h3 className="font-heading font-extrabold text-slate-800 text-xl mb-3 group-hover:text-brand-blue transition-colors duration-250">
                    {serv.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-500 text-sm leading-relaxed mb-6">
                    {serv.description}
                  </p>
                </div>

                {/* Direct quote action */}
                <div className="pt-4 border-t border-slate-100/60 mt-auto">
                  <a
                    href={getWhatsappServiceUrl(serv.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-blue hover:text-brand-red transition-colors duration-200 cursor-pointer"
                    id={`service-card-quote-link-${serv.id}`}
                  >
                    <span>Cotizar Servicio</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>

              </div>
            );
          })}

          {/* Callout Info Block to pad balance layout beautifully */}
          <div className="bg-gradient-to-br from-brand-blue to-slate-900 rounded-2xl p-8 text-white shadow-xl flex flex-col justify-between" id="service-callout-card">
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-brand-red bg-rose-950/40 py-1 px-2.5 rounded-md inline-block mb-4">
                Atención Inmediata
              </span>
              <h3 className="font-heading font-black text-2xl tracking-tight uppercase mb-4 text-white">
                ¿Sufrió una pinchadura o necesita auxilio técnico?
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                Visítenos sin cita previa. Nuestro equipo de técnicos certificados le asistirá de inmediato para que vuelva a la carretera seguro y sin demoras.
              </p>
            </div>

            <div className="flex gap-4 items-center">
              <a
                href={`tel:${CONTACTO_GENERAL.phone}`}
                className="bg-brand-red hover:bg-brand-red-hover text-white text-xs font-bold py-3 px-5 rounded-xl text-center shadow-lg transition-transform hover:scale-105 cursor-pointer flex-grow"
              >
                Llamar Ahora
              </a>
              <a
                href={`https://wa.me/${CONTACTO_GENERAL.phone}?text=${encodeURIComponent('Hola! Necesito asistencia urgente de Gomera Brito.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-white/20 border border-white/10 text-white text-xs font-bold py-3 px-5 rounded-xl text-center transition-all cursor-pointer"
              >
                SOS WhatsApp
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
