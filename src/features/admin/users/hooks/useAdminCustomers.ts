import {
  useQuery,
  useMutation,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";

import axios from "axios";

import { toast } from "sonner";

import { adminCustomerApi } from "../api/adminCustomerApi";

import type { CustomerFilters } from "../types/adminCustomer.types";

function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.message ?? "Something went wrong";
  }

  return "Something went wrong";
}

function shouldRetry(failureCount: number, error: unknown): boolean {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status;

    if (status && status < 500) {
      return false;
    }
  }

  return failureCount < 2;
}

export function useAdminCustomers(filters: CustomerFilters) {
  return useQuery({
    queryKey: ["admin-users", filters],

    queryFn: ({ signal }) => adminCustomerApi.getCustomers(filters, signal),

    placeholderData: keepPreviousData,

    staleTime: 30_000,

    retry: shouldRetry,
  });
}

export function useCustomerDetails(accountId: string | null) {
  return useQuery({
    queryKey: ["admin-user", accountId],

    queryFn: ({ signal }) =>
      adminCustomerApi.getCustomerDetails(accountId!, signal),

    enabled: Boolean(accountId),

    retry: shouldRetry,
  });
}

export function useCustomerStatistics() {
  return useQuery({
    queryKey: ["admin-user-statistics"],

    queryFn: ({ signal }) => adminCustomerApi.getStatistics(signal),

    staleTime: 30_000,

    retry: shouldRetry,
  });
}

export function useBlockCustomer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      accountId,
      reason,
    }: {
      accountId: string;
      reason: string;
    }) => adminCustomerApi.blockCustomer(accountId, reason),

    retry: false,

    onSuccess: async () => {
      toast.success("Customer blocked successfully");

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["admin-users"],
        }),

        queryClient.invalidateQueries({
          queryKey: ["admin-user"],
        }),

        queryClient.invalidateQueries({
          queryKey: ["admin-user-statistics"],
        }),
      ]);
    },

    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}

export function useUnblockCustomer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (accountId: string) =>
      adminCustomerApi.unblockCustomer(accountId),

    retry: false,

    onSuccess: async () => {
      toast.success("Customer unblocked successfully");

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["admin-users"],
        }),

        queryClient.invalidateQueries({
          queryKey: ["admin-user"],
        }),

        queryClient.invalidateQueries({
          queryKey: ["admin-user-statistics"],
        }),
      ]);
    },

    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}
