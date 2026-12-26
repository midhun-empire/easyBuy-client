export type CustomerStatus =
  | "ACTIVE"
  | "BLOCKED"
  | "PENDING_VERIFICATION"
  | "PENDING_APPROVAL"
  | "REJECTED"
  | "DEACTIVATED";

export interface Customer {
  accountId: string;
  name: string;
  email: string;
  phone: string | null;
  status: CustomerStatus;
  isEmailVerified: boolean;
  blockedAt: string | null;
  blockReason: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CustomerDetails extends Customer {
  profile: {
    id: string;
    name: string;
    gender: string | null;
    dateOfBirth: string | null;
    profileImage: string | null;
    createdAt: string;
    updatedAt: string;
  } | null;
}

export interface CustomerFilters {
  page: number;
  limit: number;
  search?: string;
  status?: CustomerStatus;
}

export interface CustomerListResponse {
  customers: Customer[];

  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface CustomerStatistics {
  total: number;
  active: number;
  blocked: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}
