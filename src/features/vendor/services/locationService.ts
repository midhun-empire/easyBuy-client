export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface DetectedAddress extends Coordinates {
  addressLine: string;
  city: string;
  district: string;
  state: string;
  postalCode: string;
  country: string;
}

interface GeoapifyResult {
  address_line1?: string;
  street?: string;
  housenumber?: string;
  suburb?: string;
  city?: string;
  town?: string;
  village?: string;
  municipality?: string;
  county?: string;
  district?: string;
  state_district?: string;
  state?: string;
  postcode?: string;
  country?: string;
  country_code?: string;
}

interface GeoapifyResponse {
  results: GeoapifyResult[];
}

export function getCurrentCoordinates(): Promise<Coordinates> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation is not supported"));

      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {


        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          
        });
      },

      (error) => {
        switch (error.code) {
          case 1:
            reject(
              new Error(
                "Location permission denied. Please allow location access.",
              ),
            );

            break;

          case 2:
            reject(new Error("Unable to determine your current location."));

            break;

          case 3:
            reject(new Error("Location request timed out. Please try again."));

            break;

          default:
            reject(new Error("Unable to fetch location"));
        }
      },

      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      },
    );
  });
}

export async function reverseGeocode(
  coordinates: Coordinates,
): Promise<DetectedAddress> {
  const apiKey = import.meta.env.VITE_GEOAPIFY_API_KEY;

  if (!apiKey) {
    throw new Error("Location API key is not configured");
  }

  const params = new URLSearchParams({
    lat: String(coordinates.latitude),

    lon: String(coordinates.longitude),

    format: "json",

    lang: "en",

    apiKey,
  });

  const response = await fetch(
    `https://api.geoapify.com/v1/geocode/reverse?${params}`,

    {
      signal: AbortSignal.timeout(15000),
    },
  );

  if (!response.ok) {
    throw new Error("Unable to retrieve address details");
  }

  const data: GeoapifyResponse = await response.json();

  const result = data.results?.[0];

  if (!result) {
    throw new Error("No address found for this location");
  }

  if (result.country_code?.toLowerCase() !== "in") {
    throw new Error("EasyBuy currently supports stores in India only");
  }

  const street = [result.housenumber, result.street].filter(Boolean).join(" ");

  return {
    addressLine: result.address_line1 || street || result.suburb || "",

    city:
      result.city || result.town || result.village || result.municipality || "",

    district: result.county || result.state_district || result.district || "",

    state: result.state || "",

    postalCode: result.postcode || "",

    country: "India",

    latitude: coordinates.latitude,

    longitude: coordinates.longitude,
  };
}
