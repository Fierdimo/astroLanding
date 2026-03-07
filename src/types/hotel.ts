export type Room = {
  /** i18n name of the room type */
  name: Record<string, string>;
  /** Starting price per night in EUR */
  priceFrom: number;
  /** Max occupancy */
  maxGuests: number;
  /** Size in m² */
  sqm?: number;
  /** Highlight features (icons keys: sea, mountain, balcony, spa, pool, wifi) */
  highlights: string[];
  /** Image from the hotel gallery */
  image: string;
};

export type Hotel = {
  slug: string;
  name: string;
  location: string;
  region: 'sardegna' | 'adriatico' | 'laghi' | 'dolomiti';
  coverImage: string;
  gallery: string[];
  tagline: Record<string, string>;       // locale → string
  description: Record<string, string>;   // locale → string
  features: string[];                    // keys matching messages.hotels.features
  rooms?: Room[];                        // room types shown on detail page
  layoutId: number;                      // BookingExpert layout ID (B2B, group fallback)
  beHotelId?: number;                    // BookingExpert public hotel ID (→ /book/hotel/details?hotel=XXXXX)
  hasRelaksasiSpa: boolean;
  hasCongress: boolean;
  coordinates?: { lat: number; lng: number };
  instagramUrl?: string;
};

