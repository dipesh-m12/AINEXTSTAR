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
    name: "Men's Haircut",
    category: "Salon",
    price: { min: 399, max: 699 },
    rating: 4.6,
    tags: ["home visit", "stylist"],
    provider_name: "StyleCraft Salon",
    area: "Indiranagar",
    rating_count: 342,
    available_today: true,
    popularity: 89
  },
  {
    id: "svc_102",
    name: "Women's Haircut & Style",
    category: "Salon",
    price: { min: 599, max: 1299 },
    rating: 4.8,
    tags: ["trending", "pro"],
    provider_name: "Glamour Studio",
    area: "Koramangala",
    rating_count: 567,
    available_today: true,
    popularity: 95
  },
  {
    id: "svc_103",
    name: "Deep Home Cleaning",
    category: "Cleaning",
    price: { min: 1499, max: 2999 },
    rating: 4.7,
    tags: ["popular", "safe"],
    provider_name: "SparkleClean Services",
    area: "Whitefield",
    rating_count: 423,
    available_today: false,
    popularity: 78
  },
  {
    id: "svc_104",
    name: "AC Service",
    category: "Appliance Repair",
    price: { min: 499, max: 899 },
    rating: 4.5,
    tags: ["summer", "quick"],
    provider_name: "CoolTech Repairs",
    area: "Electronic City",
    rating_count: 234,
    available_today: true,
    popularity: 67
  },
  {
    id: "svc_105",
    name: "Refrigerator Repair",
    category: "Appliance Repair",
    price: { min: 699, max: 1499 },
    rating: 4.3,
    tags: ["nearby"],
    provider_name: "FixIt Fast",
    area: "HSR Layout",
    rating_count: 156,
    available_today: true,
    popularity: 45
  },
  {
    id: "svc_106",
    name: "Pedicure & Manicure",
    category: "Salon",
    price: { min: 799, max: 1499 },
    rating: 4.9,
    tags: ["self-care"],
    provider_name: "Nail Art Studio",
    area: "JP Nagar",
    rating_count: 678,
    available_today: true,
    popularity: 88
  },
  {
    id: "svc_107",
    name: "Pest Control - Cockroaches",
    category: "Home Services",
    price: { min: 1199, max: 1899 },
    rating: 4.4,
    tags: ["eco-safe"],
    provider_name: "PestAway Solutions",
    area: "Marathahalli",
    rating_count: 189,
    available_today: false,
    popularity: 56
  },
  {
    id: "svc_108",
    name: "Car Washing - Exterior",
    category: "Auto",
    price: { min: 399, max: 799 },
    rating: 4.2,
    tags: ["mobile"],
    provider_name: "Shine & Drive",
    area: "Jayanagar",
    rating_count: 298,
    available_today: true,
    popularity: 73
  },
  {
    id: "svc_109",
    name: "Massage Therapy - Relaxing",
    category: "Wellness",
    price: { min: 999, max: 1799 },
    rating: 4.7,
    tags: ["at-home"],
    provider_name: "Zen Wellness",
    area: "Richmond Road",
    rating_count: 445,
    available_today: true,
    popularity: 82
  },
  {
    id: "svc_110",
    name: "Facial - Brightening",
    category: "Salon",
    price: { min: 899, max: 1699 },
    rating: 4.6,
    tags: ["skincare"],
    provider_name: "Glow Beauty",
    area: "Brigade Road",
    rating_count: 334,
    available_today: false,
    popularity: 91
  },
];

// Add distance to services
export const MOCK_SERVICES_WITH_DISTANCE: Service[] = MOCK_SERVICES.map((service) => ({
  ...service,
  distance: Math.round((Math.random() * 10 + 0.5) * 10) / 10
}));

// Categories for filter
export const CATEGORIES = ["All", "Salon", "Cleaning", "Appliance Repair", "Home Services", "Auto", "Wellness"];

export type SortOption = "relevance" | "price_asc" | "price_desc" | "rating" | "distance" | "popularity";

export interface UserLocation {
  lat: number;
  lng: number;
  
}