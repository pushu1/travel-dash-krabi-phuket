import {
  DestinationInfo,
  IncludedExperience,
  ItineraryDay,
  HotelDetail,
  AddonExperience,
  FAQItem,
} from '@/types';

export const PACKAGE_INFO = {
  brandName: 'TRAVEL DASH',
  tagline: 'Your Next Journey Starts Here.',
  eyebrow: '4 NIGHTS / 5 DAYS | THAILAND GETAWAY FROM DELHI',
  heroHeading: 'Two Travellers. Two Beautiful Destinations. One Unforgettable Thailand Trip!',
  heroSubtitle: 'Explore the stunning islands of Krabi and Phuket with someone you love travelling with.',
  heroDescription:
    "Whether it's your partner, spouse, best friend, or another travel companion, enjoy a 5-day Thailand getaway with flights, hotels, island tours and transfers included.",
  destination: 'Krabi & Phuket, Thailand',
  duration: '4 Nights / 5 Days',
  cities: '2 Nights Krabi + 2 Nights Phuket',
  numberOfTravellersDefault: '2 Travellers',
  pricePerPerson: 101000,
  pricePerPersonFormatted: '₹1,01,000',
  totalPackagePrice: 202000,
  totalPackagePriceFormatted: '₹2,02,000',
  bookingToken: 500,
  bookingTokenFormatted: '₹500',
  quotedDatesLabel: '23–27 December 2026',
  pricingFootnote:
    'Price based on the quoted 23–27 December 2026 itinerary. Other departure dates may have different pricing.',
  flightCarrier: 'Air India',
  flightRoute: 'Non-stop return Air India flights from Delhi',
  contactPhone: '+91 90577 06333',
  contactPhoneRaw: '919057706333',
  whatsappUrl:
    'https://wa.me/919057706333?text=Hi%20Travel%20Dash%2C%20I%20am%20interested%20in%20the%20Krabi%20%2B%20Phuket%204N%2F5D%20package%20at%20%E2%82%B91%2C01%2C000%20per%20person.%20Please%20share%20availability.',
  phoneCallUrl: 'tel:+919057706333',
};

export const HERO_HIGHLIGHTS = [
  '4 Nights / 5 Days in Thailand',
  '2 Nights in Krabi + 2 Nights in Phuket',
  'Non-stop Air India flights from Delhi',
  'Phi Phi Island Tour with lunch',
  'Krabi 4 Island Tour with lunch',
  'Phuket City Tour',
  '4-star hotel stays with daily breakfast',
];

export const DEPARTURE_DATES = [
  {
    id: '23-dec',
    date: '23 December',
    status: 'Quoted Departure',
    peakSeason: true,
    description: '23–27 Dec 2026 Itinerary',
  },
  {
    id: '06-jan',
    date: '6 January',
    status: 'Available',
    peakSeason: false,
    description: 'January Island Escape',
  },
  {
    id: '13-jan',
    date: '13 January',
    status: 'Available',
    peakSeason: false,
    description: 'Mid-January Getaway',
  },
  {
    id: '20-jan',
    date: '20 January',
    status: 'Filling Fast',
    peakSeason: false,
    description: 'Late-January Departure',
  },
];

export const TRAVELLING_WITH_OPTIONS = [
  'Boyfriend / Girlfriend',
  'Husband / Wife',
  'Friend',
  'Another Travel Companion',
];

export const PACKAGE_HIGHLIGHTS = [
  {
    title: 'Direct Air India Flights',
    desc: 'Enjoy non-stop return flights between Delhi and Phuket.',
    icon: 'Plane',
    image: '/images/air-india-flight.jpg',
    tag: 'Non-Stop From Delhi',
  },
  {
    title: '4-Star Hotel Stays',
    desc: 'Stay for 2 nights at Krabi Resort and 2 nights at Patong Bay Hill.',
    icon: 'Hotel',
    image: '/images/krabi-resort.jpg',
    tag: 'Daily Breakfast Included',
  },
  {
    title: 'Phi Phi Island Adventure',
    desc: 'Explore beautiful island scenery, Maya Bay and Pileh Lagoon on a speedboat tour with lunch.',
    icon: 'Ship',
    image: '/images/phi-phi-maya-bay.jpg',
    tag: 'Speedboat & Lunch',
  },
  {
    title: 'Krabi 4 Island Tour',
    desc: 'Discover Phranang Cave, Chicken Island, Poda Island and the beautiful sandbar between Tup and Moh Islands.',
    icon: 'Palmtree',
    image: '/images/sandbar-tup-moh.jpg',
    tag: 'Long-Tail Boat & Lunch',
  },
  {
    title: 'Phuket City Tour',
    desc: 'Visit Wat Chalong, Karon Viewpoint and Old Phuket Town.',
    icon: 'Landmark',
    image: '/images/wat-chalong.jpg',
    tag: 'Culture & Viewpoints',
  },
  {
    title: 'Convenient Transfers',
    desc: 'Airport and inter-hotel transfers are included on a shared basis (SIC).',
    icon: 'Car',
    image: '/images/transfers-car.jpg',
    tag: 'Seamless SIC Transfers',
  },
];

export const DESTINATIONS: DestinationInfo[] = [
  {
    id: 'krabi',
    city: 'KRABI',
    stayNights: '2 NIGHTS',
    tagline: 'Limestone Karsts, Emerald Lagoons & Long-Tail Boats',
    theme: 'Dramatic Limestone Cliffs & Turquoise Island Waters',
    description:
      'Explore the natural beauty of Krabi, with dramatic limestone cliffs, turquoise waters and beautiful island landscapes.',
    heroImage: '/images/hero-krabi-railay.jpg',
    galleryImages: [
      { src: '/images/krabi-railay-palms.jpg', label: 'Railay Beach Cliffs' },
      { src: '/images/koh-poda.jpg', label: 'Poda Island' },
      { src: '/images/ao-nang-beach.jpg', label: 'Ao Nang Beach' },
    ],
    highlights: [
      'Enjoy the Krabi 4 Island Tour.',
      'Visit beautiful beaches and island viewpoints.',
      'Explore Ao Nang Beach and its local night market during your free time.',
      'Relax at your 4-star hotel.',
    ],
    hotelName: 'Krabi Resort (4-Star)',
    roomType: 'Deluxe Room • Breakfast Included',
    stayDates: '23–25 December 2026',
  },
  {
    id: 'phuket',
    city: 'PHUKET',
    stayNights: '2 NIGHTS',
    tagline: 'Phi Phi Islands, Old Town Charm & Coastal Vibrance',
    theme: 'Iconic Beaches, Cultural Heritage & Lively Evenings',
    description: "Experience Phuket's beaches, sightseeing and lively atmosphere.",
    heroImage: '/images/patong-beach.jpg',
    galleryImages: [
      { src: '/images/pileh-lagoon.jpg', label: 'Pileh Lagoon & Phi Phi' },
      { src: '/images/wat-chalong.jpg', label: 'Wat Chalong Temple' },
      { src: '/images/old-phuket-town.jpg', label: 'Old Phuket Town' },
    ],
    highlights: [
      'Discover the famous Phi Phi Islands.',
      'Enjoy the Phuket City Tour.',
      'Visit Wat Chalong and Karon Viewpoint.',
      'Explore Patong Beach and Bangla Road during your free time.',
    ],
    hotelName: 'Patong Bay Hill (4-Star)',
    roomType: '1 Bedroom Suite • Breakfast Included',
    stayDates: '25–27 December 2026',
  },
];

export const INCLUDED_EXPERIENCES: IncludedExperience[] = [
  {
    id: 'phi-phi',
    title: 'Phi Phi Island Tour',
    badge: 'Full-Day Speedboat • Lunch Included',
    duration: 'Full Day (SIC)',
    boatOrMode: 'Speedboat Tour',
    description:
      'Enjoy a full-day speedboat tour with lunch. Discover Maya Bay, Pileh Lagoon and Viking Cave, along with snorkelling stops and beach time.',
    highlights: ['Maya Bay', 'Pileh Lagoon', 'Viking Cave', 'Snorkelling & Lunch'],
    image: '/images/pileh-lagoon.jpg',
    note: 'National Park Fee is payable locally.',
  },
  {
    id: 'krabi-4-island',
    title: 'Krabi 4 Island Tour',
    badge: 'Long-Tail Boat • Lunch Included',
    duration: 'Full Day (SIC)',
    boatOrMode: 'Long-Tail Boat Tour',
    description:
      'Explore Phranang Cave, Chicken Island, Poda Island and the low-tide sandbar between Tup and Moh Islands on a long-tail boat tour with lunch.',
    highlights: ['Phranang Cave', 'Chicken & Poda Islands', 'Tup & Moh Sandbar', 'Snorkelling & Lunch'],
    image: '/images/phra-nang-cave.jpg',
    note: 'National Park Fee is payable locally.',
  },
  {
    id: 'phuket-city',
    title: 'Phuket City Tour',
    badge: 'En-Route Sightseeing • Included',
    duration: 'City Highlights (SIC)',
    boatOrMode: 'Guided Coach Tour',
    description:
      "Discover Phuket's highlights, including Wat Chalong, Karon Viewpoint and the colourful Old Phuket Town.",
    highlights: ['Wat Chalong', 'Karon Viewpoint', 'Old Phuket Town', 'Scenic Coastal Drive'],
    image: '/images/old-phuket-town.jpg',
  },
];

export const ITINERARY_DAYS: ItineraryDay[] = [
  {
    day: 1,
    title: 'Arrive in Phuket, Transfer to Krabi',
    subtitle: 'Your Thailand getaway begins!',
    description:
      'Arrive at Phuket Airport on your non-stop Air India flight, meet our local team, and enjoy a scenic road journey straight to Krabi for check-in and an evening along Ao Nang.',
    activities: [
      'Arrive at Phuket Airport at 06:35 on your Air India flight.',
      'Meet the local team at the airport.',
      'Enjoy a scenic road transfer to Krabi, approximately 3 hours.',
      'Check in at Krabi Resort.',
      'Spend the evening exploring Ao Nang Beach and the local night market.',
      'Overnight stay in Krabi.',
    ],
    overnight: 'Krabi Resort (Krabi)',
    image: '/images/ao-nang-beach.jpg',
    badge: 'Arrival & Scenic Transfer',
  },
  {
    day: 2,
    title: 'Krabi 4 Island Hopping',
    subtitle: 'Discover the beautiful islands of Krabi.',
    description:
      'Board a classic Thai long-tail boat across emerald Andaman waters to explore limestone caves, dramatic sea stacks, coral reefs, and white-sand beaches.',
    activities: [
      'Enjoy breakfast at the hotel.',
      'Head out for a full-day 4 Island Tour by long-tail boat.',
      'Visit Phranang Cave, Chicken Island and Poda Island.',
      'Enjoy snorkelling and beach time.',
      'Lunch, drinking water, snorkelling mask, life jacket and guide included.',
      'Return to the hotel for an overnight stay in Krabi.',
    ],
    overnight: 'Krabi Resort (Krabi)',
    image: '/images/koh-poda.jpg',
    badge: 'Long-Tail Boat & Lunch',
    note: 'National Park Fee is payable locally.',
  },
  {
    day: 3,
    title: 'Krabi to Phuket',
    subtitle: 'Time to explore your next destination!',
    description:
      'Check out after breakfast and travel toward Phuket with a curated Phuket City Tour along the way—visiting sacred temples, panoramic viewpoints, and colourful Sino-Portuguese streets.',
    activities: [
      'Enjoy breakfast and check out from Krabi Resort.',
      'Transfer from Krabi to Phuket.',
      'Enjoy a Phuket City Tour along the way.',
      'Visit Wat Chalong, Karon Viewpoint and Old Phuket Town.',
      'Check in at Patong Bay Hill.',
      'Spend the evening at Patong Beach or explore Bangla Road.',
      'Overnight stay in Phuket.',
    ],
    overnight: 'Patong Bay Hill (Phuket)',
    image: '/images/wat-chalong.jpg',
    badge: 'Phuket City Tour Included',
  },
  {
    day: 4,
    title: 'Phi Phi Island Adventure',
    subtitle: 'Get ready for a beautiful island experience!',
    description:
      'Set off by speedboat across the Andaman Sea to Thailand’s crown-jewel archipelago—famous for towering karst cliffs, crystal lagoons, and vibrant marine life.',
    activities: [
      'Enjoy breakfast at the hotel.',
      'Head out for a full-day Phi Phi Island Tour by speedboat.',
      'Discover Maya Bay, Pileh Lagoon and Viking Cave.',
      'Enjoy snorkelling stops, beach time and lunch.',
      'Return to the hotel for an overnight stay in Phuket.',
    ],
    overnight: 'Patong Bay Hill (Phuket)',
    image: '/images/phi-phi-maya-bay.jpg',
    badge: 'Speedboat & Lunch',
    note: 'National Park Fee is payable locally.',
  },
  {
    day: 5,
    title: 'Farewell Thailand',
    subtitle: 'Make the most of your final day!',
    description:
      'Savour a relaxed final morning in Phuket for beach time or souvenir shopping before your seamless airport transfer and return non-stop Air India flight to Delhi.',
    activities: [
      'Enjoy breakfast at the hotel.',
      'Spend your free time shopping or relaxing at the beach.',
      'Check out from the hotel.',
      'Transfer to Phuket Airport for your return flight.',
      'Depart for Delhi with wonderful Thailand memories.',
    ],
    overnight: 'Return to Delhi',
    image: '/images/air-india-flight.jpg',
    badge: 'Departure to Delhi',
  },
];

export const HOTELS: HotelDetail[] = [
  {
    city: 'Krabi',
    name: 'Krabi Resort',
    stayDuration: '2 Nights',
    category: '4-Star Hotel',
    roomType: 'Deluxe Room',
    mealPlan: 'Breakfast Included',
    stayDates: 'Stay: 23–25 December 2026 for the quoted itinerary',
    description:
      'Set along the tranquil beachfront stretch of Ao Nang with lush tropical gardens, swimming pools, and effortless access to Krabi’s limestone cliffs and long-tail boat pier.',
    image: '/images/krabi-resort.jpg',
    features: ['4-Star Beachfront Resort', 'Deluxe Room', 'Daily Breakfast Included', 'Tropical Pool & Gardens'],
  },
  {
    city: 'Phuket',
    name: 'Patong Bay Hill',
    stayDuration: '2 Nights',
    category: '4-Star Hotel',
    roomType: '1 Bedroom Suite',
    mealPlan: 'Breakfast Included',
    stayDates: 'Stay: 25–27 December 2026 for the quoted itinerary',
    description:
      'An elevated contemporary 4-star retreat overlooking Patong Bay, featuring spacious 1 Bedroom Suites, resort pools, and quick access to Patong Beach and Bangla Road.',
    image: '/images/patong-bay-hill.jpg',
    features: ['4-Star Resort Retreat', '1 Bedroom Suite', 'Daily Breakfast Included', 'Close to Patong Beach'],
  },
];

export const ADDONS: AddonExperience[] = [
  {
    id: 'siam-niramit',
    name: 'Siam Niramit Ticket',
    description: 'Enjoy the famous Siam Niramit cultural show with your travel companion.',
    price: 3000,
    priceLabel: '₹3,000',
    offerBadge: 'Buy 1, Get 1 Free!',
    badge: 'Cultural Spectacular',
    image: '/images/siam-niramit.jpg',
  },
  {
    id: 'unlimited-esim',
    name: 'Unlimited eSIM',
    description: 'Stay connected during your Thailand trip with an unlimited data eSIM.',
    price: 800,
    priceLabel: '₹800',
    badge: 'Unlimited Data',
    image: '/images/esim-connectivity.jpg',
  },
];

export const INCLUSIONS = [
  'Non-stop return Air India flights from Delhi.',
  '2-night stay at Krabi Resort (4-Star).',
  '2-night stay at Patong Bay Hill (4-Star).',
  'Daily breakfast at the hotels.',
  'Phi Phi Island Tour with lunch (SIC).',
  'Krabi 4 Island Tour with lunch (SIC).',
  'Phuket City Tour (SIC).',
  'Airport and inter-hotel transfers (SIC).',
  'Complimentary eSIM.',
  'Travel insurance.',
];

export const EXCLUSIONS = [
  'National Park Fees for Phi Phi Island and Krabi 4 Island tours.',
  'Personal expenses such as shopping, laundry, tips and minibar.',
  'Meals not mentioned in the inclusions.',
  'Any service not specifically listed under inclusions.',
];

export const WHY_BOOK = [
  {
    title: 'Planned 4-night Thailand itinerary.',
    description: 'Thoughtfully paced 2 nights in Krabi + 2 nights in Phuket without rushing.',
    icon: 'Compass',
  },
  {
    title: 'Direct Air India flights from Delhi.',
    description: 'Non-stop return flights between Delhi and Phuket arranged in one package.',
    icon: 'Plane',
  },
  {
    title: '4-star hotel accommodation.',
    description: 'Verified stays at Krabi Resort (Deluxe Room) and Patong Bay Hill (1 Bedroom Suite).',
    icon: 'Hotel',
  },
  {
    title: 'Popular island tours included.',
    description: 'Phi Phi Island speedboat tour, Krabi 4 Island long-tail tour, and Phuket City Tour.',
    icon: 'Sparkles',
  },
  {
    title: 'OnTrip app support throughout your journey.',
    description: 'Live itinerary updates and dedicated trip assistance from takeoff to return.',
    icon: 'Headphones',
  },
];

export const FAQS: FAQItem[] = [
  {
    id: 1,
    question: 'What is included in this Krabi and Phuket package?',
    answer:
      'The package includes return Air India flights from Delhi, 2 nights in Krabi, 2 nights in Phuket, daily breakfast, Phi Phi Island Tour, Krabi 4 Island Tour, Phuket City Tour, airport and inter-hotel transfers, complimentary eSIM and travel insurance.',
  },
  {
    id: 2,
    question: 'What is the total package price for two travellers?',
    answer:
      'The quoted package price is ₹2,02,000 for two travellers, which comes to ₹1,01,000 per person. This price is based on the 23–27 December 2026 itinerary.',
  },
  {
    id: 3,
    question: 'Can two friends book this package together?',
    answer:
      'Yes. The package is suitable for two friends, couples, spouses or any two people who want to travel together.',
  },
  {
    id: 4,
    question: 'Is this package suitable for unmarried couples?',
    answer:
      'The package is designed for two travellers. Hotel check-in requirements and applicable identification rules should be confirmed before booking.',
  },
  {
    id: 5,
    question: 'Which destinations are covered?',
    answer: 'The itinerary covers Krabi and Phuket, with 2 nights in each destination.',
  },
  {
    id: 6,
    question: 'How many days is the Thailand trip?',
    answer: 'The package is for 4 nights and 5 days.',
  },
  {
    id: 7,
    question: 'Are flights included in the package?',
    answer: 'Yes. Non-stop return Air India flights between Delhi and Phuket are included in the quoted package.',
  },
  {
    id: 8,
    question: 'Which hotels are included?',
    answer:
      'The quoted itinerary includes Krabi Resort (4-Star) in Krabi and Patong Bay Hill (4-Star) in Phuket.',
  },
  {
    id: 9,
    question: 'Are meals included?',
    answer:
      'Daily hotel breakfast and lunch during the Phi Phi Island and Krabi 4 Island tours are included. Other meals are not included unless specifically mentioned.',
  },
  {
    id: 10,
    question: 'Is the Phi Phi Island Tour included?',
    answer: 'Yes. A full-day Phi Phi Island speedboat tour with lunch is included on a shared basis (SIC).',
  },
  {
    id: 11,
    question: 'Is the Krabi 4 Island Tour included?',
    answer: 'Yes. The package includes a full-day long-tail boat tour with lunch on a shared basis (SIC).',
  },
  {
    id: 12,
    question: 'Is Phuket sightseeing included?',
    answer:
      'Yes. The Phuket City Tour covering Wat Chalong, Karon Viewpoint and Old Phuket Town is included.',
  },
  {
    id: 13,
    question: 'Do we need to pay any additional charges during the tours?',
    answer: 'National Park Fees for the Phi Phi Island and Krabi 4 Island tours are excluded and payable locally.',
  },
  {
    id: 14,
    question: 'What is the ₹500 seat-hold offer?',
    answer:
      'You can express your interest in reserving seats with a ₹500 seat-hold amount. The travel team will confirm the payment terms, availability and booking conditions before you proceed.',
  },
  {
    id: 15,
    question: 'What is the Siam Niramit add-on?',
    answer:
      'Siam Niramit tickets are available as an optional add-on for ₹3,000 with a Buy 1, Get 1 Free offer. Confirm the offer conditions and availability before booking.',
  },
  {
    id: 16,
    question: 'Is an eSIM included?',
    answer:
      'Yes. A complimentary eSIM is included in the package. An unlimited eSIM is also available as an optional add-on for ₹800.',
  },
  {
    id: 17,
    question: 'What are the available departure dates?',
    answer:
      'The listed dates are 23 December, 6 January, 13 January and 20 January. The travel team will confirm the year, availability and applicable package price for your selected date.',
  },
  {
    id: 18,
    question: 'Will the package price remain the same for all dates?',
    answer:
      'Not necessarily. The ₹2,02,000 quoted price is based on the 23–27 December 2026 itinerary. Prices for other departure dates may vary depending on flight and hotel availability.',
  },
  {
    id: 19,
    question: 'Are airport transfers included?',
    answer: 'Yes. Airport and inter-hotel transfers are included on a shared basis (SIC).',
  },
  {
    id: 20,
    question: 'How can I book this Thailand package?',
    answer:
      'Submit the enquiry form on this page or contact Travel Dash on WhatsApp at +91 90577 06333. The travel team will help you confirm availability, pricing and booking details.',
  },
];
