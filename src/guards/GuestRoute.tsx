import {
    Navigate,
    Outlet
} from "react-router-dom";

import { useAppSelector } from "../app/store/hooks";


export default function GuestRoute() {

    const {
        account,
        isAuthenticated,
        isInitializing
    } = useAppSelector(state => state.auth);


    if (isInitializing) {

        return (
            <div className="min-h-screen grid place-items-center">
                Restoring session...
            </div>
        );

    }


    if (isAuthenticated && account) {

        switch (account.role) {

            case "ADMIN":

                return (
                    <Navigate
                        to="/admin/dashboard"
                        replace
                    />
                );


            case "VENDOR":

                return (
                    <Navigate
                        to="/vendor/dashboard"
                        replace
                    />
                );


            case "USER":

                return <Navigate to="/" replace />;

        }

    }


    return <Outlet />;

}