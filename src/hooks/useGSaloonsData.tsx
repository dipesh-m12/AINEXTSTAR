/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
interface Location {
  lat: number;
  lng: number;
}

interface Geometry {
  location: Location;
}

interface Place {
  place_id: string;
  name: string;
  vicinity?: string;
  formatted_address?: string;
  formatted_phone_number?: string;
  types: string[];
  geometry: Geometry;
  rating?: number;
  user_ratings_total?: number;
}

interface Salon {
  id: string;
  name: string;
  address: string;
  phone: string;
  type: string;
  distance: number;
  lat: number;
  lng: number;
  rating: number | null;
  user_ratings_total: number;
}

const useGSalonData = () => {
  const [salons, setSalons] = useState<Salon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const GOOGLE_API_KEY = "AIzaSyAuNxa7SCmjyb7k2P3tRXc3vZg5zs7THuc";

    const fetchSalons = async (latitude: number, longitude: number) => {
      try {
        let allSalons: Place[] = [];

        // Search 1: Nearby Search for beauty-related places
        try {
          const nearbyUrl = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${latitude},${longitude}&radius=15000&type=beauty_salon|hair_care|spa&key=${GOOGLE_API_KEY}`;
          const nearbyResponse = await fetch(nearbyUrl);
          if (nearbyResponse.ok) {
            const nearbyData: { status: string; results: Place[] } =
              await nearbyResponse.json();
            if (nearbyData.status === "OK") {
              allSalons = [...allSalons, ...nearbyData.results];
              console.log("Nearby search results:", nearbyData.results.length);
            } else {
              console.log(
                "Nearby search failed with status:",
                nearbyData.status
              );
            }
          }
        } catch (err) {
          console.log("Nearby search failed:", err);
        }

        // Add delay to avoid rate limiting
        await new Promise((resolve) => setTimeout(resolve, 200));

        // Search 2: Text Search for "salon"
        try {
          const searchUrl = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=salon&location=${latitude},${longitude}&radius=15000&key=${GOOGLE_API_KEY}`;
          const searchResponse = await fetch(searchUrl);
          if (searchResponse.ok) {
            const searchData: { status: string; results: Place[] } =
              await searchResponse.json();
            if (searchData.status === "OK") {
              allSalons = [...allSalons, ...searchData.results];
              console.log("Text search results:", searchData.results.length);
            }
          }
        } catch (err) {
          console.log("Text search failed:", err);
        }

        // Add delay to avoid rate limiting
        await new Promise((resolve) => setTimeout(resolve, 200));

        // Search 3: Text Search for "beauty salon"
        try {
          const beautyUrl = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=beauty+salon&location=${latitude},${longitude}&radius=15000&key=${GOOGLE_API_KEY}`;
          const beautyResponse = await fetch(beautyUrl);
          if (beautyResponse.ok) {
            const beautyData: { status: string; results: Place[] } =
              await beautyResponse.json();
            if (beautyData.status === "OK") {
              allSalons = [...allSalons, ...beautyData.results];
              console.log(
                "Beauty salon search results:",
                beautyData.results.length
              );
            }
          }
        } catch (err) {
          console.log("Beauty salon search failed:", err);
        }

        // Add delay to avoid rate limiting
        await new Promise((resolve) => setTimeout(resolve, 200));

        // Search 4: Text Search for "hair salon"
        try {
          const hairUrl = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=hair+salon&location=${latitude},${longitude}&radius=15000&key=${GOOGLE_API_KEY}`;
          const hairResponse = await fetch(hairUrl);
          if (hairResponse.ok) {
            const hairData = await hairResponse.json();
            if (hairData.status === "OK") {
              allSalons = [...allSalons, ...hairData.results];
              console.log(
                "Hair salon search results:",
                hairData.results.length
              );
            }
          }
        } catch (err) {
          console.log("Hair salon search failed:", err);
        }

        // Remove duplicates based on place_id
        const uniqueSalons = allSalons.filter(
          (salon, index, self) =>
            index === self.findIndex((s) => s.place_id === salon.place_id)
        );

        console.log("Unique salons after deduplication:", uniqueSalons.length);

        if (uniqueSalons.length === 0) {
          throw new Error("No salons found in your area");
        }

        // SMART FILTERING - Only keep actual salon businesses
        const filteredSalons = uniqueSalons.filter((place) => {
          // Check if it has a proper name
          const hasName = place.name && !place.name.includes("Unnamed");

          // Check if it's a relevant salon type
          const isRelevantType = place.types.some((type: string) =>
            ["beauty_salon", "hair_care", "spa"].includes(type)
          );

          // OR check if the name contains salon-related keywords
          const nameKeywords = [
            "salon",
            "beauty",
            "spa",
            "hair",
            "nail",
            "cosmetic",
            "parlour",
            "parlor",
          ];
          const hasRelevantKeywords =
            hasName &&
            nameKeywords.some((keyword) =>
              place.name.toLowerCase().includes(keyword)
            );

          // Must have coordinates
          const hasCoordinates =
            place.geometry?.location?.lat && place.geometry?.location?.lng;

          // Exclude generic locations (e.g., administrative areas)
          const excludeTypes = [
            "locality",
            "sublocality",
            "administrative_area_level_1",
            "administrative_area_level_2",
            "route",
            "street_address",
          ];
          const notGenericLocation = !place.types.some((type: string) =>
            excludeTypes.includes(type)
          );

          return (
            hasCoordinates &&
            notGenericLocation &&
            (isRelevantType || hasRelevantKeywords)
          );
        });

        console.log("Filtered relevant salons:", filteredSalons.length);

        // Process all the filtered salon data
        const processedSalons = filteredSalons.map((place, index) => {
          // Calculate distance from your location
          const distance = calculateDistance(
            latitude,
            longitude,
            place.geometry.location.lat,
            place.geometry.location.lng
          );

          return {
            id: place.place_id || `salon_${index}`,
            name: place.name || `Salon ${index + 1}`,
            address:
              place.vicinity ||
              place.formatted_address ||
              "Address not available",
            phone: place.formatted_phone_number || "Not available",
            type: getSalonType(place.types),
            distance: Math.round(distance),
            lat: place.geometry.location.lat,
            lng: place.geometry.location.lng,
            rating: place.rating || null,
            user_ratings_total: place.user_ratings_total || 0,
          };
        });

        // Sort by distance (closest first) and keep within 20km
        const sortedSalons = processedSalons
          .filter((salon) => salon.distance <= 20000) // Within 20km
          .sort((a, b) => a.distance - b.distance)
          .slice(0, 25); // Keep top 25 closest

        console.log("Final number of salons found:", sortedSalons.length);

        setSalons(sortedSalons as any);
        setError(null);
      } catch (err: any) {
        console.error("Error fetching salons:", err);
        setError(
          err instanceof Error ? err.message : "An unknown error occurred"
        );
      } finally {
        setLoading(false);
      }
    };

    // Helper function to determine salon type
    const getSalonType = (types: string | string[]) => {
      if (types.includes("hair_care")) return "Hair Salon";
      if (types.includes("beauty_salon")) return "Beauty Salon";
      if (types.includes("spa")) return "Spa";
      return "Beauty Salon";
    };

    // Calculate distance between two coordinates (Haversine formula)
    const calculateDistance = (
      lat1: number,
      lon1: number,
      lat2: number,
      lon2: number
    ) => {
      const R = 6371e3; // Earth's radius in meters
      const φ1 = (lat1 * Math.PI) / 180;
      const φ2 = (lat2 * Math.PI) / 180;
      const Δφ = ((lat2 - lat1) * Math.PI) / 180;
      const Δλ = ((lon2 - lon1) * Math.PI) / 180;

      const a =
        Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
        Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

      return R * c; // Distance in meters
    };

    const getCurrentPosition = () => {
      if (!navigator.geolocation) {
        setError("Geolocation is not supported by this browser");
        setLoading(false);
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          console.log("Current position:", { latitude, longitude });
          fetchSalons(latitude, longitude);
        },
        (err) => {
          console.error("Geolocation error:", err);
          setError(`Geolocation error: ${err.message}`);
          setLoading(false);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000, // Cache for 5 minutes
        }
      );
    };

    getCurrentPosition();
  }, []);

  return { salons, loading, error };
};

export default useGSalonData;
