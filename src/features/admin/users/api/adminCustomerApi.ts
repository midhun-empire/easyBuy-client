import { adminApi } from "../../../../lib/axios";

import type {
  ApiResponse,
  Customer,
  CustomerDetails,
  CustomerFilters,
  CustomerListResponse,
  CustomerStatistics,
} from "../types/adminCustomer.types";

const BASE_URL = "/users/admin";

export const adminCustomerApi = {
  async getCustomers(filters: CustomerFilters, signal?: AbortSignal) {
    const response = await adminApi.get<ApiResponse<CustomerListResponse>>(
      `${BASE_URL}/customers`,
      {
        params: filters,
        signal,
      },
    );

    return response.data.data;
  },

  async getCustomerDetails(accountId: string, signal?: AbortSignal) {
    const response = await adminApi.get<ApiResponse<CustomerDetails>>(
      `${BASE_URL}/customers/${accountId}`,
      { signal },
    );

    return response.data.data;
  },

  async getStatistics(signal?: AbortSignal) {
    const response = await adminApi.get<ApiResponse<CustomerStatistics>>(
      `${BASE_URL}/statistics`,
      { signal },
    );

    return response.data.data;
  },

  async blockCustomer(accountId: string, reason: string) {
    const response = await adminApi.patch<ApiResponse<Customer>>(
      `${BASE_URL}/customers/${accountId}/block`,
      { reason },
    );

    return response.data.data;
  },

  async unblockCustomer(accountId: string) {
    const response = await adminApi.patch<ApiResponse<Customer>>(
      `${BASE_URL}/customers/${accountId}/unblock`,
      {},
    );

    return response.data.data;
  },
};
