import { useEffect, useState } from "react";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { z } from "zod";

import { MapPin, LocateFixed, Loader2, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";

import { Label } from "@/components/ui/label";

import { useUpdateStoreAddress } from "../hooks/useVendorProfile";

import { useCurrentLocation } from "../hooks/useCurrentLocation";

import type { StoreAddress } from "../types/vendor.types";

const addressSchema = z.object({
  addressLine: z.string().trim().min(5, "Enter a valid address").max(250),

  city: z.string().trim().min(2, "City is required").max(100),

  district: z.string().trim().min(2, "District is required").max(100),

  state: z.string().trim().min(2, "State is required").max(100),

  postalCode: z
    .string()
    .regex(/^[1-9]\d{5}$/, "Enter a valid 6-digit PIN code"),
});

type AddressFormValues = z.infer<typeof addressSchema>;

interface Props {
  address: StoreAddress | null;
}

function getDefaultValues(address: StoreAddress | null): AddressFormValues {
  return {
    addressLine: address?.addressLine ?? "",

    city: address?.city ?? "",

    district: address?.district ?? "",

    state: address?.state ?? "",

    postalCode: address?.postalCode ?? "",
  };
}

export default function StoreAddressForm({ address }: Props) {
  const updateAddress = useUpdateStoreAddress();

  const {
    fetchLocation,

    isLocating,
  } = useCurrentLocation();

  const [coordinates, setCoordinates] = useState({
    latitude: address?.latitude ?? null,

    longitude: address?.longitude ?? null,
  });

  const {
    register,

    handleSubmit,

    setValue,

    reset,

    formState: {
      errors,

      isDirty,
    },
  } = useForm<AddressFormValues>({
    resolver: zodResolver(addressSchema),

    defaultValues: getDefaultValues(address),
  });

  const coordinatesChanged =
    coordinates.latitude !== (address?.latitude ?? null) ||
    coordinates.longitude !== (address?.longitude ?? null);

  const hasChanges = isDirty || coordinatesChanged;

  const pending = isLocating || updateAddress.isPending;

  useEffect(() => {
    if (!hasChanges && !pending) {
      reset(getDefaultValues(address));

      setCoordinates({
        latitude: address?.latitude ?? null,

        longitude: address?.longitude ?? null,
      });
    }
  }, [address, hasChanges, pending, reset]);

  async function handleCurrentLocation() {
    const location = await fetchLocation();

    if (!location) return;

    const options = {
      shouldDirty: true,

      shouldValidate: true,

      shouldTouch: true,
    };

    setValue(
      "addressLine",

      location.addressLine,

      options,
    );

    setValue(
      "city",

      location.city,

      options,
    );

    setValue(
      "district",

      location.district,

      options,
    );

    setValue(
      "state",

      location.state,

      options,
    );

    setValue(
      "postalCode",

      location.postalCode,

      options,
    );

    setCoordinates({
      latitude: location.latitude,

      longitude: location.longitude,
    });
  }

  function clearCoordinates() {
    setCoordinates({
      latitude: null,

      longitude: null,
    });
  }

  function handleCancel() {
    reset(getDefaultValues(address));

    setCoordinates({
      latitude: address?.latitude ?? null,

      longitude: address?.longitude ?? null,
    });
  }

  async function onSubmit(values: AddressFormValues) {
    try {
      await updateAddress.mutateAsync({
        ...values,

        country: "India",

        latitude: coordinates.latitude,

        longitude: coordinates.longitude,
      });

      reset(values);
    } catch {
      // Existing mutation hook handles errors.
    }
  }

  const hasCoordinates =
    coordinates.latitude !== null && coordinates.longitude !== null;

  return (
    <div className="rounded-xl border bg-white p-6">
      {/* Header */}

      <div className="mb-6 flex items-start gap-3">
        <div className="rounded-lg bg-green-50 p-3">
          <MapPin size={22} className="text-green-700" />
        </div>

        <div>
          <h2 className="font-semibold">Store Address</h2>

          <p className="mt-1 text-sm text-gray-500">
            Manage your physical store location.
          </p>
        </div>
      </div>

      {/* Current location button */}

      <div className="mb-6 rounded-xl border border-dashed border-green-300 bg-green-50/50 p-4">
        <Button
          type="button"
          variant="outline"
          disabled={pending}
          onClick={handleCurrentLocation}
          className="w-full border-green-300 bg-white text-green-700 hover:bg-green-50"
        >
          {isLocating ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Detecting location...
            </>
          ) : (
            <>
              <LocateFixed size={18} />
              Use Current Location
            </>
          )}
        </Button>

        <p className="mt-2 text-center text-xs text-gray-500">
          Automatically fill your store address using your current location.
        </p>
      </div>

      {/* Address form */}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <fieldset disabled={pending} className="space-y-5">
          {/* Address line */}

          <div className="space-y-2">
            <Label htmlFor="addressLine">Address Line</Label>

            <Input
              id="addressLine"
              placeholder="Building number, street, locality"
              {...register("addressLine")}
            />

            {errors.addressLine && (
              <p className="text-xs text-red-500">
                {errors.addressLine.message}
              </p>
            )}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {/* City */}

            <div className="space-y-2">
              <Label htmlFor="city">City</Label>

              <Input
                id="city"
                placeholder="Enter city"
                {...register("city", {
                  onChange: clearCoordinates,
                })}
              />

              {errors.city && (
                <p className="text-xs text-red-500">{errors.city.message}</p>
              )}
            </div>

            {/* District */}

            <div className="space-y-2">
              <Label htmlFor="district">District</Label>

              <Input
                id="district"
                placeholder="Enter district"
                {...register("district", {
                  onChange: clearCoordinates,
                })}
              />

              {errors.district && (
                <p className="text-xs text-red-500">
                  {errors.district.message}
                </p>
              )}
            </div>

            {/* State */}

            <div className="space-y-2">
              <Label htmlFor="state">State</Label>

              <Input
                id="state"
                placeholder="Enter state"
                {...register("state", {
                  onChange: clearCoordinates,
                })}
              />

              {errors.state && (
                <p className="text-xs text-red-500">{errors.state.message}</p>
              )}
            </div>

            {/* Postal code */}

            <div className="space-y-2">
              <Label htmlFor="postalCode">PIN Code</Label>

              <Input
                id="postalCode"
                inputMode="numeric"
                maxLength={6}
                placeholder="Enter PIN code"
                {...register("postalCode", {
                  onChange: clearCoordinates,
                })}
              />

              {errors.postalCode && (
                <p className="text-xs text-red-500">
                  {errors.postalCode.message}
                </p>
              )}
            </div>
          </div>

          {/* Country */}

          <div className="space-y-2">
            <Label>Country</Label>

            <Input value="India" disabled />
          </div>
        </fieldset>

        {/* Coordinates */}

        {hasCoordinates && (
          <div className="rounded-xl border border-green-200 bg-green-50 p-4">
            <div className="flex items-center gap-2 text-green-700">
              <CheckCircle2 size={18} />

              <span className="text-sm font-medium">
                Location coordinates captured
              </span>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
              <div>
                <p className="text-gray-500">Latitude</p>

                <p className="mt-1 font-medium">
                  {coordinates.latitude?.toFixed(6)}
                </p>
              </div>

              <div>
                <p className="text-gray-500">Longitude</p>

                <p className="mt-1 font-medium">
                  {coordinates.longitude?.toFixed(6)}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Actions */}

        <div className="flex justify-end gap-3 border-t pt-5">
          <Button
            type="button"
            variant="outline"
            disabled={pending || !hasChanges}
            onClick={handleCancel}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            disabled={pending || !hasChanges}
            className="bg-green-700 hover:bg-green-800"
          >
            {updateAddress.isPending ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Saving...
              </>
            ) : (
              "Save Address"
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
