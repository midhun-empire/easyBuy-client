import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import axios from "axios";

import { toast } from "sonner";

import { useAppSelector } from "../../../app/store/hooks";

import { vendorProfileApi } from "../api/vendorApi";

import type { VendorProfile } from "../types/vendor.types";

export function useVendorProfile() {
  const accountId = useAppSelector((state) => state.auth.VENDOR.account?.id);

  return useQuery({
    queryKey: ["VENDOR", "profile", accountId],

    queryFn: ({ signal }) => vendorProfileApi.getProfile(signal),

    enabled: Boolean(accountId),

    staleTime: 60_000,

    retry: (failureCount, error) => {
      if (
        axios.isAxiosError(error) &&
        error.response &&
        error.response.status < 500
      ) {
        return false;
      }

      return failureCount < 2;
    },
  });
}

function useVendorMutation<T>(
  mutationFn: (data: T) => Promise<VendorProfile>,

  successMessage: string,
) {
  const queryClient = useQueryClient();

  const accountId = useAppSelector((state) => state.auth.VENDOR.account?.id);

  return useMutation({
    mutationFn,

    scope: {
      id: `vendor-profile-${accountId}`,
    },

    retry: false,

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["VENDOR", "profile", accountId],
      });

      toast.success(successMessage);
    },

    onError: (error) => {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.message
        : undefined;

      toast.error(
        typeof message === "string" ? message : "Something went wrong",
      );
    },
  });
}

export function useUpdateVendorProfile() {
  return useVendorMutation(
    vendorProfileApi.updateProfile,

    "Store profile updated",
  );
}

export function useUpdateStoreAddress() {
  return useVendorMutation(
    vendorProfileApi.updateAddress,

    "Store address updated",
  );
}

export function useUpdateOperatingHours() {
  return useVendorMutation(
    vendorProfileApi.updateOperatingHours,

    "Operating hours updated",
  );
}

export function useUpdateStoreStatus() {
  return useVendorMutation(
    vendorProfileApi.updateStoreStatus,

    "Store status updated",
  );
}

export function useUploadStoreLogo() {
  return useVendorMutation(
    vendorProfileApi.uploadLogo,

    "Store logo uploaded",
  );
}

export function useDeleteStoreLogo() {
  return useVendorMutation<void>(
    () => vendorProfileApi.deleteLogo(),

    "Store logo removed",
  );
}
