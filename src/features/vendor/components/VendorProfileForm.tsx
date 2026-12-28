import { useEffect } from "react";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";

import {
  vendorProfileSchema,
  type VendorProfileFormValues,
} from "../schemas/vendorSchema";

import { useUpdateVendorProfile } from "../hooks/useVendorProfile";

import type { VendorProfile } from "../types/vendor.types";

interface Props {
  vendor: VendorProfile;
}

function getValues(vendor: VendorProfile): VendorProfileFormValues {
  return {
    ownerName: vendor.ownerName,

    storeName: vendor.storeName,

    description: vendor.description,

    businessEmail: vendor.businessEmail,

    businessPhone: vendor.businessPhone ?? "",
  };
}

export default function VendorProfileForm({ vendor }: Props) {
  const mutation = useUpdateVendorProfile();

  const {
    register,

    handleSubmit,

    reset,

    formState: { errors, isDirty },
  } = useForm<VendorProfileFormValues>({
    resolver: zodResolver(vendorProfileSchema),

    defaultValues: getValues(vendor),
  });

  useEffect(() => {
    if (!isDirty) {
      reset(getValues(vendor));
    }
  }, [vendor, isDirty, reset]);

  const fields = [
    { name: "ownerName", label: "Owner Name" },

    { name: "storeName", label: "Store Name" },

    { name: "businessEmail", label: "Business Email" },

    { name: "businessPhone", label: "Business Phone" },
  ] as const;

  async function onSubmit(values: VendorProfileFormValues) {
    try {
      const updated = await mutation.mutateAsync({
        ...values,

        businessPhone: values.businessPhone || null,
      });

      reset(getValues(updated));
    } catch {
      // Error toast handled by mutation hook.
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 rounded-xl border bg-white p-6"
    >
      <h2 className="font-semibold">Business Information</h2>

      <div className="grid gap-5 md:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name}>
            <label
              htmlFor={field.name}
              className="mb-2 block text-sm font-medium"
            >
              {field.label}
            </label>

            <input
              id={field.name}
              {...register(field.name)}
              disabled={mutation.isPending}
              className="w-full rounded-lg border px-3 py-2.5"
            />

            <p className="mt-1 text-xs text-red-600">
              {errors[field.name]?.message}
            </p>
          </div>
        ))}
      </div>

      <div>
        <label htmlFor="description" className="mb-2 block text-sm font-medium">
          Store Description
        </label>

        <textarea
          id="description"
          {...register("description")}
          disabled={mutation.isPending}
          rows={4}
          className="w-full rounded-lg border p-3"
        />

        <p className="text-xs text-red-600">{errors.description?.message}</p>
      </div>

      <p className="text-xs text-gray-500">
        Business contact details are separate from your login email and phone.
      </p>

      <div className="flex justify-end gap-3">
        <Button
          type="button"
          variant="outline"
          disabled={mutation.isPending}
          onClick={() => reset(getValues(vendor))}
        >
          Cancel
        </Button>

        <Button type="submit" disabled={!isDirty || mutation.isPending}>
          {mutation.isPending ? "Saving..." : "Save Changes"}
        </Button>
      </div>
    </form>
  );
}
