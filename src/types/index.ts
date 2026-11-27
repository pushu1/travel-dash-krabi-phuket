export interface LeadEnquiry {
  id: string;
  fullName: string;
  whatsappNumber: string;
  preferredDepartureDate: string;
  travellingWith: string;
  numberOfTravellers: string;
  selectedAddons?: string[];
  totalEstimatedPrice?: number;
  submittedAt: string;
  source?: string;
  status?: 'NEW' | 'CONTACTED' | 'SEAT_HELD' | 'BOOKED';
}

export interface DestinationInfo {
  id: 'krabi' | 'phuket';
  city: string;
  stayNights: string;
  tagline: string;
  theme: string;
  description: string;
  heroImage: string;
  galleryImages: { src: string; label: string }[];
  highlights: string[];
  hotelName: string;
  roomType: string;
  stayDates: string;
}

export interface IncludedExperience {
  id: string;
  title: string;
  badge: string;
  duration: string;
  boatOrMode: string;
  description: string;
  highlights: string[];
  image: string;
  note?: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  subtitle: string;
  description: string;
  activities: string[];
  overnight: string;
  image: string;
  badge: string;
  note?: string;
}

export interface HotelDetail {
  city: string;
  name: string;
  stayDuration: string;
  category: string;
  roomType: string;
  mealPlan: string;
  stayDates: string;
  description: string;
  image: string;
  features: string[];
}

export interface AddonExperience {
  id: string;
  name: string;
  description: string;
  price: number;
  priceLabel: string;
  offerBadge?: string;
  badge?: string;
  image: string;
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}
