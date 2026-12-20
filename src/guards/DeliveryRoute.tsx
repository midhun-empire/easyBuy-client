import {
    Navigate,
    Outlet
} from "react-router-dom";

import { Loader2 } from "lucide-react";

import { useAuth } from "../features/auth/hooks/useAuth";


export default function DeliveryRoute() {

    const {
        account,
        isAuthenticated,
        isInitializing
    } = useAuth("DELIVERY_AGENT");



    // Wait for session restoration

    if (isInitializing) {

        return (

            <div className="min-h-screen flex items-center justify-center bg-gray-50">

                <Loader2
                    size={28}
                    className="animate-spin text-green-600"
                />

            </div>

        );

    }



    // Validate delivery agent session

    const isValidAgent =

        isAuthenticated &&

        account?.role === "DELIVERY_AGENT" &&

        account.status === "ACTIVE";



    if (!isValidAgent) {

        return (

            <Navigate
                to="/delivery/login"
                replace
            />

        );

    }



    return <Outlet />;

}