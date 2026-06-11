/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Play, Eye, Film, Image as ImageIcon, X, Sparkles, MessageSquare, Maximize2 } from 'lucide-react';
import { CONTACTO_GENERAL } from '../data';

interface MediaItem {
  id: string;
  type: 'foto' | 'video';
  title: string;
  description: string;
  category: string;
  thumbnail: string;
  youtubeId?: string; // only if type is 'video'
}

export default function GomasGallery() {
  const [activeTab, setActiveTab] = useState<'todos' | 'fotos' | 'videos'>('todos');
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  // Gallery dataset of the business facilities, products, modern tools and activities
  const mediaItems: MediaItem[] = [
    {
      id: 'gallery-f1',
      type: 'foto',
      title: 'Showroom de Neumáticos Premium',
      description: 'Nuestra sala de exhibición climatizada de gomas nuevas de marcas líderes.',
      category: 'Instalaciones',
      thumbnail: '/src/assets/images/hero_tire_showroom_1781038591622.png'
    },
    {
      id: 'gallery-v1',
      type: 'video',
      title: 'Proceso de Balanceo Computarizado',
      description: 'Vea en acción nuestra maquinaria láser calibrando gomas con precisión absoluta.',
      category: 'Servicios',
      thumbnail: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=800&q=80',
      youtubeId: 'oK1Kby_mO3E'
    },
    {
      id: 'gallery-f2',
      type: 'foto',
      title: 'Área de Taller y Alineamiento',
      description: 'Estación de servicio equipada con rampa hidráulica de última generación.',
      category: 'Instalaciones',
      thumbnail: '/src/assets/images/workshop_interior_1781038606928.png'
    },
    {
      id: 'gallery-f3',
      type: 'foto',
      title: 'Inspección de Gomas Usadas',
      description: 'Control de calidad riguroso bajo presión para asegurar la integridad de la goma de repuesto.',
      category: 'Calidad',
      thumbnail: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'gallery-v2',
      type: 'video',
      title: 'Tour de Neumáticos y Medidas',
      description: 'Descubra la variedad de marcas y compuestos que tenemos disponibles para entrega inmediata.',
      category: 'Neumáticos',
      thumbnail: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80',
      youtubeId: '8U-D-n68zW8'
    },
    {
      id: 'gallery-f4',
      type: 'foto',
      title: 'Disponibilidad de Medidas SUV y Camión',
      description: 'Gran inventario en medidas robustas para todoterreno y vehículos de carga comercial.',
      category: 'Inventario',
      thumbnail: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'gallery-v3',
      type: 'video',
      title: 'Reparación por Vulcanizado',
      description: 'Demostración de parches franceses y vulcanizado molecular en pinchaduras severas.',
      category: 'Servicios',
      thumbnail: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
      youtubeId: 'dcooIAtY9p8'
    },
    {
      id: 'gallery-f5',
      type: 'foto',
      title: 'Lubricantes y Filtros de Alta Gama',
      description: 'Línea de lubricantes sintéticos importados para proteger la salud de su motor.',
      category: 'Productos',
      thumbnail: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=800&q=80'
    }
  ];

  // Filtering based on tab selector
  const filteredItems = mediaItems.filter((item) => {
    if (activeTab === 'todos') return true;
    if (activeTab === 'fotos') return item.type === 'foto';
    if (activeTab === 'videos') return item.type === 'video';
    return true;
  });

  const handleMediaClick = (item: MediaItem) => {
    if (item.type === 'foto') {
      setLightboxImage(item.thumbnail);
    } else if (item.type === 'video' && item.youtubeId) {
      setActiveVideoId(item.youtubeId);
    }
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
              onClick={() => handleMediaClick(item)}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-150 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer relative aspect-video"
              id={`media-card-${item.id}`}
            >
              <img
                src={item.thumbnail}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 filter brightness-95"
              />

              {/* Overlaid Pill indicator */}
              <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-slate-900/85 backdrop-blur-md px-2.5 py-1 rounded-md text-white border border-white/10 text-[10px] font-black uppercase tracking-wider">
                {item.type === 'foto' ? <ImageIcon className="w-3 h-3 text-brand-red" /> : <Film className="w-3 h-3 text-brand-red" />}
                <span>{item.type === 'foto' ? 'Foto' : 'Video'}</span>
              </div>

              {/* Category Badge on Top-Right */}
              <div className="absolute top-4 right-4 z-10 bg-brand-blue/90 text-white px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-widest leading-none">
                {item.category}
              </div>

              {/* Play Or maximize Icon Overlays */}
              <div className="absolute inset-0 bg-brand-blue/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="bg-brand-red text-white p-3.5 rounded-full shadow-lg shadow-brand-red/30 transform scale-90 group-hover:scale-100 transition-transform duration-300">
                  {item.type === 'foto' ? <Maximize2 className="w-5 h-5" /> : <Play className="w-5 h-5 fill-white" />}
                </div>
              </div>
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

      {/* POPUP PLAYER FOR INDIVIDUAL VIDEOS */}
      {activeVideoId && (
        <div
          className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setActiveVideoId(null)}
          id="video-player-modal"
        >
          <button
            onClick={() => setActiveVideoId(null)}
            className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors cursor-pointer"
            aria-label="Cerrar video"
          >
            <X className="w-6 h-6" />
          </button>

          <div
            className="relative w-full max-w-3xl aspect-video rounded-2xl overflow-hidden bg-black border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={`https://www.youtube.com/embed/${activeVideoId}?autoplay=1&rel=0`}
              title="Gomera Brito Reproductor Multimedia"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            ></iframe>
          </div>
        </div>
      )}

    </section>
  );
}

