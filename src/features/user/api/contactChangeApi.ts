import { userApi as api } from "../../../lib/axios";

import type {
    ApiResponse
} from "../types/user.types";

import type {
    ContactChangeRequest,
    ContactChangeChallenge,
    VerifyContactChangeRequest,
    ResendContactChangeRequest,
    ContactChangeResult
} from "../types/contactChange.types";

export const contactChangeApi = {

    request: async (
        data: ContactChangeRequest
    ) => {

        const body = data.type === "email"

            ? {
                newEmail: data.newValue,
                currentPassword: data.currentPassword
            }

            : {
                newPhone: data.newValue,
                currentPassword: data.currentPassword
            };

        const response = await api.post<
            ApiResponse<ContactChangeChallenge>
        >(
            `/auth/change-${data.type}/request`,
            body
        );

        return response.data.data;
    },

    verify: async (
        data: VerifyContactChangeRequest
    ) => {

        const response = await api.post<
            ApiResponse<ContactChangeResult>
        >(
            `/auth/change-${data.type}/verify`,
            {
                requestId: data.requestId,
                otp: data.otp
            }
        );

        return response.data.data;
    },

    resend: async (
        data: ResendContactChangeRequest
    ) => {

        const response = await api.post<
            ApiResponse<ContactChangeChallenge>
        >(
            `/auth/change-${data.type}/resend`,
            {
                requestId: data.requestId
            }
        );

        return response.data.data;
    }
};