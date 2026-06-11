/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Phone, Clock, MapPin, MessageSquare, ExternalLink, Send } from 'lucide-react';
import { CONTACTO_GENERAL } from '../data';

export default function Contacto() {
  const [nombre, setNombre] = useState('');
  const [vehiculo, setVehiculo] = useState('');
  const [consulta, setConsulta] = useState('');

  const sendInteractiveWhatsapp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre || !consulta) return;
    
    const formattedMsg = `Hola Gomera Brito Comercial! Mi nombre es *${nombre}*${vehiculo ? ` y tengo un *${vehiculo}*` : ''}.\n\n*Mi consulta:* ${consulta}`;
    const targetUrl = `https://wa.me/${CONTACTO_GENERAL.phone}?text=${encodeURIComponent(formattedMsg)}`;
    window.open(targetUrl, '_blank');
  };

  const whatsappLink = `https://wa.me/${CONTACTO_GENERAL.phone}?text=${encodeURIComponent(CONTACTO_GENERAL.whatsappMessage)}`;

  return (
    <section id="contacto" className="py-20 md:py-28 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="contacto-section-header">
          <span className="text-xs font-black uppercase text-brand-red tracking-widest bg-red-100/60 py-1.5 px-4 rounded-full inline-block mb-3">
            Hablemos Hoy
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-brand-blue tracking-tight uppercase">
            Contacto e Instalaciones
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-2">
            Estamos ubicados en una zona accesible con todo el equipamiento necesario para atenderle. ¡Visítenos o llámenos ahora!
          </p>
          <div className="h-1.5 w-16 bg-brand-red mx-auto mt-4 rounded-full"></div>
        </div>

        {/* 2 Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start" id="contacto-columns-container">
          
          {/* COLUMN 1: Information and Key Action buttons */}
          <div className="space-y-8" id="contacto-left-col">
            
            {/* Quick Contact Metrics Detail Card */}
            <div className="bg-white rounded-3xl p-8 border border-slate-100/80 shadow-md shadow-slate-100/40 space-y-6">
              
              <h3 className="font-heading font-black text-xl text-brand-blue uppercase tracking-tight pb-4 border-b border-slate-100">
                Información Comercial
              </h3>

              {/* Teléfono */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand-red/5 text-brand-red rounded-xl">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase font-bold text-slate-400">Teléfono Directo</h4>
                  <p className="text-lg font-extrabold text-slate-800 mt-0.5">
                    {CONTACTO_GENERAL.phoneDisplay}
                  </p>
                </div>
              </div>

              {/* Horario */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand-blue/5 text-brand-blue rounded-xl">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase font-bold text-slate-400">Horario de Servicio</h4>
                  <p className="text-sm font-semibold text-slate-700 mt-1">
                    {CONTACTO_GENERAL.hours}
                  </p>
                </div>
              </div>

              {/* Ubicación resumida */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase font-bold text-slate-400">Nuestra Dirección</h4>
                  <p className="text-sm font-semibold text-slate-700 mt-1">
                    República Dominicana - Gomera Brito Comercial
                  </p>
                </div>
              </div>

            </div>

            {/* Crucial Required Interactive Buttons Panel */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" id="action-buttons-panel">
              {/* Llamar Ahora button */}
              <a
                href={`tel:${CONTACTO_GENERAL.phone}`}
                className="bg-brand-blue hover:bg-brand-blue-hover text-white py-4 px-6 rounded-2xl font-bold flex flex-col items-center justify-center text-center gap-2 shadow-md transition-all duration-300 hover:scale-105 cursor-pointer group"
                id="contacto-call-now-btn"
              >
                <Phone className="w-5 h-5 group-hover:animate-bounce" />
                <span className="text-xs uppercase tracking-wider font-extrabold">Llamar Ahora</span>
              </a>

              {/* Abrir Ubicación button */}
              <a
                href={CONTACTO_GENERAL.locationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-800 hover:bg-slate-900 text-white py-4 px-6 rounded-2xl font-bold flex flex-col items-center justify-center text-center gap-2 shadow-md transition-all duration-300 hover:scale-105 cursor-pointer"
                id="contacto-open-location-btn"
              >
                <MapPin className="w-5 h-5 text-emerald-500" />
                <span className="text-xs uppercase tracking-wider font-extrabold">Abrir Ubicación</span>
              </a>

              {/* WhatsApp direct button */}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand-red hover:bg-brand-red-hover text-white py-4 px-6 rounded-2xl font-bold flex flex-col items-center justify-center text-center gap-2 shadow-md transition-all duration-300 hover:scale-105 cursor-pointer"
                id="contacto-whatsapp-btn"
              >
                <MessageSquare className="w-5 h-5 fill-white text-brand-red" />
                <span className="text-xs uppercase tracking-wider font-extrabold">WhatsApp</span>
              </a>
            </div>

            {/* Interactive Custom Client Quote Formulation Area (highly engaging) */}
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-md">
              <h4 className="font-heading font-black text-slate-800 text-base uppercase tracking-tight mb-4">
                Consulta Rápida por WhatsApp
              </h4>
              <form onSubmit={sendInteractiveWhatsapp} className="space-y-4" id="quick-consulta-form">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1" htmlFor="nombre">Su Nombre</label>
                    <input
                      type="text"
                      id="nombre"
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      placeholder="Ej. Juan Pérez"
                      required
                      className="w-full text-slate-800 text-sm bg-slate-50 border border-slate-100 focus:border-brand-blue rounded-xl p-3 outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1" htmlFor="vehiculo">Vehículo (Opcional)</label>
                    <input
                      type="text"
                      id="vehiculo"
                      value={vehiculo}
                      onChange={(e) => setVehiculo(e.target.value)}
                      placeholder="Ej. Toyota Hilux 2020"
                      className="w-full text-slate-800 text-sm bg-slate-50 border border-slate-100 focus:border-brand-blue rounded-xl p-3 outline-none transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1" htmlFor="consulta">Detalle de medida o neumático que busca</label>
                  <textarea
                    id="consulta"
                    rows={3}
                    value={consulta}
                    onChange={(e) => setConsulta(e.target.value)}
                    placeholder="Ej. Necesito cotizar 2 gomas nuevas Michelin 205/55 R16 y balanceo..."
                    required
                    className="w-full text-slate-800 text-sm bg-slate-50 border border-slate-100 focus:border-brand-blue rounded-xl p-3 outline-none transition-colors resize-none"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-brand-red hover:bg-brand-red-hover text-white text-xs font-bold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>PREGUNTAR POR WHATSAPP</span>
                </button>
              </form>
            </div>

          </div>

          {/* COLUMN 2: Integrated Interactive Map */}
          <div className="relative group lg:sticky lg:top-28" id="contacto-right-col">
            <div className="absolute -inset-2 bg-gradient-to-r from-brand-red to-brand-blue rounded-3xl opacity-10 blur-xl group-hover:opacity-15 transition-opacity duration-300"></div>
            
            <div className="relative bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-xl" id="map-frame-wrapper">
              
              {/* Map Title Overlay Header Bar */}
              <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 bg-brand-red rounded-full animate-ping"></div>
                  <span className="font-heading font-black text-xs uppercase tracking-wider">Ubicación de la Empresa</span>
                </div>
                <a
                  href={CONTACTO_GENERAL.locationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-white flex items-center gap-1 text-[11px] font-bold uppercase transition-colors"
                >
                  <span>Abrir en Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Embedded Google Maps Frame referencing direct locations */}
              <div className="aspect-video sm:aspect-square md:min-h-[460px] bg-slate-100 relative">
                <iframe
                  title="Gomera Brito Comercial Ubicación"
                  src={CONTACTO_GENERAL.embedMapUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full min-h-[400px]"
                  id="google-maps-iframe"
                ></iframe>
              </div>

              {/* Map Bottom Helper Details */}
              <div className="p-5 bg-slate-50 border-t border-slate-100 flex items-center gap-3">
                <MapPin className="w-5 h-5 text-brand-red shrink-0" />
                <p className="text-xs text-slate-500 font-medium">
                  Siga la ruta segura o pulse el botón para iniciar navegación GPS directamente desde su móvil Android o iPhone.
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
