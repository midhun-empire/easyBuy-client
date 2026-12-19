import { useRef, useState } from "react";

import { useNavigate } from "react-router-dom";

import { toast } from "sonner";

import { authApi } from "../authApi";

import { useAppDispatch } from "../../../app/store/hooks";

import { clearCredentials } from "../store/authSlice";


export function useLogout(redirectTo: string = "/") {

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

            // Call backend logout API

            await authApi.logout();


            // Clear Redux authentication state

            dispatch(clearCredentials());


            // Close confirmation dialog

            setIsOpen(false);


            // Display success notification

            toast.success("Logged out successfully", {

                description: "You have been securely signed out."

            });


            // Redirect based on portal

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