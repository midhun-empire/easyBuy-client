import {
    useMutation,
    useQueryClient
} from "@tanstack/react-query";

import { toast } from "sonner";

import { contactChangeApi } from "../api/contactChangeApi";

import { profileApi } from "../api/userApi";

import { getErrorMessage } from "./useProfile";

export function useRequestContactChange() {

    return useMutation({

        mutationFn: contactChangeApi.request,

        onSuccess: () => {

            toast.success(
                "Verification OTP sent successfully"
            );
        },

        onError: error => {

            toast.error(
                getErrorMessage(error)
            );
        }
    });
}

export function useResendContactChange() {

    return useMutation({

        mutationFn: contactChangeApi.resend,

        onSuccess: () => {

            toast.success(
                "OTP resent successfully"
            );
        },

        onError: error => {

            toast.error(
                getErrorMessage(error)
            );
        }
    });
}

export function useVerifyContactChange(
    accountId: string
) {

    const queryClient = useQueryClient();

    return useMutation({

        mutationFn: contactChangeApi.verify,

        scope: {
            id: `profile-${accountId}`
        },

        onSuccess: async result => {

            toast.success(
                result.type === "email"
                    ? "Email updated successfully"
                    : "Phone number updated successfully"
            );

            const queryKey = [
                "user-profile",
                accountId
            ];

            // RabbitMQ synchronization is asynchronous.
            // Wait briefly for User Service to receive the event.

            for (let attempt = 0; attempt < 5; attempt++) {

                try {

                    const profile =
                        await profileApi.getProfile();

                    if (profile.accountId !== accountId) {
                        return;
                    }

                    queryClient.setQueryData(
                        queryKey,
                        profile
                    );

                    const currentValue =
                        result.type === "email"
                            ? profile.email
                            : profile.phone;

                    if (currentValue === result.value) {

                        return;
                    }

                } catch {

                    break;
                }

                await new Promise<void>(
                    resolve => setTimeout(resolve, 600)
                );
            }

            await queryClient.invalidateQueries({
                queryKey
            });

            toast.info(
                "Contact updated. Profile synchronization may take a moment."
            );
        },

        onError: error => {

            toast.error(
                getErrorMessage(error)
            );
        }
    });
}