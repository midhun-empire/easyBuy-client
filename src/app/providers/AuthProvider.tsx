import { useEffect, type ReactNode } from "react";

import { useAppDispatch } from "../store/hooks";

import { authApi } from "../../features/auth/authApi";

import {
    setCredentials,
    clearCredentials
} from "../../features/auth/store/authSlice";

import type {
    Role,
    LoginResponse
} from "../../features/auth/types/auth.types";


const roles: Role[] = [

    "USER",

    "ADMIN",

    "VENDOR",

    "DELIVERY_AGENT"

];


const restorePromises = new Map<
    Role,
    Promise<LoginResponse>
>();


// ========================================
// Restore role-specific session
// ========================================

function restoreSession(
    role: Role
): Promise<LoginResponse> {

    const existing = restorePromises.get(role);

    if (existing) {

        return existing;

    }


    // Extract response body from AxiosResponse

    const request = async (): Promise<LoginResponse> => {

        const response =
            await authApi.refreshToken(role);

        return response.data;

    };


    // Prevent simultaneous refresh requests
    // for the same role across supported browser tabs

    const promise = (

        navigator.locks

            ? navigator.locks.request(
                `easybuy-refresh-${role}`,
                request
            )

            : request()

    ).finally(() => {

        restorePromises.delete(role);

    });


    restorePromises.set(role, promise);


    return promise;

}


// ========================================
// Provider props
// ========================================

interface AuthProviderProps {

    children: ReactNode;

}


// ========================================
// Authentication provider
// ========================================

export default function AuthProvider({

    children

}: AuthProviderProps) {

    const dispatch = useAppDispatch();


    useEffect(() => {

        let active = true;


        async function restore(role: Role) {

            try {

                const response =
                    await restoreSession(role);


                if (!active) return;


                const { account, accessToken } =
                    response.data;


                // Validate account role and status

                if (
                    account.role !== role ||
                    account.status !== "ACTIVE"
                ) {

                    dispatch(clearCredentials(role));

                    return;

                }


                // Restore only the requested role

                dispatch(

                    setCredentials({

                        account,

                        accessToken

                    })

                );

            } catch {

                // Missing or expired session

                if (active) {

                    dispatch(clearCredentials(role));

                }

            }

        }


        // Restore all role-specific sessions

        void Promise.all(

            roles.map(role => restore(role))

        );


        return () => {

            active = false;

        };

    }, [dispatch]);


    return <>{children}</>;

}