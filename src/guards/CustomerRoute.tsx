import {
    Navigate,
    Outlet
} from "react-router-dom";

import{useAuth} from "../features/auth/hooks/useAuth";

export default function CustomerRoute() {

    const {
        account,
        isAuthenticated,
        isInitializing
    } = useAuth("USER");


    if (isInitializing) {

        return <div>Restoring session...</div>;

    }


    if (isAuthenticated && account) {

        if (account.role === "ADMIN") {

            return (
                <Navigate
                    to="/admin/dashboard"
                    replace
                />
            );

        }


        if (account.role === "VENDOR") {

            return (
                <Navigate
                    to="/vendor/dashboard"
                    replace
                />
            );

        }

    }


    return <Outlet />;

}