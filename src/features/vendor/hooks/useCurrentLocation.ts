import { useRef, useState } from "react";

import { toast } from "sonner";

import {getCurrentCoordinates, reverseGeocode } from "../services/locationService";

import type { DetectedAddress } from "../services/locationService";

export function useCurrentLocation() {
  const [isLocating, setIsLocating] = useState(false);

  const locatingRef = useRef(false);

  async function fetchLocation(): Promise<DetectedAddress | null> {
    if (locatingRef.current) {
      return null;
    }

    locatingRef.current = true;

    setIsLocating(true);

    try {
      const coordinates = await getCurrentCoordinates();

      const address = await reverseGeocode(coordinates);

      toast.success("Location detected successfully");

      return address;
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to detect location",
      );

      return null;
    } finally {
      locatingRef.current = false;

      setIsLocating(false);
    }
  }

  return {
    fetchLocation,

    isLocating,
  };
}
