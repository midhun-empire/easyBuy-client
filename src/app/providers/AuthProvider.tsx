import {
    useEffect,
    type ReactNode
} from "react";

import { authApi } from "../../features/auth/authApi";

import { useAppDispatch } from "../store/hooks";

import {
    setCredentials,
    clearCredentials
} from "../../features/auth/store/authSlice";

import type {
    LoginResponse
} from "../../features/auth/types/auth.types";


// Prevent duplicate refresh requests

let restorePromise:
    Promise<LoginResponse["data"]> | null = null;


function restoreSession() {

    if (!restorePromise) {

        restorePromise = authApi.refresh()

            .then(response => response.data.data)

            .finally(() => {

                restorePromise = null;

            });

    }

    return restorePromise;

}


export default function AuthProvider({
    children
}: {
    children: ReactNode;
}) {

    const dispatch = useAppDispatch();


    useEffect(() => {

        let active = true;

        restoreSession()

            .then(data => {

                if (active) {

                    dispatch(
                        setCredentials({
                            accessToken: data.accessToken,
                            account: data.account
                        })
                    );

                }

            })

            .catch(() => {

                if (active) {

                    dispatch(clearCredentials());

                }

            });

        return () => {

            active = false;

        };

    }, [dispatch]);


    return <>{children}</>;

}