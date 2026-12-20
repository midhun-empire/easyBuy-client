import { adminApi as api} from "../../../../lib/axios";

import type {

    AccountFilters,

    AccountListData,

    ApiResponse,

    ManagedAccount,

    RejectAccountRequest

} from "../types/adminAccount.types";


export const adminAccountApi = {

    // Get vendor or delivery agent accounts

    getAccounts: async (
        filters: AccountFilters
    ) => {

        const response =
            await api.get<ApiResponse<AccountListData>>(

                "/auth/admin/accounts",

                {
                    params: filters
                }

            );

        return response.data.data;

    },


    // Get account details

    getAccount: async (
        accountId: string
    ) => {

        const response =
            await api.get<ApiResponse<ManagedAccount>>(

                `/auth/admin/accounts/${accountId}`

            );

        return response.data.data;

    },


    // Approve account

    approveAccount: async (
        accountId: string
    ) => {

        const response =
            await api.patch<ApiResponse<ManagedAccount>>(

                `/auth/admin/accounts/${accountId}/approve`

            );

        return response.data;

    },


    // Reject account

    rejectAccount: async (
        data: RejectAccountRequest
    ) => {

        const response =
            await api.patch<ApiResponse<ManagedAccount>>(

                `/auth/admin/accounts/${data.accountId}/reject`,

                {
                    reason: data.reason
                }

            );

        return response.data;

    }

};