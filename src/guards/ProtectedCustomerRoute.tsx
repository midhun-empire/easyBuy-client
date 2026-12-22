import {
    Navigate,
    Outlet,
    useLocation
} from "react-router-dom";

import { useSelector } from "react-redux";

import { Loader2 } from "lucide-react";

import type {
    RootState
} from "../app/store/store";

export default function ProtectedCustomerRoute() {

    const location = useLocation();

    const session = useSelector(

        (state: RootState) =>
            state.auth.USER
    );


    if (session.isInitializing) {

        return (

            <div className="flex min-h-screen items-center justify-center">

                <Loader2
                    size={32}
                    className="animate-spin text-green-600"
                />

            </div>
        );
    }


    if (
        !session.isAuthenticated ||
        !session.account ||
        session.account.role !== "USER" ||
        session.account.status !== "ACTIVE"
    ) {

        return (

            <Navigate
                to="/login"
                state={{
                    from: location
                }}
                replace
            />
        );
    }

    return <Outlet />;
}