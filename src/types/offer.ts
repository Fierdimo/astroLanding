export type Offer = {
  id: string;
  name: string;
  description: string;
  price: {
    amount: number;
    currency: string;
    perNight: number;
  };
  minLOS: number;
  maxLOS?: number;
  validFrom: string;   // ISO 8601 date
  validTo: string;     // ISO 8601 date
  hotelName: string;
  hotelSlug: string;
  coverImage?: string; // editorial image from Sanity, if available
  bookingUrl: string;  // deep-link to BookingExpert
};
