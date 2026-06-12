/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Film, Image as ImageIcon, X, Sparkles, MessageSquare, Maximize2 } from 'lucide-react';
import { CONTACTO_GENERAL } from '../data';
import { assetUrl } from '../utils/assetUrl';

interface MediaItem {
  id: string;
  type: 'foto' | 'video';
  title: string;
  description: string;
  thumbnail?: string;
  videoSrc?: string;
}

export default function GomasGallery() {
  const [activeTab, setActiveTab] = useState<'todos' | 'fotos' | 'videos'>('todos');
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  // Gallery dataset of the business facilities, products, modern tools and activities
  const mediaItems: MediaItem[] = [
    {
      id: 'gallery-f1',
      type: 'foto',
      title: 'Neumático Hyundai 225/45 R19',
      description: 'Llanta bitono de 19 pulgadas con neumático M+S listo para montaje.',
      thumbnail: assetUrl('assets/images/image1.jpeg')
    },
    {
      id: 'gallery-v1',
      type: 'video',
      title: 'Recorrido por Nuestro Inventario',
      description: 'Conozca en video la variedad de neumáticos y medidas disponibles en Gomera Brito.',
      videoSrc: assetUrl('assets/videos/video1.mp4')
    },
    {
      id: 'gallery-f2',
      type: 'foto',
      title: 'Rueda Toyota Grabber AT',
      description: 'Neumático todo terreno General Tire Grabber AT montado en aro Toyota.',
      thumbnail: assetUrl('assets/images/image2.jpeg')
    },
    {
      id: 'gallery-f3',
      type: 'foto',
      title: 'Neumático Duraturn 285/45R22',
      description: 'Pila de neumáticos nuevos con aro de aleación plateado de 10 radios.',
      thumbnail: assetUrl('assets/images/image3.jpeg')
    },
    {
      id: 'gallery-v2',
      type: 'video',
      title: 'Tour de Neumáticos y Medidas',
      description: 'Descubra la variedad de marcas y compuestos disponibles para entrega inmediata.',
      videoSrc: assetUrl('assets/videos/video2.mp4')
    },
    {
      id: 'gallery-f4',
      type: 'foto',
      title: 'Neumáticos con Llanta Mozzo',
      description: 'Pila de neumáticos con aro de aleación plateada lista para instalación.',
      thumbnail: assetUrl('assets/images/image4.jpeg')
    },
    {
      id: 'gallery-v3',
      type: 'video',
      title: 'Servicios en Gomera Brito',
      description: 'Vea en acción nuestros procesos de trabajo y atención al cliente.',
      videoSrc: assetUrl('assets/videos/video3.mp4')
    },
    {
      id: 'gallery-f5',
      type: 'foto',
      title: 'Stock de Neumáticos en Almacén',
      description: 'Amplio inventario organizado para entrega inmediata en múltiples medidas.',
      thumbnail: assetUrl('assets/images/image5.jpeg')
    }
  ];

  // Filtering based on tab selector
  const filteredItems = mediaItems.filter((item) => {
    if (activeTab === 'todos') return true;
    if (activeTab === 'fotos') return item.type === 'foto';
    if (activeTab === 'videos') return item.type === 'video';
    return true;
  });

  const handlePhotoClick = (thumbnail: string) => {
    setLightboxImage(thumbnail);
  };

  const quoteUrl = `https://wa.me/${CONTACTO_GENERAL.phone}?text=${encodeURIComponent("Hola! Estaba viendo la galería de sus instalaciones y quiero cotizar neumáticos o un servicio.")}`;

  return (
    <section id="gomas" className="py-20 md:py-28 bg-slate-50 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12" id="gomas-section-header">
          <span className="text-xs font-black uppercase text-brand-red tracking-widest bg-red-100/60 py-1.5 px-4 rounded-full inline-block mb-3">
            Galería del Negocio
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-brand-blue tracking-tight uppercase">
            Fotos e Instalaciones
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-2">
            Explore de manera transparente nuestro inventario real, áreas de trabajo técnico, cómodas salas de espera y maquinarias de alta tecnología.
          </p>
          <div className="h-1.5 w-16 bg-brand-red mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Tab Controls */}
        <div className="flex justify-center mb-12" id="gallery-navigation-tabs">
          <div className="bg-white p-1.5 rounded-full shadow-sm border border-slate-100 flex gap-2">
            {(['todos', 'fotos', 'videos'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap cursor-pointer flex items-center gap-2 ${activeTab === tab ? 'bg-brand-blue text-white shadow-md' : 'text-slate-600 hover:text-brand-red hover:bg-slate-50'}`}
                id={`tab-btn-${tab}`}
              >
                {tab === 'todos' && <Sparkles className="w-3.5 h-3.5" />}
                {tab === 'fotos' && <ImageIcon className="w-3.5 h-3.5" />}
                {tab === 'videos' && <Film className="w-3.5 h-3.5" />}
                <span>{tab === 'todos' ? 'Ver Todo' : tab === 'fotos' ? 'Fotos' : 'Videos'}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Media Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8" id="media-gallery-grid">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={item.type === 'foto' && item.thumbnail ? () => handlePhotoClick(item.thumbnail!) : undefined}
              className={`group bg-white rounded-2xl overflow-hidden border border-slate-150 shadow-md hover:shadow-xl transition-all duration-300 relative aspect-video ${item.type === 'foto' ? 'cursor-pointer' : ''}`}
              id={`media-card-${item.id}`}
            >
              {item.type === 'video' && item.videoSrc ? (
                <video
                  src={item.videoSrc}
                  title={item.title}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  className="w-full h-full object-cover"
                />
              ) : (
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 filter brightness-95"
                />
              )}

              {/* Overlaid Pill indicator */}
              <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-slate-900/85 backdrop-blur-md px-2.5 py-1 rounded-md text-white border border-white/10 text-[10px] font-black uppercase tracking-wider pointer-events-none">
                {item.type === 'foto' ? <ImageIcon className="w-3 h-3 text-brand-red" /> : <Film className="w-3 h-3 text-brand-red" />}
                <span>{item.type === 'foto' ? 'Foto' : 'Video'}</span>
              </div>
              
              {/* Maximize overlay — solo fotos */}
              {item.type === 'foto' && (
                <div className="absolute inset-0 bg-brand-blue/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                  <div className="bg-brand-red text-white p-3.5 rounded-full shadow-lg shadow-brand-red/30 transform scale-90 group-hover:scale-100 transition-transform duration-300">
                    <Maximize2 className="w-5 h-5" />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Interactive Bottom Call To Action */}
        <div className="mt-16 bg-white rounded-3xl p-8 border border-slate-100 shadow-md text-center max-w-3xl mx-auto" id="gallery-bottom-cta">
          <h3 className="font-heading font-black text-xl text-brand-blue uppercase tracking-tight mb-2">
            ¿Desea conocer nuestras ofertas en vivo?
          </h3>
          <p className="text-slate-500 text-sm max-w-xl mx-auto mb-6">
            Escríbanos a WhatsApp o llámenos para coordinar una videollamada o visita guiada a nuestros almacenes de neumáticos.
          </p>
          <a
            href={quoteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex bg-brand-red hover:bg-brand-red-hover text-white text-xs font-black uppercase tracking-wider px-6 py-3 rounded-full transition-all duration-200 shadow-md items-center gap-2 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 fill-white text-brand-red" />
            <span>Consultar Disponibilidad</span>
          </a>
        </div>

      </div>

      {/* LIGHTBOX POPUP FOR PHOTO GALLERIES */}
      {lightboxImage && (
        <div
          className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setLightboxImage(null)}
          id="photo-lightbox-modal"
        >
          <button
            onClick={() => setLightboxImage(null)}
            className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors cursor-pointer"
            aria-label="Cerrar vista"
          >
            <X className="w-6 h-6" />
          </button>

          <div
            className="relative max-w-4xl max-h-[85vh] overflow-hidden rounded-2xl bg-slate-900 border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxImage}
              alt="Instalación ampliada de Gomera Brito"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[80vh] object-contain block"
            />
          </div>
        </div>
      )}

    </section>
  );
}

