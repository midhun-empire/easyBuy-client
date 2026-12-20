import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import axios from "axios";

import { toast } from "sonner";

import {
    UserRound,
    LockKeyhole,
    Eye,
    EyeOff,
    Loader2,
    AlertCircle,
    Clock
} from "lucide-react";

import { authApi } from "../../features/auth/authApi";

import { useAppDispatch } from "../../app/store/hooks";

import { setCredentials } from "../../features/auth/store/authSlice";

import DeliveryAuthLayout from "../../features/delivery/components/DeliveryAuthLayout";

import {
    deliveryLoginSchema,
    type DeliveryLoginForm
} from "../../features/delivery/schemas/deliveryLoginSchema";


export default function DeliveryLoginPage() {

    const navigate = useNavigate();

    const dispatch = useAppDispatch();

    const [showPassword, setShowPassword] =
        useState(false);

    const [error, setError] =
        useState("");

    const [errorType, setErrorType] =
        useState<"error" | "warning">("error");


    const {
        register,
        handleSubmit,
        formState: {
            errors,
            isSubmitting
        }
    } = useForm<DeliveryLoginForm>({

        resolver: zodResolver(deliveryLoginSchema),

        defaultValues: {
            email: "",
            password: ""
        }

    });


    // Existing working login functionality

    const onSubmit = async (
        data: DeliveryLoginForm
    ) => {

        setError("");
        setErrorType("error");

        try {

            const response =
                await authApi.deliveryAgentLogin(data);

            const {
                accessToken,
                account
            } = response.data.data;


            if (
                account.role !== "DELIVERY_AGENT" ||
                account.status !== "ACTIVE"
            ) {

                setError(
                    "You are not authorized to access this portal."
                );

                return;

            }


            dispatch(
                setCredentials({
                    account,
                    accessToken
                })
            );


            toast.success(
                "Delivery agent login successful",
                {
                    description:
                        `Welcome back, ${account.name}!`
                }
            );


            navigate(
                "/delivery/dashboard",
                { replace: true }
            );

        } catch (error) {

            let message =
                "Something went wrong. Please try again.";

            let warning = false;


            if (axios.isAxiosError(error)) {

                const response =
                    error.response?.data;

                switch (response?.code) {

                    case "ACCOUNT_PENDING_APPROVAL":

                        message =
                            "Your application is awaiting admin approval.";

                        warning = true;

                        break;


                    case "ACCOUNT_REJECTED":

                        message =
                            "Your application has been rejected.";

                        break;


                    case "EMAIL_NOT_VERIFIED":

                        message =
                            "Please verify your email address.";

                        warning = true;

                        break;


                    case "ACCOUNT_BLOCKED":

                        message =
                            "Your account has been blocked.";

                        break;


                    case "ACCOUNT_DEACTIVATED":

                        message =
                            "Your account has been deactivated.";

                        break;


                    case "ACCOUNT_NOT_ACTIVE":

                        message =
                            "Your account is not active.";

                        break;


                    case "INVALID_CREDENTIALS":

                        message =
                            "Invalid email or password.";

                        break;


                    default:

                        message =
                            response?.message || message;

                }

            }


            setError(message);

            setErrorType(
                warning ? "warning" : "error"
            );


            if (warning) {

                toast.warning(message);

            } else {

                toast.error(message);

            }

        }

    };


    return (

        <DeliveryAuthLayout>

            <div className="bg-white rounded-[32px] shadow-sm p-7 sm:p-10">


                {/* Heading */}

                <div className="text-center">

                    <h1 className="text-3xl font-bold text-gray-900">

                        Delivery Agent Login

                    </h1>

                    <p className="text-gray-500 mt-3">

                        Sign in to access your EasyBuy
                        partner dashboard.

                    </p>

                </div>


                {/* Error message */}

                {error && (

                    <div
                        role="alert"
                        className={`mt-6 p-4 rounded-xl border flex items-start gap-3 text-sm ${
                            errorType === "warning"
                                ? "bg-amber-50 border-amber-200 text-amber-800"
                                : "bg-red-50 border-red-200 text-red-700"
                        }`}
                    >

                        {errorType === "warning" ? (

                            <Clock
                                size={20}
                                className="shrink-0"
                            />

                        ) : (

                            <AlertCircle
                                size={20}
                                className="shrink-0"
                            />

                        )}

                        <span>{error}</span>

                    </div>

                )}


                {/* Login form */}

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-6 mt-10"
                    noValidate
                >


                    {/* Email */}

                    <div>

                        <label
                            htmlFor="delivery-email"
                            className="block text-sm font-semibold text-gray-700 mb-2"
                        >

                            Email Address

                        </label>


                        <div className="relative">

                            <UserRound
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                id="delivery-email"
                                type="email"
                                autoComplete="email"
                                placeholder="Enter your email"
                                {...register("email")}
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-green-400"
                            />

                        </div>


                        {errors.email && (

                            <p className="text-sm text-red-600 mt-2">

                                {errors.email.message}

                            </p>

                        )}

                    </div>


                    {/* Password */}

                    <div>

                        <label
                            htmlFor="delivery-password"
                            className="block text-sm font-semibold text-gray-700 mb-2"
                        >

                            Password

                        </label>


                        <div className="relative">

                            <LockKeyhole
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                            />


                            <input
                                id="delivery-password"
                                type={
                                    showPassword
                                        ? "text"
                                        : "password"
                                }
                                autoComplete="current-password"
                                placeholder="Enter your password"
                                {...register("password")}
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl py-4 pl-12 pr-12 outline-none focus:ring-2 focus:ring-green-400"
                            />


                            <button
                                type="button"
                                aria-label={
                                    showPassword
                                        ? "Hide password"
                                        : "Show password"
                                }
                                onClick={() =>
                                    setShowPassword(
                                        previous => !previous
                                    )
                                }
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                            >

                                {showPassword
                                    ? <EyeOff size={19} />
                                    : <Eye size={19} />
                                }

                            </button>

                        </div>


                        {errors.password && (

                            <p className="text-sm text-red-600 mt-2">

                                {errors.password.message}

                            </p>

                        )}

                    </div>


                    {/* Login button */}

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full rounded-full bg-green-500 hover:bg-green-600 text-white font-semibold py-4 flex items-center justify-center gap-2 shadow-lg shadow-green-100 disabled:opacity-60"
                    >

                        {isSubmitting ? (

                            <>

                                <Loader2
                                    size={20}
                                    className="animate-spin"
                                />

                                Signing in...

                            </>

                        ) : (

                            "Sign In"

                        )}

                    </button>

                </form>


                {/* Divider */}

                <div className="flex items-center gap-4 my-8">

                    <div className="flex-1 h-px bg-gray-200" />

                    <span className="text-xs text-gray-400">

                        OR

                    </span>

                    <div className="flex-1 h-px bg-gray-200" />

                </div>


                {/* Application navigation */}

                <p className="text-center text-gray-500 text-sm">

                    Don't have a partner account?

                </p>


                <Link
                    to="/delivery/apply"
                    className="w-full mt-4 border-2 border-green-500 rounded-full py-4 font-semibold text-green-600 hover:bg-green-50 flex items-center justify-center transition-colors"
                >

                    Apply for Delivery Partner

                </Link>

            </div>

        </DeliveryAuthLayout>

    );

}