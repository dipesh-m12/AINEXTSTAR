/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";

interface Address {
  display_name?: string;
  phone?: string;
}

interface Place {
  phone: string | undefined;
  place_id?: string;
  osm_id?: string;
  osm_type?: string;
  name?: string;
  display_name?: string;
  lat: string;
  lon: string;
  type: string;
  tag_type?: string;
  class?: string;
  importance?: number;
  address?: Address;
}

interface Salon {
  id: string | number;
  name: string;
  address: string;
  phone: string;
  type: string;
  distance: number;
  lat: number;
  lng: number;
  osm_type?: string;
  importance: number;
  tag_type?: string;
}

const useSalonData = () => {
  const [salons, setSalons] = useState<Salon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSalons = async (latitude: number, longitude: number) => {
      try {
        // console.log(
        //   `Fetching salons for coordinates: ${latitude}, ${longitude}`
        // );

        const LOCATIONIQ_API_KEY = "pk.9877a9aedb892742d5a8e46d4d022d60";
        let allSalons: Place[] = [];

        // Search 1: Nearby places with larger radius and more tags
        try {
          // console.log("Starting nearby search...");
          const nearbyResponse = await fetch(
            `https://us1.locationiq.com/v1/nearby?key=${LOCATIONIQ_API_KEY}&lat=${latitude}&lon=${longitude}&tag=shop:beauty,shop:hairdresser,amenity:spa,shop:massage,shop:cosmetics&radius=15000&limit=50&format=json`
          );
          if (nearbyResponse.ok) {
            const nearbyData: Place[] = await nearbyResponse.json();
            console.log("Nearby search results:", nearbyData.length);
            allSalons = [...allSalons, ...nearbyData];
          }
        } catch (err) {
          console.log("Nearby search failed:", err);
        }

        // Add delay to avoid rate limiting
        await new Promise((resolve) => setTimeout(resolve, 200));

        // Search 2: Text search for "salon"
        try {
          // console.log("Starting text search for salon...");
          const searchResponse = await fetch(
            `https://us1.locationiq.com/v1/search?key=${LOCATIONIQ_API_KEY}&q=salon&lat=${latitude}&lon=${longitude}&limit=15&format=json&addressdetails=1`
          );
          if (searchResponse.ok) {
            const searchData: Place[] = await searchResponse.json();
            // console.log("Text search results:", searchData.length);
            allSalons = [...allSalons, ...searchData];
          }
        } catch (err) {
          console.log("Text search failed:", err);
        }

        // Add delay to avoid rate limiting
        await new Promise((resolve) => setTimeout(resolve, 200));

        // Search 3: Search for "beauty salon" keyword
        try {
          // console.log("Starting beauty search...");
          const beautyResponse = await fetch(
            `https://us1.locationiq.com/v1/search?key=${LOCATIONIQ_API_KEY}&q=beauty salon&lat=${latitude}&lon=${longitude}&limit=15&format=json&addressdetails=1`
          );
          if (beautyResponse.ok) {
            const beautyData = await beautyResponse.json();
            // console.log("Beauty search results:", beautyData.length);
            allSalons = [...allSalons, ...beautyData];
          }
        } catch (err) {
          console.log("Beauty search failed:", err);
        }

        // Add delay to avoid rate limiting
        await new Promise((resolve) => setTimeout(resolve, 200));

        // Search 4: Search for "hair salon" keyword
        try {
          // console.log("Starting hair salon search...");
          const hairResponse = await fetch(
            `https://us1.locationiq.com/v1/search?key=${LOCATIONIQ_API_KEY}&q=hair salon&lat=${latitude}&lon=${longitude}&limit=15&format=json&addressdetails=1`
          );
          if (hairResponse.ok) {
            const hairData: Place[] = await hairResponse.json();
            console.log("Hair search results:", hairData.length);
            allSalons = [...allSalons, ...hairData];
          }
        } catch (err) {
          console.log("Hair search failed:", err);
        }

        // console.log("Total results from all searches:", allSalons.length);

        // Remove duplicates based on place_id or osm_id
        const uniqueSalons = allSalons.filter((salon, index, self) => {
          const identifier = salon.place_id || salon.osm_id;
          return (
            index ===
            self.findIndex((s) => (s.place_id || s.osm_id) === identifier)
          );
        });

        // console.log("Unique salons after deduplication:", uniqueSalons.length);

        if (uniqueSalons.length === 0) {
          throw new Error("No salons found in your area");
        }

        // console.log("Raw LocationIQ Combined Response:", uniqueSalons);

        // SMART FILTERING - Only keep actual salon businesses
        const filteredSalons = uniqueSalons.filter((place) => {
          // Check if it has a proper name
          const hasName =
            place.name ||
            (place.display_name && !place.display_name.includes("Unnamed"));

          // Check if it's a relevant salon type
          const isRelevantType =
            place.tag_type &&
            ["hairdresser", "beauty", "spa", "massage", "cosmetics"].includes(
              place.tag_type
            );

          // OR check if the name/display_name contains salon-related keywords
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
              (place.name || place.display_name || "")
                .toLowerCase()
                .includes(keyword)
            );

          // Must have coordinates
          const hasCoordinates = place.lat && place.lon;

          // Exclude generic locations (cities, roads, etc.)
          const excludeTypes = [
            "city",
            "town",
            "village",
            "road",
            "street",
            "highway",
            "administrative",
          ];
          const notGenericLocation = !excludeTypes.includes(place.type);

          return (
            hasCoordinates &&
            notGenericLocation &&
            (isRelevantType || hasRelevantKeywords)
          );
        });

        // console.log("Filtered relevant salons:", filteredSalons.length);

        // Process all the filtered salon data
        const processedSalons = filteredSalons.map((place, index) => {
          // Calculate distance from your location
          const distance = calculateDistance(
            latitude,
            longitude,
            parseFloat(place.lat),
            parseFloat(place.lon)
          );

          // Extract salon name from display_name or name field
          const name =
            place.name ||
            (place.display_name
              ? place.display_name.split(",")[0]
              : `Salon ${index + 1}`);

          return {
            id: place.place_id || place.osm_id || index,
            name: name,
            address:
              place.display_name ||
              place.address?.display_name ||
              "Address not available",
            phone: place.phone || place.address?.phone || "Not available",
            type: getSalonType(place.tag_type, place.type),
            distance: Math.round(distance),
            lat: parseFloat(place.lat),
            lng: parseFloat(place.lon),
            osm_type: place.osm_type,
            importance: place.importance || 0,
            tag_type: place.tag_type,
          };
        });

        // Sort by distance (closest first) and keep within 20km
        const sortedSalons = processedSalons
          .filter((salon) => salon.distance <= 20000) // Within 20km
          .sort((a, b) => a.distance - b.distance)
          .slice(0, 25); // Keep top 25 closest

        // console.log("Final number of salons found:", sortedSalons.length);

        // Log each salon
        // sortedSalons.forEach((salon, index) => {
        //   console.log(`Salon ${index + 1}:`, {
        //     name: salon.name,
        //     address: salon.address.substring(0, 50) + "...",
        //     distance: `${salon.distance}m`,
        //     type: salon.type,
        //     tag_type: salon.tag_type,
        //   });
        // });

        setSalons(sortedSalons);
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
    const getSalonType = (
      tagType: string | undefined,
      type: string | undefined
      // _classType: string | undefined
    ) => {
      if (tagType === "hairdresser" || type === "hairdresser")
        return "Hair Salon";
      if (tagType === "beauty" || type === "beauty") return "Beauty Salon";
      if (tagType === "spa" || type === "spa") return "Spa";
      if (tagType === "massage" || type === "massage") return "Massage Parlor";
      if (tagType === "cosmetics" || type === "cosmetics")
        return "Cosmetics Store";
      if (type === "amenity") return "Spa";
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

export default useSalonData;
