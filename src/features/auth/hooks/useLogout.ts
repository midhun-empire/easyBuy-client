import { useRef, useState } from "react";

import { useNavigate } from "react-router-dom";

import { queryClient } from "../../../lib/queryClient";

import { toast } from "sonner";

import { authApi } from "../authApi";

import { useAppDispatch } from "../../../app/store/hooks";

import { clearCredentials } from "../store/authSlice";

import type { Role } from "../types/auth.types";

export function useLogout(
    role: Role,
    redirectTo: string = "/"
) {

    const dispatch = useAppDispatch();

    const navigate = useNavigate();

    const [isOpen, setIsOpen] = useState(false);

    const [isLoading, setIsLoading] = useState(false);

    const pending = useRef(false);

    // Open confirmation dialog

    const openDialog = () => {
        setIsOpen(true);
    };

    // Close confirmation dialog

    const closeDialog = () => {

        if (!pending.current) {
            setIsOpen(false);
        }
    };

    // Confirm logout

    const confirmLogout = async () => {

        if (pending.current) return;

        pending.current = true;

        setIsLoading(true);

        try {

            // Logout only the requested role

            const logout = () => authApi.logout(role);

            // Prevent simultaneous refresh and logout

            if (navigator.locks) {

                await navigator.locks.request(
                    `easybuy-refresh-${role}`,
                    logout
                );

            } else {

                await logout();
            }

            // Clear role-specific Redux credentials

            dispatch(clearCredentials(role));

            // Identify queries belonging to this role

            const queryKeys: string[][] = [[role]];

            // Admin query keys

            if (role === "ADMIN") {

                queryKeys.push(

                    // Vendor and delivery agent management

                    ["admin-accounts"],
                    ["admin-account"],

                    // Customer management

                    ["admin-users"],
                    ["admin-user"],
                    ["admin-user-statistics"]

                );
            }

            // Customer query keys

            if (role === "USER") {

                queryKeys.push(
                    ["user-profile"]
                );
            }

            // Cancel ongoing queries

            await Promise.all(

                queryKeys.map((queryKey) =>

                    queryClient.cancelQueries({
                        queryKey
                    })

                )

            );

            // Remove cached data

            queryKeys.forEach((queryKey) => {

                queryClient.removeQueries({
                    queryKey
                });

            });

            setIsOpen(false);

            toast.success("Logged out successfully");

            navigate(redirectTo, {
                replace: true
            });

        } catch {

            toast.error("Logout failed", {
                description: "Please try again."
            });

        } finally {

            pending.current = false;

            setIsLoading(false);
        }
    };

    return {
        isOpen,
        isLoading,
        openDialog,
        closeDialog,
        confirmLogout
    };
}