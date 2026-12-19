import {
    Navigate,
    Outlet
} from "react-router-dom";

import { useAppSelector } from "../app/store/hooks";


export default function VendorRoute() {

    const {
        account,
        isAuthenticated,
        isInitializing
    } = useAppSelector(state => state.auth);


    if (isInitializing) {

        return (

            <div className="min-h-screen flex items-center justify-center">

                <div className="w-10 h-10 border-4 border-green-100 border-t-green-700 rounded-full animate-spin" />

            </div>

        );

    }


    if (!isAuthenticated || !account) {

        return (
            <Navigate
                to="/vendor/login"
                replace
            />
        );

    }


    if (account.role === "ADMIN") {

        return (
            <Navigate
                to="/admin/dashboard"
                replace
            />
        );

    }


    if (account.role !== "VENDOR") {

        return <Navigate to="/" replace />;

    }


    if (account.status !== "ACTIVE") {

        return (
            <Navigate
                to="/vendor/pending-approval"
                replace
            />
        );

    }


    return <Outlet />;

}