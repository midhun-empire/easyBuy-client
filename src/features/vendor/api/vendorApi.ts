import { vendorApi as api } from "../../../lib/axios";

import type {
  ApiResponse,
  VendorProfile,
  UpdateVendorProfileRequest,
  StoreAddress,
  OperatingHour,
} from "../types/vendor.types";

const BASE_URL = "/vendors/profile";

export const vendorProfileApi = {
  async getProfile(signal?: AbortSignal) {
    const response = await api.get<ApiResponse<VendorProfile>>(
      BASE_URL,

      { signal },
    );

    return response.data.data;
  },

  async updateProfile(data: UpdateVendorProfileRequest) {
    const response = await api.patch<ApiResponse<VendorProfile>>(
      BASE_URL,

      data,
    );

    return response.data.data;
  },

  async updateAddress(address: StoreAddress) {
    const response = await api.put<ApiResponse<VendorProfile>>(
      `${BASE_URL}/address`,

      address,
    );

    return response.data.data;
  },

  async updateOperatingHours(operatingHours: OperatingHour[]) {
    const response = await api.put<ApiResponse<VendorProfile>>(
      `${BASE_URL}/operating-hours`,

      { operatingHours },
    );

    return response.data.data;
  },

  async updateStoreStatus(isOpen: boolean) {
    const response = await api.patch<ApiResponse<VendorProfile>>(
      `${BASE_URL}/store-status`,

      { isOpen },
    );

    return response.data.data;
  },

  async uploadLogo(file: File) {
    const formData = new FormData();

    formData.append("logo", file);

    const response = await api.post<ApiResponse<VendorProfile>>(
      `${BASE_URL}/logo`,

      formData,

      {
        headers: {
          "Content-Type": undefined,
        },
      },
    );

    return response.data.data;
  },

  async deleteLogo() {
    const response = await api.delete<ApiResponse<VendorProfile>>(
      `${BASE_URL}/logo`,
    );

    return response.data.data;
  },
};
