import { useState } from "react";
import { toast } from "sonner";

import { Navigate, useNavigate } from "react-router-dom";

import { useForm } from "react-hook-form";

import { z } from "zod";

import { zodResolver } from "@hookform/resolvers/zod";

import axios from "axios";

import {
    ShieldCheck,
    Mail,
    LockKeyhole,
    Eye,
    EyeOff,
    ShoppingBasket,
    Users,
    Store,
    Package,
    Truck,
    CircleAlert,
    Loader2
} from "lucide-react";

import {
    useAppDispatch,
} from "../../app/store/hooks";

import { authApi } from "../../features/auth/authApi";
import { useAuth } from "../../features/auth/hooks/useAuth";
import {
    setCredentials
} from "../../features/auth/store/authSlice";


const loginSchema = z.object({

    email: z.string()
        .email("Enter a valid email address"),

    password: z.string()
        .min(1, "Password is required")

});


type LoginForm = z.infer<typeof loginSchema>;


const features = [
    { icon: Users, label: "Customers" },
    { icon: Store, label: "Vendors" },
    { icon: Package, label: "Products & orders" },
    { icon: Truck, label: "Deliveries" }
];


export default function AdminLoginPage() {

    const navigate = useNavigate();

    const dispatch = useAppDispatch();

   const {
    account,
    isAuthenticated,
    isInitializing
} = useAuth("ADMIN");

    const [showPassword, setShowPassword] =
        useState(false);

    const [error, setError] = useState("");


    const {
        register,
        handleSubmit,

        formState: {
            errors,
            isSubmitting
        }

    } = useForm<LoginForm>({

        resolver: zodResolver(loginSchema)

    });


    const onSubmit = async (data: LoginForm) => {

        setError("");

        try {

            const response =
                await authApi.adminLogin(data);

            const {
                accessToken,
                account
            } = response.data.data;


            if (account.role !== "ADMIN") {

                await authApi.logout("ADMIN");

                setError(
                    "You are not authorized to access the admin portal."
                );

                return;

            }


            dispatch(
                setCredentials({
                    accessToken,
                    account
                })
            );

            toast.success("Admin login successful", {
                description: `Welcome back, ${account.name}!`,
                duration: 4000
            });

            navigate("/admin/dashboard", {
                replace: true
            });

        } catch (error) {

            const message = axios.isAxiosError(error)
                ? error.response?.data?.message ||
                  "Unable to login. Please try again."
                : "Something went wrong.";

            setError(message);

            toast.error("Login failed", {
                description: message
            });

        }

    };


    if (isInitializing) {

        return (
            <div className="min-h-screen grid place-items-center bg-gray-50 text-[#4b6b58]">
                <div className="flex items-center gap-3">
                    <Loader2 size={20} className="animate-spin text-[#05652f]" />
                    Restoring session...
                </div>
            </div>
        );

    }


  if (
    isAuthenticated &&
    account?.role === "ADMIN" &&
    account.status === "ACTIVE"
) {

    return (
        <Navigate
            to="/admin/dashboard"
            replace
        />
    );
}


    return (

        <main className="min-h-screen grid lg:grid-cols-[1.05fr_1fr] bg-white">

            {/* Left branding section */}

            <section className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#05652f] via-[#05652f] to-[#033f1d] text-white p-14 xl:p-16">

                {/* Decorative layers */}

                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-[0.07]"
                    style={{
                        backgroundImage:
                            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
                        backgroundSize: "44px 44px",
                        maskImage:
                            "radial-gradient(ellipse at 30% 40%, black 30%, transparent 75%)",
                        WebkitMaskImage:
                            "radial-gradient(ellipse at 30% 40%, black 30%, transparent 75%)"
                    }}
                />

                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-32 -right-32 h-[420px] w-[420px] rounded-full bg-green-400/20 blur-3xl"
                />

                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-40 -left-24 h-[380px] w-[380px] rounded-full bg-green-300/10 blur-3xl"
                />


                {/* Brand */}

                <div className="relative">

                    <div className="flex items-center gap-3">

                        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/20 backdrop-blur">

                            <ShoppingBasket size={26} />

                        </div>

                        <div>

                            <h1 className="text-2xl font-bold tracking-tight">
                                EasyBuy
                            </h1>

                            <p className="text-sm text-green-100/80">
                                Marketplace Admin
                            </p>

                        </div>

                    </div>

                </div>


                {/* Headline */}

                <div className="relative">

                    <h2 className="text-5xl xl:text-6xl font-bold leading-[1.08] tracking-tight">

                        Manage your
                        <br />
                        marketplace.

                    </h2>

                    <p className="mt-6 text-lg text-green-100/90 max-w-md leading-relaxed">

                        Customers, vendors, products, orders and
                        deliveries, all in one powerful dashboard.

                    </p>


                    <div className="mt-10 grid grid-cols-2 gap-3 max-w-md">

                        {features.map(({ icon: Icon, label }) => (

                            <div
                                key={label}
                                className="flex items-center gap-3 rounded-2xl bg-white/[0.07] px-4 py-3.5 ring-1 ring-white/15 backdrop-blur-sm"
                            >

                                <Icon
                                    size={18}
                                    className="text-green-200"
                                />

                                <span className="text-sm font-medium text-green-50">
                                    {label}
                                </span>

                            </div>

                        ))}

                    </div>

                </div>


                <p className="relative text-sm text-green-200/80">

                    EasyBuy Administration Portal

                </p>

            </section>


            {/* Login form */}

            <section className="relative flex items-center justify-center bg-gradient-to-b from-green-50/60 via-white to-white px-6 py-12">

                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 right-0 h-72 w-72 rounded-full bg-green-100/50 blur-3xl"
                />

                <div className="relative w-full max-w-md">

                    {/* Mobile brand */}

                    <div className="flex items-center gap-2.5 mb-8 lg:hidden">

                        <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#05652f] text-white">

                            <ShoppingBasket size={22} />

                        </div>

                        <span className="text-xl font-bold tracking-tight text-[#0b3b1f]">
                            EasyBuy
                        </span>

                    </div>


                    <div className="rounded-3xl bg-white p-8 sm:p-10 shadow-[0_24px_60px_-20px_rgba(5,101,47,0.25)] ring-1 ring-gray-100">

                        <div className="w-14 h-14 bg-green-50 text-green-700 rounded-2xl flex items-center justify-center mb-6 ring-1 ring-green-100">

                            <ShieldCheck size={28} />

                        </div>


                        <h2 className="text-3xl font-bold tracking-tight text-[#0b3b1f]">

                            Admin login

                        </h2>


                        <p className="text-[#4b6b58] mt-2 mb-8">

                            Sign in to your management portal.

                        </p>


                        <form
                            onSubmit={handleSubmit(onSubmit)}
                            className="space-y-5"
                            noValidate
                        >

                            {/* Email */}

                            <div>

                                <label
                                    htmlFor="admin-email"
                                    className="block text-sm font-medium text-[#14532d] mb-2"
                                >

                                    Admin email

                                </label>


                                <div className="group relative">

                                    <Mail
                                        size={19}
                                        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-green-700/50 transition-colors group-focus-within:text-[#05652f]"
                                    />

                                    <input
                                        id="admin-email"
                                        {...register("email")}
                                        type="email"
                                        autoComplete="email"
                                        placeholder="admin@easybuy.com"
                                        aria-invalid={!!errors.email}
                                        className={`w-full h-[52px] rounded-xl bg-gray-50/70 border pl-12 pr-4 text-[#0b3b1f] placeholder:text-green-800/40 outline-none transition focus:bg-white focus:ring-4 ${
                                            errors.email
                                                ? "border-red-300 focus:border-red-500 focus:ring-red-100"
                                                : "border-gray-200 hover:border-gray-300 focus:border-green-600 focus:ring-green-600/15"
                                        }`}
                                    />

                                </div>


                                {errors.email && (

                                    <p className="text-sm text-red-600 mt-1.5">

                                        {errors.email.message}

                                    </p>

                                )}

                            </div>


                            {/* Password */}

                            <div>

                                <label
                                    htmlFor="admin-password"
                                    className="block text-sm font-medium text-[#14532d] mb-2"
                                >

                                    Password

                                </label>


                                <div className="group relative">

                                    <LockKeyhole
                                        size={19}
                                        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-green-700/50 transition-colors group-focus-within:text-[#05652f]"
                                    />


                                    <input
                                        id="admin-password"
                                        {...register("password")}
                                        type={
                                            showPassword
                                                ? "text"
                                                : "password"
                                        }
                                        autoComplete="current-password"
                                        placeholder="Enter your password"
                                        aria-invalid={!!errors.password}
                                        className={`w-full h-[52px] rounded-xl bg-gray-50/70 border pl-12 pr-12 text-[#0b3b1f] placeholder:text-green-800/40 outline-none transition focus:bg-white focus:ring-4 ${
                                            errors.password
                                                ? "border-red-300 focus:border-red-500 focus:ring-red-100"
                                                : "border-gray-200 hover:border-gray-300 focus:border-green-600 focus:ring-green-600/15"
                                        }`}
                                    />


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
                                        className="absolute right-2 top-1/2 -translate-y-1/2 grid h-9 w-9 place-items-center rounded-lg text-green-700/50 transition hover:bg-green-50 hover:text-green-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600"
                                    >

                                        {showPassword
                                            ? <EyeOff size={20} />
                                            : <Eye size={20} />
                                        }

                                    </button>

                                </div>


                                {errors.password && (

                                    <p className="text-sm text-red-600 mt-1.5">

                                        {errors.password.message}

                                    </p>

                                )}

                            </div>


                            {error && (

                                <div
                                    role="alert"
                                    className="flex items-start gap-2.5 bg-red-50 text-red-600 p-3.5 rounded-xl text-sm ring-1 ring-red-100"
                                >

                                    <CircleAlert
                                        size={18}
                                        className="mt-0.5 shrink-0"
                                    />

                                    <span>{error}</span>

                                </div>

                            )}


                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-b from-[#067a39] to-[#05652f] py-3.5 font-semibold text-white shadow-lg shadow-green-900/20 ring-1 ring-inset ring-white/10 transition hover:from-[#05652f] hover:to-[#04552a] hover:shadow-xl hover:shadow-green-900/25 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-600/30 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 disabled:active:scale-100"
                            >

                                <span className="flex items-center justify-center gap-2">

                                    {isSubmitting && (
                                        <Loader2
                                            size={18}
                                            className="animate-spin"
                                        />
                                    )}

                                    {isSubmitting
                                        ? "Signing in..."
                                        : "Sign in to dashboard"
                                    }

                                </span>

                            </button>

                        </form>

                    </div>


                    <div className="flex items-center justify-center gap-2 mt-8 text-sm text-[#4b6b58]">

                        <ShieldCheck size={16} className="text-green-700" />

                        Authorized administrators only

                    </div>

                </div>

            </section>

        </main>

    );

}