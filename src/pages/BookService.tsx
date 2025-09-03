import React, { useState, useEffect, useMemo } from "react";
import {
  Search,
  MapPin,
  Filter,
  Star,
  X,
  SlidersHorizontal,
  TrendingUp,
  Award,
  DollarSign,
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
export default function BookServicePage() {
  // UI State
  const [query, setQuery] = useState<string>("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([
    "All",
  ]);
  const [priceRange, setPriceRange] = useState<[number, number]>([399, 3000]);
  const [minRating, setMinRating] = useState<number>(0);
  const [maxDistance, setMaxDistance] = useState<number>(10);
  const [availableToday, setAvailableToday] = useState<boolean>(false);
  const [sort, setSort] = useState<SortOption>("relevance");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showFilters, setShowFilters] = useState<boolean>(false);
  const [userLocation, setUserLocation] = useState<UserLocation | null>(null);

  // Debounced query
  const [debouncedQuery, setDebouncedQuery] = useState<string>(query);
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 300);
    return () => clearTimeout(timer);
  }, [query]);

  // Location handling
  const getLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by this browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        console.log(
          "Location updated:",
          position.coords.latitude,
          position.coords.longitude
        );
      },
      (error) => {
        console.error("Error getting location:", error);
        // Fallback to Bangalore coordinates
        setUserLocation({ lat: 12.9716, lng: 77.5946 });
      }
    );
  };

  // Ranking algorithm implementation
  const calculateRelevanceScore = (service: Service, query: string): number => {
    if (!query) return 0.5; // Default relevance for discovery mode

    const q = query.toLowerCase().trim();
    let textScore = 0;

    // Exact match in name
    if (service.name.toLowerCase() === q) textScore = 1.0;
    // Prefix match in name
    else if (service.name.toLowerCase().startsWith(q)) textScore = 0.8;
    // Contains match in name
    else if (service.name.toLowerCase().includes(q)) textScore = 0.7;
    // Category match
    else if (service.category.toLowerCase().includes(q)) textScore = 0.6;
    // Tag match
    else if (service.tags?.some((tag: string) => tag.toLowerCase().includes(q)))
      textScore = 0.5;
    // Provider match
    else if (service.provider_name?.toLowerCase().includes(q)) textScore = 0.4;

    // Simple typo tolerance (basic implementation)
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

    const geoScore = Math.exp(-(service.distance || 5) / 5); // Decay beyond 5km
    const ratingScore =
      (service.rating / 5) *
      (Math.log1p(service.rating_count) / Math.log1p(200));
    const popularityScore = service.popularity / 100;
    const availabilityScore = service.available_today ? 1 : 0.5;

    // Weighted composite score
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
      weights.popularity * popularityScore +
      weights.availability * availabilityScore
    );
  };

  // Check if any filters are applied or user is searching/sorting
  const hasActiveFilters = useMemo(() => {
    return (
      debouncedQuery.trim() !== "" ||
      !selectedCategories.includes("All") ||
      priceRange[0] !== 399 ||
      priceRange[1] !== 3000 ||
      minRating > 0 ||
      maxDistance < 10 ||
      availableToday ||
      sort !== "relevance"
    );
  }, [
    selectedCategories,
    priceRange,
    minRating,
    maxDistance,
    availableToday,
    debouncedQuery,
    sort,
  ]);

  // Filter and sort services
  const filteredServices = useMemo(() => {
    const filtered = MOCK_SERVICES_WITH_DISTANCE.filter((service) => {
      // Category filter
      const categoryMatch =
        selectedCategories.includes("All") ||
        selectedCategories.includes(service.category);

      // Price filter
      const priceMatch =
        service.price.min >= priceRange[0] &&
        service.price.max <= priceRange[1];

      // Rating filter
      const ratingMatch = service.rating >= minRating;

      // Distance filter
      const distanceMatch = (service.distance || 0) <= maxDistance;

      // Availability filter
      const availabilityMatch = !availableToday || service.available_today;

      return (
        categoryMatch &&
        priceMatch &&
        ratingMatch &&
        distanceMatch &&
        availabilityMatch
      );
    });

    // Apply sorting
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
        default: {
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
      .filter((s) => s.price.min < 600)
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
        } else {
          return [...filtered, category];
        }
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
    if (priceRange[0] !== 399 || priceRange[1] !== 3000) count++;
    if (minRating > 0) count++;
    if (maxDistance < 10) count++;
    if (availableToday) count++;
    return count;
  }, [selectedCategories, priceRange, minRating, maxDistance, availableToday]);

  const clearAllFilters = () => {
    setSelectedCategories(["All"]);
    setPriceRange([399, 3000]);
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
        <Icon className="h-5 w-5 text-indigo-600" />
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
        {services.map((service) => (
          <Card
            key={service.id}
            className="min-w-[280px] hover:shadow-md transition-shadow cursor-pointer"
          >
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-medium text-gray-900 text-sm leading-tight line-clamp-2">
                  {service.name}
                </h4>
                <div className="flex items-center gap-1 text-xs ml-2">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{service.rating}</span>
                </div>
              </div>
              <p className="text-xs text-gray-500 mb-2">
                {service.provider_name} • {service.area}
              </p>
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold text-gray-900">
                  ₹{service.price.min}–₹{service.price.max}
                </span>
                <span className="text-xs text-gray-500">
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
    <Card className="group h-full hover:shadow-lg transition-all duration-200 hover:border-indigo-200">
      <CardContent className="p-6 h-full flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 text-lg leading-tight mb-1 line-clamp-2">
              {service.name}
            </h3>
            <p className="text-sm text-gray-600 truncate">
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

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          <Badge
            variant="outline"
            className="bg-indigo-50 text-indigo-700 border-indigo-200"
          >
            {service.category}
          </Badge>
          {service.tags?.slice(0, 2).map((tag) => (
            <Badge
              key={tag}
              variant="outline"
              className="bg-gray-50 text-gray-600 border-gray-200"
            >
              {tag}
            </Badge>
          ))}
          {service.available_today && (
            <Badge className="bg-green-50 text-green-700 border-green-200">
              Available today
            </Badge>
          )}
        </div>

        {/* Location & Distance */}
        <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            <span className="truncate">{service.area}</span>
          </div>
          <span>•</span>
          <span>{service.distance} km away</span>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-auto">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-bold text-gray-900">
                ₹{service.price.min}
              </span>
              <span className="text-sm text-gray-500">
                - ₹{service.price.max}
              </span>
            </div>
            <div className="text-xs text-gray-500 mt-1">
              {service.rating_count} reviews
            </div>
          </div>
          <Button className="bg-indigo-600 hover:bg-indigo-700">
            Book Now
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  const FilterPanel = ({ className = "" }: { className?: string }) => (
    <div className={`space-y-6 ${className}`}>
      {/* Categories */}
      <div>
        <h4 className="text-sm font-medium text-gray-900 mb-3">Categories</h4>
        <div className="space-y-3">
          {CATEGORIES.map((category) => (
            <div key={category} className="flex items-center space-x-2">
              <Checkbox
                id={`category-${category}`}
                checked={selectedCategories.includes(category)}
                onCheckedChange={() => toggleCategory(category)}
              />
              <Label
                htmlFor={`category-${category}`}
                className="text-sm text-gray-700 cursor-pointer"
              >
                {category}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h4 className="text-sm font-medium text-gray-900 mb-3">Price Range</h4>
        <div className="px-2">
          <Slider
            value={[priceRange[1]]}
            onValueChange={(value) => setPriceRange([priceRange[0], value[0]])}
            max={3000}
            min={399}
            step={50}
            className="w-full"
          />
          <div className="flex justify-between mt-2 text-xs text-gray-500">
            <span>₹{priceRange[0]}</span>
            <span>₹{priceRange[1]}</span>
          </div>
        </div>
      </div>

      {/* Rating */}
      <div>
        <h4 className="text-sm font-medium text-gray-900 mb-3">
          Minimum Rating
        </h4>
        <RadioGroup
          value={minRating.toString()}
          onValueChange={(value) => setMinRating(Number(value))}
        >
          {[0, 3, 4, 4.5].map((rating) => (
            <div key={rating} className="flex items-center space-x-2">
              <RadioGroupItem
                value={rating.toString()}
                id={`rating-${rating}`}
              />
              <Label
                htmlFor={`rating-${rating}`}
                className="text-sm text-gray-700 cursor-pointer"
              >
                {rating === 0 ? "Any rating" : `${rating}+ stars`}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      {/* Distance */}
      <div>
        <h4 className="text-sm font-medium text-gray-900 mb-3">Distance</h4>
        <Select
          value={maxDistance.toString()}
          onValueChange={(value) => setMaxDistance(Number(value))}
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

      {/* Availability */}
      <div className="flex items-center justify-between">
        <Label htmlFor="available-today" className="text-sm text-gray-700">
          Available today
        </Label>
        <Switch
          id="available-today"
          checked={availableToday}
          onCheckedChange={setAvailableToday}
        />
      </div>

      {/* Clear Filters */}
      {activeFiltersCount > 0 && (
        <Button variant="outline" onClick={clearAllFilters} className="w-full">
          Clear all filters
        </Button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:py-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900 lg:text-3xl">
                Find Local Services
              </h1>
              <p className="text-gray-600 mt-1 text-sm sm:text-base">
                Discover and book trusted professionals near you
              </p>
            </div>

            {/* Search Bar */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:w-auto">
              <div className="relative w-full sm:w-80">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search haircut, cleaning, repair..."
                  className="pl-10 pr-10"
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
                  className="hidden lg:flex items-center gap-2"
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  Filters
                  {activeFiltersCount > 0 && (
                    <Badge className="ml-1 bg-indigo-600 text-white">
                      {activeFiltersCount}
                    </Badge>
                  )}
                </Button>

                {/* Mobile Filter Sheet */}
                <Sheet>
                  <SheetTrigger asChild>
                    <Button
                      variant="outline"
                      className="lg:hidden flex items-center gap-2"
                    >
                      <Filter className="h-4 w-4" />
                      Filters
                      {activeFiltersCount > 0 && (
                        <Badge className="ml-1 bg-indigo-600 text-white">
                          {activeFiltersCount}
                        </Badge>
                      )}
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80 overflow-y-auto">
                    <SheetHeader>
                      <SheetTitle>Filters</SheetTitle>
                    </SheetHeader>
                    <div className="mt-6">
                      <FilterPanel />
                    </div>
                  </SheetContent>
                </Sheet>

                <Button
                  variant="outline"
                  onClick={getLocation}
                  className="flex items-center gap-2"
                >
                  <MapPin className="h-4 w-4" />
                  <span className="hidden sm:inline">Location</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-6">
        <div className="flex gap-6">
          {/* Desktop Filters Panel */}
          {showFilters && (
            <div className="hidden lg:block w-72 flex-shrink-0">
              <Card className="sticky top-24">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-gray-900">
                      Filters
                    </h3>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowFilters(false)}
                      className="h-6 w-6 p-0"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                  <FilterPanel />
                </CardContent>
              </Card>
            </div>
          )}

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Sort Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-600">
                  {filteredServices.length} services found
                </span>
                {userLocation && (
                  <Badge
                    variant="secondary"
                    className="bg-green-50 text-green-700 border-green-200"
                  >
                    📍 Location detected
                  </Badge>
                )}
              </div>

              <Select
                value={sort}
                onValueChange={(value: SortOption) => setSort(value)}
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

            {/* Discovery Rails - Only show when no active filters */}
            {discoveryRails && (
              <div className="mb-8">
                <DiscoveryRail
                  title="Near You"
                  services={discoveryRails.nearYou}
                  icon={MapPin}
                />
                <DiscoveryRail
                  title="Trending Now"
                  services={discoveryRails.trending}
                  icon={TrendingUp}
                />
                <DiscoveryRail
                  title="Top Rated"
                  services={discoveryRails.topRated}
                  icon={Award}
                />
                <DiscoveryRail
                  title="Budget Friendly"
                  services={discoveryRails.budgetPicks}
                  icon={DollarSign}
                />
              </div>
            )}

            {/* Results */}
            <div className="min-h-[400px]">
              {isLoading ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <Card key={i} className="animate-pulse">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-3">
                          <div className="h-5 w-3/4 rounded bg-gray-200" />
                          <div className="h-4 w-12 rounded bg-gray-200" />
                        </div>
                        <div className="h-4 w-1/2 rounded bg-gray-100 mb-3" />
                        <div className="h-20 rounded bg-gray-100 mb-4" />
                        <div className="flex items-center justify-between">
                          <div className="h-4 w-20 rounded bg-gray-200" />
                          <div className="h-8 w-16 rounded bg-gray-200" />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <>
                  {filteredServices.length === 0 ? (
                    <Card className="text-center p-12">
                      <CardContent className="p-0">
                        <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                          <Search className="h-8 w-8 text-gray-400" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          No services found
                        </h3>
                        <p className="text-gray-600 mb-4">
                          Try adjusting your filters or search terms
                        </p>
                        <div className="flex flex-wrap gap-2 justify-center">
                          <Button
                            variant="outline"
                            onClick={() => setQuery("")}
                          >
                            Clear search
                          </Button>
                          <Button
                            onClick={clearAllFilters}
                            className="bg-indigo-100 text-indigo-700 hover:bg-indigo-200"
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
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Custom styles for scrollbar hide */}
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
