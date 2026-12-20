import {

    useQuery,

    useMutation,

    useQueryClient

} from "@tanstack/react-query";

import axios from "axios";

import { toast } from "sonner";

import {
    adminAccountApi
} from "../api/adminAccountApi";

import type {
    AccountFilters
} from "../types/adminAccount.types";


function getErrorMessage(error: unknown): string {

    if (axios.isAxiosError(error)) {

        return error.response?.data?.message
            || "Something went wrong";

    }

    return "Something went wrong";

}


// Get account list

export function useAdminAccounts(
    filters: AccountFilters
) {

    return useQuery({

        queryKey: [
            "admin-accounts",
            filters
        ],

        queryFn: () =>
            adminAccountApi.getAccounts(filters)

    });

}


// Get single account

export function useAdminAccount(
    accountId: string | null
) {

    return useQuery({

        queryKey: [
            "admin-account",
            accountId
        ],

        queryFn: () =>
            adminAccountApi.getAccount(accountId!),

        enabled: Boolean(accountId)

    });

}


// Approve account

export function useApproveAccount() {

    const queryClient = useQueryClient();

    return useMutation({

        mutationFn: adminAccountApi.approveAccount,

        onSuccess: async (response) => {

            toast.success(response.message);

            await Promise.all([

                queryClient.invalidateQueries({
                    queryKey: ["admin-accounts"]
                }),

                queryClient.invalidateQueries({
                    queryKey: ["admin-account"]
                })

            ]);

        },

        onError: (error) => {

            toast.error(getErrorMessage(error));

        }

    });

}


// Reject account

export function useRejectAccount() {

    const queryClient = useQueryClient();

    return useMutation({

        mutationFn: adminAccountApi.rejectAccount,

        onSuccess: async (response) => {

            toast.success(response.message);

            await Promise.all([

                queryClient.invalidateQueries({
                    queryKey: ["admin-accounts"]
                }),

                queryClient.invalidateQueries({
                    queryKey: ["admin-account"]
                })

            ]);

        },

        onError: (error) => {

            toast.error(getErrorMessage(error));

        }

    });

}