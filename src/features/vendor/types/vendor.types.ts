export type DayOfWeek =
  | "MONDAY"
  | "TUESDAY"
  | "WEDNESDAY"
  | "THURSDAY"
  | "FRIDAY"
  | "SATURDAY"
  | "SUNDAY";

export interface StoreAddress {
  addressLine: string;

  city: string;

  district: string;

  state: string;

  postalCode: string;

  country: string;

  latitude: number | null;

  longitude: number | null;
}

export interface OperatingHour {
  day: DayOfWeek;

  openTime: string;

  closeTime: string;

  isClosed: boolean;
}

export interface VendorProfile {
  id: string;

  accountId: string;

  ownerName: string;

  storeName: string;

  description: string;

  businessEmail: string;

  businessPhone: string | null;

  logo: string | null;

  address: StoreAddress | null;

  operatingHours: OperatingHour[];

  isOpen: boolean;

  createdAt: string;

  updatedAt: string;
}

export interface UpdateVendorProfileRequest {
  ownerName?: string;

  storeName?: string;

  description?: string;

  businessEmail?: string;

  businessPhone?: string | null;
}

export interface ApiResponse<T> {
  success: boolean;

  message: string;

  data: T;
}
