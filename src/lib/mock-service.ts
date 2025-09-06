export interface Service {
  id: string;
  name: string;
  category: string;
  price: { min: number; max: number };
  rating: number;
  tags: string[];
  provider_name: string;
  area: string;
  rating_count: number;
  available_today: boolean;
  popularity: number;
  distance?: number;
}

export const MOCK_SERVICES: Service[] = [
  {
    id: "svc_101",
    name: "Men's Haircut & Style",
    category: "Hair Services",
    price: { min: 299, max: 599 },
    rating: 4.6,
    tags: ["trending", "professional"],
    provider_name: "StyleCraft Salon",
    area: "Indiranagar",
    rating_count: 342,
    available_today: true,
    popularity: 89
  },
  {
    id: "svc_102",
    name: "Women's Haircut & Blowdry",
    category: "Hair Services",
    price: { min: 599, max: 1299 },
    rating: 4.8,
    tags: ["premium", "styling"],
    provider_name: "Glamour Studio",
    area: "Koramangala",
    rating_count: 567,
    available_today: true,
    popularity: 95
  },
  {
    id: "svc_103",
    name: "Hair Color & Highlights",
    category: "Hair Services",
    price: { min: 1499, max: 2499 },
    rating: 4.7,
    tags: ["color specialist", "trendy"],
    provider_name: "Color Studio",
    area: "Whitefield",
    rating_count: 423,
    available_today: false,
    popularity: 78
  },
  {
    id: "svc_104",
    name: "Facial - Deep Cleansing",
    category: "Skin Care",
    price: { min: 799, max: 1499 },
    rating: 4.5,
    tags: ["refreshing", "hydrating"],
    provider_name: "Glow Beauty Clinic",
    area: "Electronic City",
    rating_count: 234,
    available_today: true,
    popularity: 67
  },
  {
    id: "svc_105",
    name: "Anti-Aging Facial",
    category: "Skin Care",
    price: { min: 1299, max: 1999 },
    rating: 4.3,
    tags: ["anti-aging", "premium"],
    provider_name: "Skin Renewal Spa",
    area: "HSR Layout",
    rating_count: 156,
    available_today: true,
    popularity: 45
  },
  {
    id: "svc_106",
    name: "Manicure & Pedicure",
    category: "Nail Care",
    price: { min: 499, max: 899 },
    rating: 4.9,
    tags: ["relaxing", "nail art"],
    provider_name: "Nail Art Studio",
    area: "JP Nagar",
    rating_count: 678,
    available_today: true,
    popularity: 88
  },
  {
    id: "svc_107",
    name: "Gel Manicure",
    category: "Nail Care",
    price: { min: 799, max: 1199 },
    rating: 4.4,
    tags: ["long-lasting", "glossy"],
    provider_name: "Perfect Nails Salon",
    area: "Marathahalli",
    rating_count: 189,
    available_today: false,
    popularity: 56
  },
  {
    id: "svc_108",
    name: "Eyebrow Threading & Shaping",
    category: "Beauty Services",
    price: { min: 199, max: 399 },
    rating: 4.2,
    tags: ["quick", "precise"],
    provider_name: "Brow Studio",
    area: "Jayanagar",
    rating_count: 298,
    available_today: true,
    popularity: 73
  },
  {
    id: "svc_109",
    name: "Full Body Waxing",
    category: "Beauty Services",
    price: { min: 1999, max: 2499 },
    rating: 4.7,
    tags: ["smooth", "professional"],
    provider_name: "Smooth Skin Salon",
    area: "Richmond Road",
    rating_count: 445,
    available_today: true,
    popularity: 82
  },
  {
    id: "svc_110",
    name: "Bridal Makeup Package",
    category: "Makeup Services",
    price: { min: 4999, max: 8999 },
    rating: 4.9,
    tags: ["bridal", "premium", "photography"],
    provider_name: "Bridal Beauty Studio",
    area: "Brigade Road",
    rating_count: 334,
    available_today: false,
    popularity: 91
  },
  {
    id: "svc_111",
    name: "Party Makeup",
    category: "Makeup Services",
    price: { min: 1999, max: 3499 },
    rating: 4.6,
    tags: ["glamorous", "party-ready"],
    provider_name: "Glam Makeup Studio",
    area: "MG Road",
    rating_count: 287,
    available_today: true,
    popularity: 76
  },
  {
    id: "svc_112",
    name: "Hair Spa Treatment",
    category: "Hair Services",
    price: { min: 899, max: 1599 },
    rating: 4.8,
    tags: ["nourishing", "repair"],
    provider_name: "Hair Therapy Salon",
    area: "Bellandur",
    rating_count: 412,
    available_today: true,
    popularity: 84
  },
  {
    id: "svc_113",
    name: "Keratin Hair Treatment",
    category: "Hair Services",
    price: { min: 2999, max: 4999 },
    rating: 4.5,
    tags: ["smoothing", "frizz-control"],
    provider_name: "Smooth Hair Studio",
    area: "Sarjapur Road",
    rating_count: 198,
    available_today: false,
    popularity: 65
  },
  {
    id: "svc_114",
    name: "Gold Facial",
    category: "Skin Care",
    price: { min: 1999, max: 2999 },
    rating: 4.7,
    tags: ["luxury", "radiant"],
    provider_name: "Luxury Spa",
    area: "UB City Mall",
    rating_count: 156,
    available_today: true,
    popularity: 71
  },
  {
    id: "svc_115",
    name: "Acne Treatment Facial",
    category: "Skin Care",
    price: { min: 999, max: 1799 },
    rating: 4.4,
    tags: ["acne care", "therapeutic"],
    provider_name: "Clear Skin Clinic",
    area: "Banashankari",
    rating_count: 223,
    available_today: true,
    popularity: 58
  },
  {
    id: "svc_116",
    name: "French Manicure",
    category: "Nail Care",
    price: { min: 699, max: 999 },
    rating: 4.3,
    tags: ["classic", "elegant"],
    provider_name: "Elite Nail Spa",
    area: "Rajajinagar",
    rating_count: 167,
    available_today: true,
    popularity: 62
  },
  {
    id: "svc_117",
    name: "Upper Lip & Chin Hair Removal",
    category: "Beauty Services",
    price: { min: 299, max: 499 },
    rating: 4.1,
    tags: ["threading", "waxing"],
    provider_name: "Beauty Express",
    area: "Malleshwaram",
    rating_count: 134,
    available_today: true,
    popularity: 54
  },
  {
    id: "svc_118",
    name: "Professional Makeup for Events",
    category: "Makeup Services",
    price: { min: 2499, max: 4499 },
    rating: 4.8,
    tags: ["professional", "event makeup"],
    provider_name: "Pro Makeup Artists",
    area: "Cunningham Road",
    rating_count: 298,
    available_today: false,
    popularity: 87
  },
  {
    id: "svc_119",
    name: "Hair Straightening",
    category: "Hair Services",
    price: { min: 1999, max: 3999 },
    rating: 4.2,
    tags: ["straightening", "long-lasting"],
    provider_name: "Straight Hair Studio",
    area: "Vijayanagar",
    rating_count: 189,
    available_today: true,
    popularity: 69
  },
  {
    id: "svc_120",
    name: "Aromatherapy Facial",
    category: "Skin Care",
    price: { min: 1199, max: 1899 },
    rating: 4.6,
    tags: ["relaxing", "aromatherapy"],
    provider_name: "Zen Beauty Spa",
    area: "Sadashivanagar",
    rating_count: 245,
    available_today: true,
    popularity: 75
  }
];

// Add distance to services
export const MOCK_SERVICES_WITH_DISTANCE: Service[] = MOCK_SERVICES.map((service) => ({
  ...service,
  distance: Math.round((Math.random() * 10 + 0.5) * 10) / 10
}));

// Categories for filter - Updated for salon services
export const CATEGORIES = [
  "All", 
  "Hair Services", 
  "Skin Care", 
  "Nail Care", 
  "Beauty Services", 
  "Makeup Services"
];

export type SortOption = "relevance" | "price_asc" | "price_desc" | "rating" | "distance" | "popularity";

export interface UserLocation {
  lat: number;
  lng: number;
}