import {
    Navigate,
    Outlet
} from "react-router-dom";

import { useAppSelector } from "../app/store/hooks";


export default function CustomerRoute() {

    const {
        account,
        isAuthenticated,
        isInitializing
    } = useAppSelector(state => state.auth);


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