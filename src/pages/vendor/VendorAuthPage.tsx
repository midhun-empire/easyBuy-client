
import { useState } from "react";

import {
    Link,
    useNavigate,
    useSearchParams
} from "react-router-dom";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import type { z } from "zod";

import axios from "axios";

import { toast } from "sonner";

import {
    Store,
    Eye,
    EyeOff,
    LoaderCircle
} from "lucide-react";

import VendorAuthLayout from "../../features/vendor/components/VendorAuthLayout";

import { authApi } from "../../features/auth/authApi";

import { useAppDispatch } from "../../app/store/hooks";

import {
    setCredentials,
    clearCredentials
} from "../../features/auth/store/authSlice";

import {
    vendorLoginSchema,
    vendorRegisterSchema,
    vendorOtpSchema,
    vendorForgotPasswordSchema,
    vendorResetPasswordSchema
} from "../../features/auth/schemas/vendorAuthSchema";


type AuthMode =
    | "login"
    | "register"
    | "verify-otp"
    | "forgot-password"
    | "reset-password";


interface VendorAuthPageProps {
    mode: AuthMode;
}


const schemas: Record<AuthMode, z.ZodTypeAny> = {

    login: vendorLoginSchema,

    register: vendorRegisterSchema,

    "verify-otp": vendorOtpSchema,

    "forgot-password": vendorForgotPasswordSchema,

    "reset-password": vendorResetPasswordSchema

};


const titles: Record<AuthMode, string> = {

    login: "Welcome back",

    register: "Create vendor account",

    "verify-otp": "Verify your email",

    "forgot-password": "Forgot password?",

    "reset-password": "Reset password"

};


const descriptions: Record<AuthMode, string> = {

    login: "Sign in to manage your store.",

    register: "Join EasyBuy and grow your business.",

    "verify-otp": "Enter the verification code sent to your email.",

    "forgot-password": "Enter your registered email address.",

    "reset-password": "Create a new password for your account."

};


const fields: Record<AuthMode, string[]> = {

    login: [
        "email",
        "password"
    ],

    register: [
        "name",
        "email",
        "phone",
        "password",
        "confirmPassword"
    ],

    "verify-otp": [
        "email",
        "otp"
    ],

    "forgot-password": [
        "email"
    ],

    "reset-password": [
        "email",
        "otp",
        "newPassword",
        "confirmPassword"
    ]

};


const labels: Record<string, string> = {

    name: "Full name",

    email: "Email address",

    phone: "Phone number",

    password: "Password",

    confirmPassword: "Confirm password",

    newPassword: "New password",

    otp: "Verification code"

};


const buttonLabels: Record<AuthMode, string> = {

    login: "Sign in",

    register: "Create vendor account",

    "verify-otp": "Verify email",

    "forgot-password": "Send reset code",

    "reset-password": "Reset password"

};


export default function VendorAuthPage({
    mode
}: VendorAuthPageProps) {

    const navigate = useNavigate();

    const dispatch = useAppDispatch();

    const [params] = useSearchParams();

    const [error, setError] = useState("");

    const [showPassword, setShowPassword] =
        useState(false);

    const [isResending, setIsResending] =
        useState(false);


    const {
        register,
        handleSubmit,
        getValues,

        formState: {
            errors,
            isSubmitting
        }

    } = useForm<Record<string, string>>({

        resolver: zodResolver(schemas[mode]),

        defaultValues: {
            email: params.get("email") || ""
        }

    });


    const submit = async (
        data: Record<string, string>
    ) => {

        setError("");

        const query =
            "?email=" + encodeURIComponent(data.email);


        try {

            // Vendor login

            if (mode === "login") {

                const response = await authApi.vendorLogin({

                    email: data.email,

                    password: data.password

                });


                const {
                    accessToken,
                    account
                } = response.data.data;


                if (
                    account.role !== "VENDOR" ||
                    account.status !== "ACTIVE"
                ) {

                    await authApi.logout();

                    dispatch(clearCredentials());

                    toast.error(
                        "You are not authorized to access the vendor portal."
                    );

                    return;

                }


                dispatch(
                    setCredentials({
                        accessToken,
                        account
                    })
                );


                toast.success("Vendor login successful", {

                    description: `Welcome back, ${account.name}!`

                });


                navigate("/vendor/dashboard", {
                    replace: true
                });

            }


            // Vendor registration

            else if (mode === "register") {

                await authApi.vendorRegister({

                    name: data.name,

                    email: data.email,

                    phone: data.phone,

                    password: data.password,

                    confirmPassword: data.confirmPassword

                });


                toast.success("Registration successful", {

                    description: "Please verify your email address."

                });


                navigate("/vendor/verify-otp" + query, {
                    replace: true
                });

            }


            // Email verification

            else if (mode === "verify-otp") {

                await authApi.verify({

                    email: data.email,

                    otp: data.otp

                });


                toast.success("Email verified successfully", {

                    description: "Your account is awaiting admin approval."

                });


                navigate("/vendor/pending-approval", {
                    replace: true
                });

            }


            // Forgot password

            else if (mode === "forgot-password") {

                await authApi.forgot(data.email);


                toast.success("Password reset requested", {

                    description: "If eligible, you will receive a reset code."

                });


                navigate("/vendor/reset-password" + query);

            }


            // Reset password

            else if (mode === "reset-password") {

                await authApi.reset({

                    email: data.email,

                    otp: data.otp,

                    newPassword: data.newPassword,

                    confirmPassword: data.confirmPassword

                });


                toast.success("Password reset successful");


                navigate("/vendor/login" + query, {
                    replace: true
                });

            }

        } catch (error) {

            const message = axios.isAxiosError(error)

                ? error.response?.data?.message ||
                  "Unable to complete your request."

                : "Something went wrong.";


            setError(message);

            toast.error(message);

        }

    };


    // Resend OTP

    const handleResendOtp = async () => {

        if (isResending) return;

        const email = getValues("email");


        if (!vendorOtpSchema.shape.email.safeParse(email).success) {

            toast.error("Enter a valid email address");

            return;

        }


        setIsResending(true);

        try {

            await authApi.resend(email);

            toast.success("Verification code requested", {
                description: "If eligible, a new code will be sent."
            });

        } catch (error) {

            toast.error(

                axios.isAxiosError(error)

                    ? error.response?.data?.message ||
                      "Unable to resend verification code."

                    : "Unable to resend verification code."

            );

        } finally {

            setIsResending(false);

        }

    };


    return (

        <VendorAuthLayout>

            <div className="w-14 h-14 bg-green-50 text-green-700 rounded-2xl flex items-center justify-center mb-5">

                <Store size={30} />

            </div>


            <h1 className="text-3xl font-bold text-gray-900">

                {titles[mode]}

            </h1>


            <p className="text-gray-500 mt-2 mb-7">

                {descriptions[mode]}

            </p>


            <form
                onSubmit={handleSubmit(submit)}
                className="space-y-5"
            >

                {fields[mode].map(field => {

                    const isPassword =
                        field.toLowerCase().includes("password");


                    return (

                        <div key={field}>

                            <label
                                htmlFor={field}
                                className="block text-sm font-medium text-gray-700 mb-2"
                            >

                                {labels[field]}

                            </label>


                            <div className="relative">

                                <input

                                    id={field}

                                    {...register(field)}

                                    type={

                                        isPassword

                                            ? showPassword
                                                ? "text"
                                                : "password"

                                            : field === "email"
                                                ? "email"
                                                : field === "phone"
                                                    ? "tel"
                                                    : "text"

                                    }

                                    autoComplete={

                                        field === "email"
                                            ? "email"

                                            : field === "phone"
                                                ? "tel"

                                                : field === "name"
                                                    ? "name"

                                                    : field === "otp"
                                                        ? "one-time-code"

                                                        : isPassword
                                                            ? mode === "login"
                                                                ? "current-password"
                                                                : "new-password"

                                                            : undefined

                                    }

                                    inputMode={
                                        field === "otp"
                                            ? "numeric"
                                            : undefined
                                    }

                                    maxLength={
                                        field === "otp"
                                            ? 6
                                            : undefined
                                    }

                                    placeholder={
                                        `Enter ${labels[field].toLowerCase()}`
                                    }

                                    className={`w-full h-12 border rounded-xl px-4 outline-none focus:ring-2 focus:ring-green-600 ${
                                        isPassword ? "pr-12" : ""
                                    } ${
                                        errors[field]
                                            ? "border-red-500"
                                            : "border-gray-200"
                                    }`}

                                />


                                {isPassword && (

                                    <button

                                        type="button"

                                        aria-label={
                                            showPassword
                                                ? "Hide password"
                                                : "Show password"
                                        }

                                        onClick={() =>
                                            setShowPassword(!showPassword)
                                        }

                                        className="absolute right-4 top-3 text-gray-400"

                                    >

                                        {showPassword

                                            ? <EyeOff size={20} />

                                            : <Eye size={20} />

                                        }

                                    </button>

                                )}

                            </div>


                            {errors[field]?.message && (

                                <p className="text-red-600 text-xs mt-1">

                                    {String(errors[field]?.message)}

                                </p>

                            )}

                        </div>

                    );

                })}


                {mode === "login" && (

                    <div className="text-right">

                        <Link
                            to="/vendor/forgot-password"
                            className="text-sm text-green-700 font-medium"
                        >

                            Forgot password?

                        </Link>

                    </div>

                )}


                {error && (

                    <div
                        role="alert"
                        className="bg-red-50 text-red-600 rounded-xl p-3 text-sm"
                    >

                        {error}

                    </div>

                )}


                <button

                    type="submit"

                    disabled={isSubmitting}

                    className="w-full bg-[#05652f] hover:bg-green-800 text-white py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 disabled:opacity-60"

                >

                    {isSubmitting && (

                        <LoaderCircle
                            size={18}
                            className="animate-spin"
                        />

                    )}

                    {isSubmitting

                        ? "Please wait..."

                        : buttonLabels[mode]

                    }

                </button>

            </form>


            {mode === "verify-otp" && (

                <button

                    type="button"

                    disabled={isResending || isSubmitting}

                    onClick={handleResendOtp}

                    className="block mx-auto mt-5 text-green-700 text-sm font-medium disabled:opacity-50"

                >

                    {isResending

                        ? "Sending..."

                        : "Resend verification code"

                    }

                </button>

            )}


            <div className="text-center text-sm text-gray-500 mt-6">

                {mode === "login" ? (

                    <>

                        New to EasyBuy?{" "}

                        <Link
                            to="/vendor/register"
                            className="font-semibold text-green-700"
                        >

                            Register as vendor

                        </Link>

                    </>

                ) : (

                    <Link
                        to="/vendor/login"
                        className="font-semibold text-green-700"
                    >

                        Back to vendor login

                    </Link>

                )}

            </div>

        </VendorAuthLayout>

    );

}
