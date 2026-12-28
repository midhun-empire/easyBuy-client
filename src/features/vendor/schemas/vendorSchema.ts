import { z } from "zod";

export const vendorProfileSchema = z.object({
  ownerName: z.string().trim().min(3, "Enter a valid owner name").max(100),

  storeName: z.string().trim().min(2, "Store name is required").max(150),

  description: z.string().trim().max(1000),

  businessEmail: z.string().trim().email("Enter a valid email"),

  businessPhone: z.string().refine(
    (value) => value === "" || /^\+[1-9]\d{7,14}$/.test(value),

    "Enter phone number with country code",
  ),
});

export const storeAddressSchema = z.object({
  addressLine: z.string().trim().min(5).max(250),

  city: z.string().trim().min(2).max(100),

  district: z.string().trim().min(2).max(100),

  state: z.string().trim().min(2).max(100),

  postalCode: z.string().regex(/^[1-9]\d{5}$/, "Enter a valid PIN code"),
});

export const storeLogoSchema = z
  .instanceof(File)

  .refine((file) => file.size > 0, "Image is empty")

  .refine((file) => file.size <= 5 * 1024 * 1024, "Maximum image size is 5 MB")

  .refine(
    (file) => ["image/jpeg", "image/png", "image/webp"].includes(file.type),

    "Only JPEG, PNG and WebP images are allowed",
  );

export type VendorProfileFormValues = z.infer<typeof vendorProfileSchema>;

export type StoreAddressFormValues = z.infer<typeof storeAddressSchema>;
