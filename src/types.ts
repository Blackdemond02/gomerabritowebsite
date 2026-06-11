/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Neumatico {
  id: string;
  brand: string;
  measure: string; // e.g. "205/55 R16", "225/45 R17"
  image: string;
  condition: 'nuevo' | 'usado' | 'ambas'; // Nuevas o Usadas
  description?: string;
}

export interface Servicio {
  id: string;
  title: string;
  description: string;
  iconName: string; // Lucide icon identifier
}

export interface ValorCorporativo {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ContactoInfo {
  phone: string;
  phoneDisplay: string;
  whatsappMessage: string;
  hours: string;
  locationUrl: string;
  embedMapUrl: string;
}
