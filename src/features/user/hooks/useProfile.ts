import {
    useQuery,
    useMutation,
    useQueryClient
} from "@tanstack/react-query";

import axios from "axios";

import { toast } from "sonner";

import { profileApi } from "../api/userApi";

import type {
    ApiErrorResponse,
    UserProfile
} from "../types/user.types";

export const profileKeys = {

    all: ["user-profile"] as const,

    detail: (accountId: string) =>
        ["user-profile", accountId] as const
};

export function getErrorMessage(error: unknown): string {

    if (axios.isAxiosError<ApiErrorResponse>(error)) {

        return error.response?.data?.message
            ?? "Unable to connect to the server";
    }

    return "Something went wrong";
}


// GET PROFILE

export function useProfile(
    accountId: string
) {

    return useQuery({

        queryKey: profileKeys.detail(accountId),

        queryFn: ({ signal }) =>
            profileApi.getProfile(signal),

        enabled: Boolean(accountId),

        staleTime: 5 * 60 * 1000,

        retry: (failureCount, error) => {

            if (
                axios.isAxiosError(error) &&
                error.response &&
                error.response.status < 500
            ) {
                return false;
            }

            return failureCount < 2;
        }
    });
}


// UPDATE PROFILE

export function useUpdateProfile(
    accountId: string
) {

    const queryClient = useQueryClient();

    return useMutation({

        mutationKey: [
            "update-profile",
            accountId
        ],

        scope: {
            id: `profile-${accountId}`
        },

        mutationFn: profileApi.updateProfile,

        onSuccess: async (profile: UserProfile) => {

            if (profile.accountId !== accountId) return;

            await queryClient.invalidateQueries({

                queryKey: profileKeys.detail(accountId)
            });

            toast.success(
                "Profile updated successfully"
            );
        },

        onError: error => {

            toast.error(getErrorMessage(error));
        }
    });
}


// UPLOAD PROFILE IMAGE

export function useUploadProfileImage(
    accountId: string
) {

    const queryClient = useQueryClient();

    return useMutation({

        mutationKey: [
            "upload-profile-image",
            accountId
        ],

        scope: {
            id: `profile-${accountId}`
        },

        mutationFn: profileApi.uploadProfileImage,

        onSuccess: async (profile: UserProfile) => {

            if (profile.accountId !== accountId) return;

            await queryClient.invalidateQueries({

                queryKey: profileKeys.detail(accountId)
            });

            toast.success(
                "Profile photo updated successfully"
            );
        },

        onError: error => {

            toast.error(getErrorMessage(error));
        }
    });
}


// DELETE PROFILE IMAGE

export function useDeleteProfileImage(
    accountId: string
) {

    const queryClient = useQueryClient();

    return useMutation({

        mutationKey: [
            "delete-profile-image",
            accountId
        ],

        scope: {
            id: `profile-${accountId}`
        },

        mutationFn: profileApi.deleteProfileImage,

        onSuccess: async (profile: UserProfile) => {

            if (profile.accountId !== accountId) return;

            await queryClient.invalidateQueries({

                queryKey: profileKeys.detail(accountId)
            });

            toast.success(
                "Profile photo removed successfully"
            );
        },

        onError: error => {

            toast.error(getErrorMessage(error));
        }
    });
}