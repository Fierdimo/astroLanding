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
  layoutId: number;                      // BookingExpert layout ID
  hasRelaksasiSpa: boolean;
  hasCongress: boolean;
  coordinates?: { lat: number; lng: number };
  instagramUrl?: string;
};
