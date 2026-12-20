import {
    Navigate,
    Outlet
} from "react-router-dom";

import { useAuth } from "../features/auth/hooks/useAuth";

import type { Role } from "../features/auth/types/auth.types";


interface GuestRouteProps {

    role: Role;

}


const dashboardPaths: Record<Role, string> = {

    ADMIN: "/admin/dashboard",

    USER: "/",

    VENDOR: "/vendor/dashboard",

    DELIVERY_AGENT: "/delivery/dashboard"

};


export default function GuestRoute({
    role
}: GuestRouteProps) {

    const {
        account,
        isAuthenticated,
        isInitializing
    } = useAuth(role);


    // Wait for session restoration

    if (isInitializing) {

        return (

            <div className="min-h-screen grid place-items-center">

                Restoring session...

            </div>

        );

    }


    // Check whether this role is authenticated

    if (
        isAuthenticated &&
        account?.role === role &&
        account.status === "ACTIVE"
    ) {

        return (

            <Navigate
                to={dashboardPaths[role]}
                replace
            />

        );

    }


    // Allow access to login and registration pages

    return <Outlet />;

}