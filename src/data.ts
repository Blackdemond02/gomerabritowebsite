/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Neumatico, Servicio, ValorCorporativo, ContactoInfo } from './types';

export const VALORES_CORPORATIVOS: ValorCorporativo[] = [
  {
    id: 'calidad',
    title: 'Calidad Garantizada',
    description: 'Trabajamos con las marcas más reconocidas a nivel mundial para asegurar su tranquilidad en carretera.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'atencion',
    title: 'Atención Profesional',
    description: 'Nuestro equipo técnico especializado le brindará asesoría experta y personalizada para su vehículo.',
    iconName: 'Wrench'
  },
  {
    id: 'inventario',
    title: 'Amplio Inventario',
    description: 'Contamos con una gran variedad en neumáticos nuevos y usados con diferentes medidas para todo tipo de autos.',
    iconName: 'Layers'
  },
  {
    id: 'precios',
    title: 'Precios Competitivos',
    description: 'Ofrecemos los mejores precios del mercado dominicano sin sacrificar la calidad ni la seguridad.',
    iconName: 'Coins'
  }
];

export const SERVICIOS_DE_GOMERA: Servicio[] = [
  {
    id: 'gomas-nuevas',
    title: 'Venta de Gomas Nuevas',
    description: 'Neumáticos de marcas premium de última generación para un máximo rendimiento y seguridad garantizada.',
    iconName: 'Sparkles'
  },
  {
    id: 'gomas-usadas',
    title: 'Venta de Gomas Usadas',
    description: 'Neumáticos de segunda mano rigurosamente seleccionados, inspeccionados y listos para rodar al mejor precio.',
    iconName: 'RotateCcw'
  },
  {
    id: 'reparacion',
    title: 'Reparación de Neumáticos',
    description: 'Servicio técnico especializado para reparación de pinchaduras (tapada) mediante vulcanizado y parches de alta resistencia.',
    iconName: 'Hammer'
  },
  {
    id: 'lubricantes',
    title: 'Venta de Lubricantes',
    description: 'Amplia gama de aceites y lubricantes sintéticos y minerales para mantener el motor de su vehículo en óptimo estado.',
    iconName: 'Droplet'
  },
  {
    id: 'balanceo',
    title: 'Balanceo de Gomas',
    description: 'Balanceo computarizado de alta precisión para evitar vibraciones en el volante y desgaste desigual de la rodadura.',
    iconName: 'Disc'
  }
];

export const CATEGORIAS_MARCAS = [
  'Todas',
  'Michelin',
  'Bridgestone',
  'Firestone',
  'Goodyear',
  'Hankook',
  'Yokohama'
];

export const LISTA_NEUMATICOS: Neumatico[] = [
  // Michelin
  {
    id: 'm1',
    brand: 'Michelin',
    measure: '205/55 R16',
    image: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=600&q=80',
    condition: 'nuevo',
    description: 'Michelin Primacy 4+: Excelente frenado en mojado, diseñado para durar.'
  },
  {
    id: 'm2',
    brand: 'Michelin',
    measure: '225/45 R17',
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=600&q=80',
    condition: 'usado',
    description: 'Michelin Pilot Sport 4: Control de dirección sobresaliente y gran reactividad.'
  },
  {
    id: 'm3',
    brand: 'Michelin',
    measure: '265/60 R18',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=600&q=80',
    condition: 'nuevo',
    description: 'Michelin LTX Force: Robustez a toda prueba para camionetas y terrenos exigentes.'
  },

  // Bridgestone
  {
    id: 'b1',
    brand: 'Bridgestone',
    measure: '195/65 R15',
    image: 'https://images.unsplash.com/photo-1611245805216-566b7fbcae1b?auto=format&fit=crop&w=600&q=80',
    condition: 'nuevo',
    description: 'Bridgestone Ecopia: Eficiencia de combustible inteligente y conducción confortable.'
  },
  {
    id: 'b2',
    brand: 'Bridgestone',
    measure: '215/55 R17',
    image: 'https://images.unsplash.com/photo-1617469767053-d3b508a0d1e5?auto=format&fit=crop&w=600&q=80',
    condition: 'usado',
    description: 'Bridgestone Turanza T005: El neumático rutero por excelencia con máximo confort acústico.'
  },

  // Firestone
  {
    id: 'f1',
    brand: 'Firestone',
    measure: '175/70 R13',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80',
    condition: 'nuevo',
    description: 'Firestone F-Series: Rendimiento duradero y excelente relación calidad-precio.'
  },
  {
    id: 'f2',
    brand: 'Firestone',
    measure: '265/70 R17',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80',
    condition: 'nuevo',
    description: 'Firestone Destination A/T: Máxima tracción todoterreno en asfalto, lodo y gravilla.'
  },

  // Goodyear
  {
    id: 'g1',
    brand: 'Goodyear',
    measure: '185/60 R15',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80',
    condition: 'usado',
    description: 'Goodyear Eagle Sport: Deportividad urbana de larga duración y tracción constante.'
  },
  {
    id: 'g2',
    brand: 'Goodyear',
    measure: '245/45 R18',
    image: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=600&q=80',
    condition: 'nuevo',
    description: 'Goodyear Wrangler Fortitude: Resistencia superior para autopistas y SUV pesadas.'
  },

  // Hankook
  {
    id: 'h1',
    brand: 'Hankook',
    measure: '185/65 R15',
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=600&q=80',
    condition: 'nuevo',
    description: 'Hankook Kinergy Eco2: Respetuoso con el medio ambiente, optimizado en resistencia al rodamiento.'
  },
  {
    id: 'h2',
    brand: 'Hankook',
    measure: '225/40 R18',
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=600&q=80',
    condition: 'usado',
    description: 'Hankook Ventus S1 evo3: Rendimiento deportivo premium en curvas de alta velocidad.'
  },

  // Yokohama
  {
    id: 'y1',
    brand: 'Yokohama',
    measure: '195/55 R16',
    image: 'https://images.unsplash.com/photo-1611245805216-566b7fbcae1b?auto=format&fit=crop&w=600&q=80',
    condition: 'nuevo',
    description: 'Yokohama BluEarth: Tecnología japonesa ecológica de bajas emisiones y agarre seguro.'
  },
  {
    id: 'y2',
    brand: 'Yokohama',
    measure: '265/65 R17',
    image: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=600&q=80',
    condition: 'usado',
    description: 'Yokohama Geolandar SUV: El equilibrio entre tracción robusta SUV y suavidad en ciudad.'
  }
];

export const CONTACTO_GENERAL: ContactoInfo = {
  phone: '18095700182', // 1 + area code for perfect WhatsApp API global click compatibility
  phoneDisplay: '(809) 570-0182',
  whatsappMessage: 'Hola, estoy interesado en los productos y servicios de Gomera Brito Comercial.',
  hours: 'Lunes a Sábado | 8:00 AM - 6:00 PM',
  locationUrl: 'https://maps.app.goo.gl/vZhjyqheCmjsMtEY6',
  // Standard embed URL around Dominican Republic targeting standard maps, or simple custom representation
  embedMapUrl: 'https://maps.google.com/maps?q=809-570-0182%20Gomera%20Brito%20Comercial&t=&z=15&ie=UTF8&iwloc=&output=embed'
};
