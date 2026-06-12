/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShieldCheck, Wrench, Layers, Coins } from 'lucide-react';
import { VALORES_CORPORATIVOS } from '../data';
import { assetUrl } from '../utils/assetUrl';

// Dynically map a string name to an actual Lucide Component
const IconComponents: { [key: string]: any } = {
  ShieldCheck: ShieldCheck,
  Wrench: Wrench,
  Layers: Layers,
  Coins: Coins
};

export default function Nosotros() {
  return (
    <section id="nosotros" className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="nosotros-section-header">
          <span className="text-xs font-black uppercase text-brand-red tracking-widest bg-red-50 py-1.5 px-4 rounded-full inline-block mb-3">
            ¿Quiénes Somos?
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-brand-blue tracking-tight uppercase">
            Sobre Gomera Brito Comercial
          </h2>
          <div className="h-1.5 w-16 bg-brand-red mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Section Body Split Column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center" id="nosotros-columns">

          {/* Photo Column - Using generated high res image */}
          <div className="lg:col-span-5 relative" id="nosotros-photo-col">
            <div className="relative group">
              {/* Outer decorative highlights matching brand colors */}
              <div className="absolute -inset-2 bg-gradient-to-r from-brand-blue to-brand-red rounded-3xl opacity-20 blur-xl group-hover:opacity-30 transition-opacity duration-500"></div>

              <div className="relative bg-slate-900 rounded-3xl overflow-hidden shadow-2xl hover:scale-[1.01] transition-transform duration-300">
                <img
                  src={assetUrl('assets/images/workshop_interior_1781038606928.png')}
                  alt="Taller de Gomera Brito Comercial"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover max-h-[480px] filter brightness-95"
                />

                {/* Visual Accent Badge */}
                <div className="absolute bottom-6 left-6 right-6 bg-brand-blue/95 backdrop-blur-md p-6 rounded-2xl border border-white/10 text-white shadow-xl">
                  <div className="flex items-center gap-4">
                    <div className="text-3xl md:text-4xl font-extrabold text-brand-red font-heading">
                      30+
                    </div>
                    <div className="text-xs uppercase tracking-wider font-bold text-slate-100">
                      Años de Experiencia y <br />Confianza de Conductores
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Text and Features Column */}
          <div className="lg:col-span-7 flex flex-col justify-center" id="nosotros-text-col">
            <div className="prose prose-slate max-w-none">
              <p className="text-slate-600 text-base md:text-lg leading-relaxed mb-8">
                <strong>Gomera Brito Comercial</strong> es una empresa dedicada a la venta de neumáticos nuevos y usados, ofreciendo además servicios especializados para garantizar la seguridad y el rendimiento de cada vehículo. Nos caracterizamos por brindar atención personalizada, productos de calidad y precios competitivos.
              </p>
            </div>

            {/* Grid of the 4 Key Values requested */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6" id="nosotros-values-grid">
              {VALORES_CORPORATIVOS.map((val) => {
                const IconComponent = IconComponents[val.iconName] || ShieldCheck;
                return (
                  <div
                    key={val.id}
                    className="p-5 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-xl hover:border-brand-blue/10 transition-all duration-300 group"
                    id={`valor-card-${val.id}`}
                  >
                    <div className="flex items-center gap-3.5 mb-3">
                      <div className="p-3 bg-brand-blue/5 text-brand-blue rounded-xl group-hover:bg-brand-red group-hover:text-white transition-all duration-300 shadow-sm">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <h3 className="font-heading font-bold text-slate-800 text-base group-hover:text-brand-blue transition-colors duration-200">
                        {val.title}
                      </h3>
                    </div>
                    <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
