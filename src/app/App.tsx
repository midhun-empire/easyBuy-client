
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


// Layout

import AdminLayout from "../layouts/admin/AdminLayout";


// Route guards

import AdminRoute from "../guards/AdminRoute";
import CustomerRoute from "../guards/CustomerRoute";
import GuestRoute from "../guards/GuestRoute";

import VendorAuthPage from "../pages/vendor/VendorAuthPage";

import VendorPendingPage from "../pages/vendor/VendorPendingPage";

import VendorDashboardPage from "../pages/vendor/VendorDashboardPage";

import VendorRoute from "../guards/VendorRoute";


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

                {/* Customer public routes */}

                <Route element={<CustomerRoute />}>

                    <Route
                        path="/"
                        element={<HomePage />}
                    />

                    {/* Add customer product and store pages here */}

                </Route>


                {/* Guest-only authentication routes */}

                <Route element={<GuestRoute />}>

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


                    {/* Admin login */}

                    <Route
                        path="/admin/login"
                        element={<AdminLoginPage />}
                    />

                    {/* Vendor authentication */}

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


                {/* Protected admin routes */}

                <Route element={<AdminRoute />}>

                    <Route
                        path="/admin"
                        element={<AdminLayout />}
                    >

                        <Route
                            index
                            element={
                                <Navigate
                                    to="dashboard"
                                    replace
                                />
                            }
                        />

                        <Route
                            path="dashboard"
                            element={<AdminDashboardPage />}
                        />

                        <Route
                            path="users"
                            element={<ComingSoon title="User Management" />}
                        />

                        <Route
                            path="vendors"
                            element={<ComingSoon title="Vendor Management" />}
                        />

                        <Route
                            path="agents"
                            element={<ComingSoon title="Delivery Agent Management" />}
                        />

                        <Route
                            path="products"
                            element={<ComingSoon title="Product Management" />}
                        />

                        <Route
                            path="orders"
                            element={<ComingSoon title="Order Management" />}
                        />

                        <Route
                            path="coupons"
                            element={<ComingSoon title="Coupon Management" />}
                        />

                        <Route
                            path="notifications"
                            element={<ComingSoon title="Notifications" />}
                        />

                        <Route
                            path="reports"
                            element={<ComingSoon title="Reports" />}
                        />

                        <Route
                            path="settings"
                            element={<ComingSoon title="Settings" />}
                        />

                        <Route
                            path="support"
                            element={<ComingSoon title="Support Management" />}
                        />

                    </Route>

                </Route>



                <Route
                    path="/vendor/pending-approval"
                    element={<VendorPendingPage />}
                />


                <Route element={<VendorRoute />}>

                    <Route
                        path="/vendor/dashboard"
                        element={<VendorDashboardPage />}
                    />

                </Route>


                {/* Unknown routes */}

                <Route
                    path="*"
                    element={<Navigate to="/" replace />}
                />

            </Routes>

        </BrowserRouter>

    );

}
