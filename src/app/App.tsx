import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";


// Customer pages

import HomePage from "../pages/user/HomePage";
import AuthPage from "../pages/auth/AuthPage";


// Admin pages

import AdminLoginPage from "../pages/admin/AdminLoginPage";
import AdminDashboardPage from "../pages/admin/AdminDashboardPage";

import VendorManagementPage from "../pages/admin/VendorManagementPage";

import DeliveryAgentManagementPage from "../pages/admin/DeliveryAgentManagementPage";


// Vendor pages

import VendorAuthPage from "../pages/vendor/VendorAuthPage";

import VendorPendingPage from "../pages/vendor/VendorPendingPage";

import VendorDashboardPage from "../pages/vendor/VendorDashboardPage";


// Layouts

import AdminLayout from "../layouts/admin/AdminLayout";


// Route guards

import AdminRoute from "../guards/AdminRoute";

import CustomerRoute from "../guards/CustomerRoute";

import GuestRoute from "../guards/GuestRoute";

import VendorRoute from "../guards/VendorRoute";



//delivery

import DeliveryLoginPage from "../pages/delivery/DeliveryLoginPage";

import DeliveryApplyPage from "../pages/delivery/DeliveryApplyPage";

import DeliveryDashboardPage from "../pages/delivery/DeliveryDashboardPage";

import DeliveryRoute from "../guards/DeliveryRoute";

//profile 

import ProfilePage from "../pages/user/ProfilePage";
import ProtectedCustomerRoute from "../guards/ProtectedCustomerRoute";


// Coming soon component

function ComingSoon({ title }: { title: string }) {

    return (

        <div className="bg-white border border-gray-200 rounded-2xl p-8">

            <h1 className="text-2xl font-bold">

                {title}

            </h1>

            <p className="text-gray-500 mt-2">

                This module is under development.

            </p>

        </div>

    );

}



export default function App() {

    return (

        <BrowserRouter>

            <Routes>


                {/* ================================= */}
                {/* CUSTOMER PUBLIC ROUTES            */}
                {/* ================================= */}

                <Route element={<CustomerRoute />}>

                    <Route
                        path="/"
                        element={<HomePage />}
                    />

                    {/* Add customer product and store pages here */}


                    <Route element={<ProtectedCustomerRoute />}>

                        <Route
                            path="/profile"
                            element={<ProfilePage />}
                        />

                    </Route>

                </Route>



                {/* ================================= */}
                {/* CUSTOMER GUEST ROUTES             */}
                {/* ================================= */}

                <Route element={<GuestRoute role="USER" />}>

                    <Route
                        path="/login"
                        element={
                            <AuthPage
                                key="login"
                                mode="login"
                            />
                        }
                    />

                    <Route
                        path="/register"
                        element={
                            <AuthPage
                                key="register"
                                mode="register"
                            />
                        }
                    />

                    <Route
                        path="/verify-otp"
                        element={
                            <AuthPage
                                key="verify"
                                mode="verify-otp"
                            />
                        }
                    />

                    <Route
                        path="/forgot-password"
                        element={
                            <AuthPage
                                key="forgot"
                                mode="forgot-password"
                            />
                        }
                    />

                    <Route
                        path="/reset-password"
                        element={
                            <AuthPage
                                key="reset"
                                mode="reset-password"
                            />
                        }
                    />

                </Route>



                {/* ================================= */}
                {/* ADMIN GUEST ROUTES                */}
                {/* ================================= */}

                <Route element={<GuestRoute role="ADMIN" />}>

                    <Route
                        path="/admin/login"
                        element={<AdminLoginPage />}
                    />

                </Route>



                {/* ================================= */}
                {/* ADMIN PROTECTED ROUTES            */}
                {/* ================================= */}

                <Route element={<AdminRoute />}>

                    <Route
                        path="/admin"
                        element={<AdminLayout />}
                    >

                        {/* Default admin route */}

                        <Route
                            index
                            element={
                                <Navigate
                                    to="dashboard"
                                    replace
                                />
                            }
                        />


                        {/* Dashboard */}

                        <Route
                            path="dashboard"
                            element={<AdminDashboardPage />}
                        />


                        {/* User management */}

                        <Route
                            path="users"
                            element={
                                <ComingSoon title="User Management" />
                            }
                        />


                        {/* Vendor management */}

                        <Route
                            path="vendors"
                            element={<VendorManagementPage />}
                        />


                        {/* Delivery agent management */}

                        <Route
                            path="agents"
                            element={<DeliveryAgentManagementPage />}
                        />


                        {/* Product management */}

                        <Route
                            path="products"
                            element={
                                <ComingSoon title="Product Management" />
                            }
                        />


                        {/* Order management */}

                        <Route
                            path="orders"
                            element={
                                <ComingSoon title="Order Management" />
                            }
                        />


                        {/* Coupon management */}

                        <Route
                            path="coupons"
                            element={
                                <ComingSoon title="Coupon Management" />
                            }
                        />


                        {/* Notifications */}

                        <Route
                            path="notifications"
                            element={
                                <ComingSoon title="Notifications" />
                            }
                        />


                        {/* Reports */}

                        <Route
                            path="reports"
                            element={
                                <ComingSoon title="Reports" />
                            }
                        />


                        {/* Settings */}

                        <Route
                            path="settings"
                            element={
                                <ComingSoon title="Settings" />
                            }
                        />


                        {/* Support management */}

                        <Route
                            path="support"
                            element={
                                <ComingSoon title="Support Management" />
                            }
                        />

                    </Route>

                </Route>


                {/* ===================================== */}
                {/* DELIVERY AGENT GUEST ROUTES           */}
                {/* ===================================== */}

                <Route element={<GuestRoute role="DELIVERY_AGENT" />}>

                    <Route
                        path="/delivery/login"
                        element={<DeliveryLoginPage />}
                    />

                </Route>


                {/* ===================================== */}
                {/* DELIVERY AGENT APPLICATION ROUTE      */}
                {/* ===================================== */}

                <Route
                    path="/delivery/apply"
                    element={<DeliveryApplyPage />}
                />


                {/* ===================================== */}
                {/* DELIVERY AGENT PROTECTED ROUTES       */}
                {/* ===================================== */}

                <Route element={<DeliveryRoute />}>

                    <Route
                        path="/delivery/dashboard"
                        element={<DeliveryDashboardPage />}
                    />

                </Route>



                {/* ================================= */}
                {/* VENDOR GUEST ROUTES               */}
                {/* ================================= */}

                <Route element={<GuestRoute role="VENDOR" />}>

                    <Route
                        path="/vendor/login"
                        element={
                            <VendorAuthPage
                                key="vendor-login"
                                mode="login"
                            />
                        }
                    />

                    <Route
                        path="/vendor/register"
                        element={
                            <VendorAuthPage
                                key="vendor-register"
                                mode="register"
                            />
                        }
                    />

                    <Route
                        path="/vendor/verify-otp"
                        element={
                            <VendorAuthPage
                                key="vendor-otp"
                                mode="verify-otp"
                            />
                        }
                    />

                    <Route
                        path="/vendor/forgot-password"
                        element={
                            <VendorAuthPage
                                key="vendor-forgot"
                                mode="forgot-password"
                            />
                        }
                    />

                    <Route
                        path="/vendor/reset-password"
                        element={
                            <VendorAuthPage
                                key="vendor-reset"
                                mode="reset-password"
                            />
                        }
                    />

                </Route>



                {/* ================================= */}
                {/* VENDOR PENDING APPROVAL           */}
                {/* ================================= */}

                <Route
                    path="/vendor/pending-approval"
                    element={<VendorPendingPage />}
                />



                {/* ================================= */}
                {/* VENDOR PROTECTED ROUTES           */}
                {/* ================================= */}

                <Route element={<VendorRoute />}>

                    <Route
                        path="/vendor/dashboard"
                        element={<VendorDashboardPage />}
                    />

                </Route>



                {/* ================================= */}
                {/* UNKNOWN ROUTES                    */}
                {/* ================================= */}

                <Route
                    path="*"
                    element={<Navigate to="/" replace />}
                />


            </Routes>

        </BrowserRouter>

    );

}