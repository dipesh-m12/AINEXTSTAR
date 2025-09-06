import React, { useState, useEffect, useMemo } from "react";
import {
  Search,
  MapPin,
  Filter,
  Star,
  X,
  SlidersHorizontal,
  TrendingUp,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { MOCK_SERVICES_WITH_DISTANCE, CATEGORIES } from "@/lib/mock-service";
import type { Service, SortOption, UserLocation } from "@/lib/mock-service";
import { useNavigate } from "react-router-dom";
import BookingModal, { type BookingFormData } from "@/components/BookingModal";

// Helper function to add 30 minutes to a time string
const add30Minutes = (time: string): string => {
  const [hours, minutes] = time.split(":").map(Number);
  let newHours = hours;
  let newMinutes = minutes + 30;

  if (newMinutes >= 60) {
    newHours += 1;
    newMinutes -= 60;
  }

  return `${newHours.toString().padStart(2, "0")}:${newMinutes.toString().padStart(2, "0")}`;
};

// Ranking algorithm implementation
const calculateRelevanceScore = (service: Service, query: string): number => {
  if (!query) return 0.5;

  const q = query.toLowerCase().trim();
  let textScore = 0;

  if (service.name.toLowerCase() === q) textScore = 1.0;
  else if (service.name.toLowerCase().startsWith(q)) textScore = 0.8;
  else if (service.name.toLowerCase().includes(q)) textScore = 0.7;
  else if (service.category.toLowerCase().includes(q)) textScore = 0.6;
  else if (service.tags?.some((tag: string) => tag.toLowerCase().includes(q)))
    textScore = 0.5;
  else if (service.provider_name?.toLowerCase().includes(q)) textScore = 0.4;

  if (textScore === 0) {
    const queryWords = q.split(" ");
    const nameWords = service.name.toLowerCase().split(" ");
    for (const qWord of queryWords) {
      for (const nWord of nameWords) {
        if (Math.abs(qWord.length - nWord.length) <= 1) {
          let differences = 0;
          const maxLen = Math.max(qWord.length, nWord.length);
          for (let i = 0; i < maxLen; i++) {
            if (qWord[i] !== nWord[i]) differences++;
          }
          if (differences <= 1) textScore = Math.max(textScore, 0.3);
        }
      }
    }
  }

  const geoScore = Math.exp(-(service.distance || 5) / 5);
  const ratingScore =
    (service.rating / 5) * (Math.log1p(service.rating_count) / Math.log1p(200));
  const priceScore = 1 - (service.price.min / 3000);
  const popularityScore = service.popularity / 100;
  const availabilityScore = service.available_today ? 1 : 0.5;

  const weights = {
    text: 0.4,
    geo: 0.2,
    rating: 0.15,
    price: 0.1,
    popularity: 0.1,
    availability: 0.05,
  };

  return (
    weights.text * textScore +
    weights.geo * geoScore +
    weights.rating * ratingScore +
    weights.price * priceScore +
    weights.popularity * popularityScore +
    weights.availability * availabilityScore
  );
};

export default function BookServicePage() {
  // UI State
  const [query, setQuery] = useState<string>("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>(["All"]);
  const [priceRange, setPriceRange] = useState<[number, number]>([299, 2500]);
  const [minRating, setMinRating] = useState<number>(0);
  const [maxDistance, setMaxDistance] = useState<number>(10);
  const [availableToday, setAvailableToday] = useState<boolean>(false);
  const [sort, setSort] = useState<SortOption>("relevance");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showFilters, setShowFilters] = useState<boolean>(false);
  const [userLocation, setUserLocation] = useState<UserLocation | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);
  const navigate = useNavigate();

  // Debounced query
  const [debouncedQuery, setDebouncedQuery] = useState<string>(query);
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 300);
    return () => clearTimeout(timer);
  }, [query]);

  // Location handling
  const getLocation = () => {
    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported by this browser.");
      setUserLocation({ lat: 12.9716, lng: 77.5946 });
      return;
    }

    setIsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setLocationError(null);
        setIsLoading(false);
      },
      (error) => {
        console.error("Error getting location:", error);
        setLocationError("Unable to fetch location. Using default location.");
        setUserLocation({ lat: 12.9716, lng: 77.5946 });
        setIsLoading(false);
      }
    );
  };

  // Handle booking actions
  const handleBookNow = (service: Service) => {
    setSelectedService(service);
    setIsBookingOpen(true);
  };

  const handleBookingSubmit = (bookingData: BookingFormData) => {
    if (!selectedService) return;

    const booking = {
      id: `booking_${Date.now()}`,
      service_id: selectedService.id,
      service_name: selectedService.name,
      provider_name: selectedService.provider_name,
      price: selectedService.price.min,
      address: bookingData.address,
      phone: bookingData.phone,
      notes: bookingData.notes,
      slot_start: `${bookingData.date}T${bookingData.time}:00`,
      slot_end: `${bookingData.date}T${add30Minutes(bookingData.time)}:00`,
      status: "PENDING" as const,
    };

    navigate("/checkout", { state: { booking } });
  };

  // Check if any filters are applied or user is searching/sorting
  const hasActiveFilters = useMemo(() => {
    return (
      debouncedQuery.trim() !== "" ||
      !selectedCategories.includes("All") ||
      priceRange[0] !== 299 ||
      priceRange[1] !== 2500 ||
      minRating > 0 ||
      maxDistance < 10 ||
      availableToday ||
      sort !== "relevance"
    );
  }, [
    debouncedQuery,
    selectedCategories,
    priceRange,
    minRating,
    maxDistance,
    availableToday,
    sort,
  ]);

  // Filter and sort services
  const filteredServices = useMemo(() => {
    const filtered = MOCK_SERVICES_WITH_DISTANCE.filter((service) => {
      const categoryMatch =
        selectedCategories.includes("All") ||
        selectedCategories.includes(service.category);
      const priceMatch =
        service.price.min >= priceRange[0] &&
        service.price.max <= priceRange[1];
      const ratingMatch = service.rating >= minRating;
      const distanceMatch = (service.distance || 0) <= maxDistance;
      const availabilityMatch = !availableToday || service.available_today;

      return (
        categoryMatch &&
        priceMatch &&
        ratingMatch &&
        distanceMatch &&
        availabilityMatch
      );
    });

    filtered.sort((a, b) => {
      switch (sort) {
        case "price_asc":
          return a.price.min - b.price.min;
        case "price_desc":
          return b.price.max - a.price.max;
        case "rating":
          return b.rating - a.rating || b.rating_count - a.rating_count;
        case "distance":
          return (a.distance || 0) - (b.distance || 0);
        case "popularity":
          return b.popularity - a.popularity;
        case "relevance":
        default:
          {
            const scoreA = calculateRelevanceScore(a, debouncedQuery);
            const scoreB = calculateRelevanceScore(b, debouncedQuery);
            return scoreB - scoreA || (a.distance || 0) - (b.distance || 0);
          }
      }
    });

    return filtered;
  }, [
    debouncedQuery,
    selectedCategories,
    priceRange,
    minRating,
    maxDistance,
    availableToday,
    sort,
  ]);

  // Discovery rails for empty query
  const discoveryRails = useMemo(() => {
    if (hasActiveFilters) return null;

    const nearYou = [...MOCK_SERVICES_WITH_DISTANCE]
      .sort(
        (a, b) =>
          (a.distance || 0) * 0.3 +
          (5 - a.rating) * 0.7 -
          ((b.distance || 0) * 0.3 + (5 - b.rating) * 0.7)
      )
      .slice(0, 4);

    const trending = [...MOCK_SERVICES_WITH_DISTANCE]
      .sort((a, b) => b.popularity - a.popularity)
      .slice(0, 4);

    const topRated = [...MOCK_SERVICES_WITH_DISTANCE]
      .sort(
        (a, b) =>
          b.rating * Math.log1p(b.rating_count) -
          a.rating * Math.log1p(a.rating_count)
      )
      .slice(0, 4);

    const budgetPicks = [...MOCK_SERVICES_WITH_DISTANCE]
      .filter((s) => s.price.min < 500)
      .sort((a, b) => a.price.min - b.price.min)
      .slice(0, 4);

    return { nearYou, trending, topRated, budgetPicks };
  }, [hasActiveFilters]);

  // Toggle category selection
  const toggleCategory = (category: string) => {
    if (category === "All") {
      setSelectedCategories(["All"]);
    } else {
      setSelectedCategories((prev) => {
        const filtered = prev.filter((c) => c !== "All");
        if (filtered.includes(category)) {
          const newCategories = filtered.filter((c) => c !== category);
          return newCategories.length === 0 ? ["All"] : newCategories;
        }
        return [...filtered, category];
      });
    }
  };

  // Simulate loading
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 300);
    return () => clearTimeout(timer);
  }, [
    debouncedQuery,
    selectedCategories,
    priceRange,
    minRating,
    maxDistance,
    availableToday,
    sort,
  ]);

  // Get active filters count
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (!selectedCategories.includes("All")) count++;
    if (priceRange[0] !== 299 || priceRange[1] !== 2500) count++;
    if (minRating > 0) count++;
    if (maxDistance < 10) count++;
    if (availableToday) count++;
    return count;
  }, [selectedCategories, priceRange, minRating, maxDistance, availableToday]);

  const clearAllFilters = () => {
    setSelectedCategories(["All"]);
    setPriceRange([299, 2500]);
    setMinRating(0);
    setMaxDistance(10);
    setAvailableToday(false);
    setQuery("");
  };

  const DiscoveryRail = ({
    title,
    services,
    icon: Icon,
  }: {
    title: string;
    services: Service[];
    icon: React.ElementType;
  }) => (
    <div className="mb-8">
      <div className="mb-4 flex items-center gap-2">
        <Icon className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold text-foreground font-heading">{title}</h3>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide ">
        {services.map((service) => (
          <Card
            key={service.id}
            className="min-w-[280px] hover:shadow-sm transition-all duration-200 hover:border-primary/30 cursor-pointer"
            onClick={() => handleBookNow(service)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && handleBookNow(service)}
          >
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-medium text-foreground text-sm leading-tight line-clamp-2">
                  {service.name}
                </h4>
                <div className="flex items-center gap-1 text-xs ml-2">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{service.rating}</span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mb-2">
                {service.provider_name} • {service.area}
              </p>
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold text-foreground">
                  ₹{service.price.min}–₹{service.price.max}
                </span>
                <span className="text-xs text-muted-foreground">
                  {service.distance}km
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const ServiceCard = ({ service }: { service: Service; index: number }) => (
    <Card className="group h-full hover:shadow-lg transition-all duration-200 hover:border-primary/30 beauty-glow/10">
      <CardContent className="p-6 h-full flex flex-col">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground text-lg leading-tight mb-1 line-clamp-2">
              {service.name}
            </h3>
            <p className="text-sm text-muted-foreground truncate">
              {service.provider_name}
            </p>
          </div>
          <Badge
            variant="secondary"
            className="ml-2 flex items-center gap-1 bg-yellow-50 text-yellow-800 border-yellow-200"
          >
            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">{service.rating}</span>
          </Badge>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-4">
          <Badge
            variant="outline"
            className="bg-primary/10 text-primary border-primary/30"
          >
            {service.category}
          </Badge>
          {service.tags?.slice(0, 2).map((tag) => (
            <Badge
              key={tag}
              variant="outline"
              className="bg-accent/10 text-accent border-accent/30"
            >
              {tag}
            </Badge>
          ))}
          {service.available_today && (
            <Badge className="bg-green-100 text-green-800 border-green-300">
              Available today
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            <span className="truncate">{service.area}</span>
          </div>
          <span>•</span>
          <span>{service.distance} km away</span>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-border mt-auto">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-bold text-foreground">
                ₹{service.price.min}
              </span>
              <span className="text-sm text-muted-foreground">
                - ₹{service.price.max}
              </span>
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              {service.rating_count} reviews
            </div>
          </div>
          <Button
            className="bg-primary hover:bg-primary/90 text-primary-foreground "
            onClick={() => handleBookNow(service)}
            aria-label={`Book ${service.name}`}
          >
            Book Now
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  const FilterPanel = ({ className = "" }: { className?: string }) => (
    <div className={`space-y-6 ${className}`}>
      <div>
        <h4 className="text-sm font-medium text-foreground mb-3 font-heading">Services</h4>
        <div className="space-y-3">
          {CATEGORIES.map((category) => (
            <div key={category} className="flex items-center space-x-2">
              <Checkbox
                id={`category-${category}`}
                checked={selectedCategories.includes(category)}
                onCheckedChange={() => toggleCategory(category)}
                aria-label={`Select ${category} category`}
              />
              <Label
                htmlFor={`category-${category}`}
                className="text-sm text-muted-foreground cursor-pointer"
              >
                {category}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium text-foreground mb-3 font-heading">Price Range</h4>
        <div className="px-2">
          <Slider
            value={priceRange}
            onValueChange={(value) => setPriceRange(value as [number, number])}
            max={2500}
            min={299}
            step={50}
            className="w-full"
            range
          />
          <div className="flex justify-between mt-2 text-xs text-muted-foreground">
            <span>₹{priceRange[0]}</span>
            <span>₹{priceRange[1]}</span>
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium text-foreground mb-3 font-heading">
          Minimum Rating
        </h4>
        <RadioGroup
          value={minRating.toString()}
          onValueChange={(value) => setMinRating(Number(value))}
          aria-label="Minimum rating filter"
        >
          {[0, 3, 4, 4.5].map((rating) => (
            <div key={rating} className="flex items-center space-x-2">
              <RadioGroupItem
                value={rating.toString()}
                id={`rating-${rating}`}
              />
              <Label
                htmlFor={`rating-${rating}`}
                className="text-sm text-muted-foreground cursor-pointer"
              >
                {rating === 0 ? "Any rating" : `${rating}+ stars`}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      <div>
        <h4 className="text-sm font-medium text-foreground mb-3 font-heading">Distance</h4>
        <Select
          value={maxDistance.toString()}
          onValueChange={(value) => setMaxDistance(Number(value))}
          aria-label="Maximum distance filter"
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="2">Within 2 km</SelectItem>
            <SelectItem value="5">Within 5 km</SelectItem>
            <SelectItem value="10">Within 10 km</SelectItem>
            <SelectItem value="20">Within 20 km</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center justify-between">
        <Label htmlFor="available-today" className="text-sm text-muted-foreground">
          Available today
        </Label>
        <Switch
          id="available-today"
          checked={availableToday}
          onCheckedChange={setAvailableToday}
          aria-label="Available today toggle"
        />
      </div>

      {activeFiltersCount > 0 && (
        <Button
          variant="outline"
          onClick={clearAllFilters}
          className="w-full border-primary/30 text-primary hover:bg-primary/10"
          aria-label="Clear all filters"
        >
          Clear all filters
        </Button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen salon-gradient-bg">
      {/* Professional Header with Beauty Salon Theme */}
      <div className="bg-card/95 backdrop-blur-sm border-b border-border sticky top-0 z-40 shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:py-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Elegant Title Section */}
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground lg:text-3xl font-heading salon-title">
                Find Salon Services
              </h1>
              <p className="text-muted-foreground mt-1 text-sm sm:text-base salon-accent">
                Discover and book trusted beauty professionals near you
              </p>
            </div>

            {/* Refined Search Section */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:w-auto">
              <div className="relative w-full sm:w-80">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search haircut, facial, manicure..."
                  className="pl-10 pr-10 h-11 border-border focus:border-primary focus:ring-primary/30"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                {query && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setQuery("")}
                    className="absolute right-1 top-1/2 -translate-y-1/2 h-6 w-6 p-0"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>

              <div className="flex gap-2">
                {/* Desktop Filter Button */}
                <Button
                  variant="outline"
                  onClick={() => setShowFilters(!showFilters)}
                  className="hidden lg:flex items-center gap-2 h-11 border-border hover:bg-accent/80"
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  Filters
                  {activeFiltersCount > 0 && (
                    <Badge className="ml-1 bg-primary text-primary-foreground">
                      {activeFiltersCount}
                    </Badge>
                  )}
                </Button>

                {/* Mobile Filter Sheet */}
                <Sheet>
                  <SheetTrigger asChild>
                    <Button
                      variant="outline"
                      className="lg:hidden flex items-center gap-2 h-11 border-border hover:bg-accent/50"
                    >
                      <Filter className="h-4 w-4" />
                      Filters
                      {activeFiltersCount > 0 && (
                        <Badge className="ml-1 bg-primary text-primary-foreground">
                          {activeFiltersCount}
                        </Badge>
                      )}
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80 overflow-y-auto">
                    <SheetHeader>
                      <SheetTitle className="font-heading">Filters</SheetTitle>
                    </SheetHeader>
                    <div className="mt-6">
                      <FilterPanel />
                    </div>
                  </SheetContent>
                </Sheet>

                {/* Location Button */}
                <Button
                  variant="outline"
                  onClick={getLocation}
                  className="flex items-center gap-2 h-11 border-border hover:bg-accent/80"
                >
                  <MapPin className="h-4 w-4" />
                  <span className="hidden sm:inline">Location</span>
                </Button>

                {/* Profile Button */}
                <Button
                  variant="outline"
                  onClick={() => navigate("/profile")}
                  className="flex items-center gap-2 h-11 border-border hover:bg-accent/80"
                >
                  <User className="h-4 w-4" />
                  <span className="hidden sm:inline">Profile</span>
                </Button>
              </div>
            </div>
          </div>

          {/* Enhanced Status Indicators */}
          {(userLocation || query || activeFiltersCount > 0) && (
            <div className="mt-4 flex flex-wrap gap-2 justify-center lg:justify-start">
              {userLocation && (
                <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-300 animate-float">
                  📍 Location detected
                </Badge>
              )}
              {query && (
                <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/30">
                  🔍 Searching: "{query.slice(0, 20)}{query.length > 20 ? '...' : ''}"
                </Badge>
              )}
              {activeFiltersCount > 0 && (
                <Badge variant="secondary" className="bg-accent/10 text-accent-foreground border-accent/30">
                  🔧 {activeFiltersCount} filter{activeFiltersCount > 1 ? 's' : ''} active
                </Badge>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-6">
        <div className="flex gap-6">
          {showFilters && (
            <div className="hidden lg:block w-72 flex-shrink-0">
              <Card className="sticky top-24 beauty-glow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-foreground font-heading">
                      Filters
                    </h3>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowFilters(false)}
                      className="h-6 w-6 p-0"
                      aria-label="Close filters"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                  <FilterPanel />
                </CardContent>
              </Card>
            </div>
          )}

          <div className="flex-1 min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-4">
                <span className="text-sm text-muted-foreground">
                  {filteredServices.length} services found
                </span>
                {userLocation && (
                  <Badge
                    variant="secondary"
                    className="bg-green-100 text-green-800 border-green-300"
                  >
                    📍 Location detected
                  </Badge>
                )}
              </div>

              <Select
                value={sort}
                onValueChange={(value: SortOption) => setSort(value)}
                aria-label="Sort services"
              >
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relevance">Best Match</SelectItem>
                  <SelectItem value="distance">Nearest First</SelectItem>
                  <SelectItem value="rating">Top Rated</SelectItem>
                  <SelectItem value="price_asc">Price: Low to High</SelectItem>
                  <SelectItem value="price_desc">Price: High to Low</SelectItem>
                  <SelectItem value="popularity">Most Popular</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {discoveryRails && (
              <div className="mb-8">
                <DiscoveryRail
                  title="Trending Now"
                  services={discoveryRails.trending}
                  icon={TrendingUp}
                />
              </div>
            )}

            <div className="min-h-[400px]">
              {isLoading ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <Card key={i} className="animate-pulse">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-3">
                          <div className="h-5 w-3/4 rounded bg-muted" />
                          <div className="h-4 w-12 rounded bg-muted" />
                        </div>
                        <div className="h-4 w-1/2 rounded bg-muted/60 mb-3" />
                        <div className="h-20 rounded bg-muted/60 mb-4" />
                        <div className="flex items-center justify-between">
                          <div className="h-4 w-20 rounded bg-muted" />
                          <div className="h-8 w-16 rounded bg-primary/20" />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : filteredServices.length === 0 ? (
                <Card className="text-center p-12 beauty-glow">
                  <CardContent className="p-0">
                    <div className="mx-auto w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mb-4">
                      <Search className="h-8 w-8 text-accent" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2 font-heading">
                      No services found
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      Try adjusting your filters or search terms
                    </p>
                    <div className="flex flex-wrap gap-2 justify-center">
                      <Button
                        variant="outline"
                        onClick={() => setQuery("")}
                        className="border-primary/30 text-primary hover:bg-primary/10"
                        aria-label="Clear search"
                      >
                        Clear search
                      </Button>
                      <Button
                        onClick={clearAllFilters}
                        className="bg-accent/20 text-accent hover:bg-accent/30"
                        aria-label="Reset filters"
                      >
                        Reset filters
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredServices.map((service, idx) => (
                    <ServiceCard
                      key={service.id}
                      service={service}
                      index={idx}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {selectedService && (
        <BookingModal
          service={selectedService}
          isOpen={isBookingOpen}
          onClose={() => setIsBookingOpen(false)}
          onBookingSubmit={handleBookingSubmit}
        />
      )}

      <style jsx global>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .line-clamp-2 {
          overflow: hidden;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
        }
      `}</style>
    </div>
  );
}
