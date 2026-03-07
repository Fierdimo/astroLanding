/**
 * Mock offers — used as fallback when BookingExpert credentials are not configured.
 * These realistic Italian hotel offers populate the offers page in dev / staging.
 */
import type { Offer } from '@/types/offer';

/** Returns a date string N days from now */
function daysFromNow(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().split('T')[0]!;
}

export const mockOffers: Offer[] = [
  {
    id: 'mock-1',
    name: 'Primavera in Costa Smeralda',
    description:
      'Soggiorno con colazione inclusa e piscina a sfioro sul mare della Costa Smeralda. La primavera sarda a due passi dalle calette più belle d\'Italia.',
    price: { amount: 189, currency: 'EUR', perNight: 189 },
    minLOS: 3,
    validFrom: daysFromNow(0),
    validTo: daysFromNow(60),
    hotelName: 'Green Park Hotel',
    hotelSlug: 'green-park-hotel',
    coverImage: '/hotels/green-park-hotel/cover.jpg',
    bookingUrl: 'https://be.bookingexpert.it/book/simple/step1?layout=13835',
  },
  {
    id: 'mock-2',
    name: 'Appartamento Fronte Mare — Porto Laconia',
    description:
      'Settimane in appartamento con terrazza panoramica sul mare cristallino della Gallura. Accesso diretto alla spiaggia privata incluso.',
    price: { amount: 220, currency: 'EUR', perNight: 220 },
    minLOS: 5,
    validFrom: daysFromNow(14),
    validTo: daysFromNow(90),
    hotelName: 'Porto Laconia',
    hotelSlug: 'porto-laconia',
    coverImage: '/hotels/porto-laconia/cover.jpg',
    bookingUrl: 'https://be.bookingexpert.it/book/simple/step1?layout=13836',
  },
  {
    id: 'mock-3',
    name: 'Weekend sul Garda con Cena Gourmet',
    description:
      'Due notti con camera panoramica sul lago, cena al ristorante dell\'hotel e prima colazione abbondante. La magia del Garda in un weekend.',
    price: { amount: 195, currency: 'EUR', perNight: 195 },
    minLOS: 2,
    validFrom: daysFromNow(7),
    validTo: daysFromNow(75),
    hotelName: 'La Rondinaia in Eurocongressi Hotel',
    hotelSlug: 'la-rondinaia-in-eurocongressi-hotel',
    coverImage: '/hotels/la-rondinaia-in-eurocongressi-hotel/cover.jpg',
    bookingUrl: 'https://be.bookingexpert.it/book/simple/step1?layout=13840',
  },
  {
    id: 'mock-4',
    name: 'Estate Adriatica — Rimini Fronte Mare',
    description:
      'Offerta estate a Rimini: camere fronte mare, colazione abbondante, spazi congressuali e spiaggia privata convenzionata. Per famiglie e coppie.',
    price: { amount: 165, currency: 'EUR', perNight: 165 },
    minLOS: 5,
    validFrom: daysFromNow(14),
    validTo: daysFromNow(75),
    hotelName: 'Hotel Palazzo Caveja',
    hotelSlug: 'hotel-palazzo-caveja',
    coverImage: '/hotels/hotel-palazzo-caveja/cover.jpg',
    bookingUrl: 'https://be.bookingexpert.it/book/simple/step1?layout=13837',
  },
  {
    id: 'mock-5',
    name: 'Neve & Relaksasi — Pontedilegno',
    description:
      'Appartamento sulle Alpi bresciane con accesso alle piste di Ponte di Legno e Tonale. SPA Relaksasi inclusa per rigenerarsi dopo una giornata in quota.',
    price: { amount: 210, currency: 'EUR', perNight: 210 },
    minLOS: 3,
    validFrom: daysFromNow(30),
    validTo: daysFromNow(120),
    hotelName: 'Palace Pontedilegno Resort',
    hotelSlug: 'palace-pontedilegno-resort',
    coverImage: '/hotels/palace-pontedilegno-resort/cover.jpg',
    bookingUrl: 'https://be.bookingexpert.it/book/simple/step1?layout=13841',
  },
  {
    id: 'mock-6',
    name: 'Relaksasi Retreat — Parc Hotel Posta',
    description:
      'Tre notti di pura rigenerazione nelle Dolomiti: SPA Relaksasi full day, massaggio alle erbe altoatesine e menu detox al ristorante.',
    price: { amount: 275, currency: 'EUR', perNight: 275 },
    minLOS: 3,
    validFrom: daysFromNow(0),
    validTo: daysFromNow(100),
    hotelName: 'Parc Hotel Posta',
    hotelSlug: 'parc-hotel-posta',
    coverImage: '/hotels/parc-hotel-posta/cover.jpg',
    bookingUrl: 'https://be.bookingexpert.it/book/simple/step1?layout=13839',
  },
];
