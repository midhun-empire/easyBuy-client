import { useState } from "react";

import { Link } from "react-router-dom";

import {
    useForm,
    Controller
} from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { toast } from "sonner";

import {
    ShoppingBag,
    ArrowLeft,
    ArrowRight,
    Clock,
    Wallet,
    Package,
    Headphones,
    ShieldCheck,
    Eye,
    EyeOff
} from "lucide-react";

import DocumentUpload from
    "../../features/delivery/components/DocumentUpload";

import {
    deliveryApplicationSchema,
    type DeliveryApplicationForm
} from "../../features/delivery/schemas/deliveryApplicationSchema";


const benefits = [

    {
        title: "Flexible Working Hours",
        description: "Work according to your schedule.",
        icon: Clock
    },

    {
        title: "Earn More",
        description: "Earn money with every delivery.",
        icon: Wallet
    },

    {
        title: "Easy Deliveries",
        description: "Manage assigned orders easily.",
        icon: Package
    },

    {
        title: "Partner Support",
        description: "Get support when you need it.",
        icon: Headphones
    }

];


const inputClass =

    "w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 outline-none focus:ring-2 focus:ring-green-400 focus:border-green-400";


const labelClass =

    "block text-sm font-semibold text-gray-700 mb-2";


const errorClass =

    "text-xs text-red-600 mt-2";


export default function DeliveryApplyPage() {

    const [showPassword, setShowPassword] =
        useState(false);

    const [
        showConfirmPassword,
        setShowConfirmPassword
    ] = useState(false);


    const {
        register,
        control,
        handleSubmit,
        formState: {
            errors
        }
    } = useForm<DeliveryApplicationForm>({

        resolver: zodResolver(
            deliveryApplicationSchema
        ),

        defaultValues: {

            name: "",

            email: "",

            phone: "",

            password: "",

            confirmPassword: "",

            termsAccepted: false

        }

    });


    // Frontend only.
    // No API calls or backend submission.

    const onSubmit = (_data: DeliveryApplicationForm) => {

        toast.info(
            "Application submission is coming soon.",
            {
                description:
                    "The application form is currently in preview mode."
            }
        );

    };


    return (

        <main className="min-h-screen bg-[#f7f8fa]">


            {/* ======================== */}
            {/* HEADER                   */}
            {/* ======================== */}

            <header className="bg-white border-b border-gray-100">

                <div className="max-w-7xl mx-auto px-5 lg:px-8 py-5 flex items-center justify-between">


                    {/* Logo */}

                    <Link
                        to="/"
                        className="flex items-center gap-3"
                    >

                        <div className="w-11 h-11 rounded-xl bg-green-500 text-white flex items-center justify-center">

                            <ShoppingBag size={24} />

                        </div>


                        <div>

                            <h1 className="text-xl font-bold text-gray-900">

                                EasyBuy

                            </h1>

                            <p className="text-xs text-green-600 font-medium">

                                Delivery Partner

                            </p>

                        </div>

                    </Link>


                    {/* Login navigation */}

                    <Link
                        to="/delivery/login"
                        className="flex items-center gap-2 text-sm font-semibold text-green-600 hover:text-green-700"
                    >

                        <ArrowLeft size={17} />

                        Partner Login

                    </Link>

                </div>

            </header>


            {/* ======================== */}
            {/* MAIN CONTENT             */}
            {/* ======================== */}

            <div className="max-w-7xl mx-auto px-5 lg:px-8 py-10 lg:py-14 grid lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-16">


                {/* ======================== */}
                {/* LEFT SECTION             */}
                {/* ======================== */}

                <section>


                    <span className="inline-flex items-center bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">

                        Join Our Delivery Network

                    </span>


                    <h2 className="text-4xl lg:text-5xl font-extrabold leading-tight text-gray-900 mt-6">

                        Become an EasyBuy

                        <span className="block text-green-500">

                            Fulfillment Partner

                        </span>

                    </h2>


                    <p className="text-gray-600 text-lg leading-relaxed mt-5">

                        Join our growing delivery network,
                        earn money with every delivery and
                        help customers receive groceries
                        from their favourite stores.

                    </p>


                    {/* Illustration */}

                    <div className="mt-8 rounded-3xl bg-green-50 p-5">

                        <img
                            src="/images/delivery-partner.webp"
                            alt="EasyBuy delivery partner"
                            className="w-full max-w-md mx-auto object-contain"
                        />

                    </div>


                    {/* Benefits */}

                    <div className="grid sm:grid-cols-2 gap-4 mt-8">

                        {benefits.map(benefit => (

                            <article
                                key={benefit.title}
                                className="bg-white border border-gray-100 rounded-2xl p-5"
                            >

                                <div className="w-11 h-11 bg-green-50 rounded-xl text-green-600 flex items-center justify-center">

                                    <benefit.icon size={22} />

                                </div>


                                <h3 className="font-bold text-gray-900 mt-3">

                                    {benefit.title}

                                </h3>


                                <p className="text-sm text-gray-500 mt-2">

                                    {benefit.description}

                                </p>

                            </article>

                        ))}

                    </div>

                </section>


                {/* ======================== */}
                {/* RIGHT APPLICATION FORM   */}
                {/* ======================== */}

                <section className="bg-white border border-gray-100 shadow-sm rounded-[28px] p-6 sm:p-9">


                    {/* Form heading */}

                    <h2 className="text-3xl font-bold text-gray-900">

                        Apply as Delivery Partner

                    </h2>


                    <p className="text-gray-500 mt-3">

                        Complete the form below to start
                        your delivery partner application.

                    </p>


                    {/* Preview notice */}

                    <div className="mt-5 bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm text-gray-500">

                        Preview mode — application submission
                        is not available yet.

                    </div>


                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="mt-8 space-y-8"
                        noValidate
                    >


                        {/* ======================== */}
                        {/* PERSONAL INFORMATION     */}
                        {/* ======================== */}

                        <div>

                            <h3 className="text-lg font-bold text-gray-900 mb-5">

                                Personal Information

                            </h3>


                            <div className="space-y-5">


                                {/* Full name */}

                                <div>

                                    <label
                                        htmlFor="agent-name"
                                        className={labelClass}
                                    >

                                        Full Name *

                                    </label>


                                    <input
                                        id="agent-name"
                                        type="text"
                                        autoComplete="name"
                                        placeholder="Enter your full name"
                                        {...register("name")}
                                        className={inputClass}
                                    />


                                    {errors.name && (

                                        <p className={errorClass}>

                                            {errors.name.message}

                                        </p>

                                    )}

                                </div>


                                {/* Email and phone */}

                                <div className="grid sm:grid-cols-2 gap-4">


                                    {/* Email */}

                                    <div>

                                        <label
                                            htmlFor="agent-email"
                                            className={labelClass}
                                        >

                                            Email Address *

                                        </label>


                                        <input
                                            id="agent-email"
                                            type="email"
                                            autoComplete="email"
                                            placeholder="Enter email"
                                            {...register("email")}
                                            className={inputClass}
                                        />


                                        {errors.email && (

                                            <p className={errorClass}>

                                                {errors.email.message}

                                            </p>

                                        )}

                                    </div>


                                    {/* Phone */}

                                    <div>

                                        <label
                                            htmlFor="agent-phone"
                                            className={labelClass}
                                        >

                                            Phone Number *

                                        </label>


                                        <input
                                            id="agent-phone"
                                            type="tel"
                                            autoComplete="tel"
                                            placeholder="+919876543210"
                                            {...register("phone")}
                                            className={inputClass}
                                        />


                                        {errors.phone && (

                                            <p className={errorClass}>

                                                {errors.phone.message}

                                            </p>

                                        )}

                                    </div>

                                </div>


                                {/* Password */}

                                <div>

                                    <label
                                        htmlFor="agent-password"
                                        className={labelClass}
                                    >

                                        Password *

                                    </label>


                                    <div className="relative">

                                        <input
                                            id="agent-password"
                                            type={
                                                showPassword
                                                    ? "text"
                                                    : "password"
                                            }
                                            autoComplete="new-password"
                                            placeholder="Create password"
                                            {...register("password")}
                                            className={`${inputClass} pr-12`}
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

                                        <p className={errorClass}>

                                            {errors.password.message}

                                        </p>

                                    )}

                                </div>


                                {/* Confirm password */}

                                <div>

                                    <label
                                        htmlFor="agent-confirm-password"
                                        className={labelClass}
                                    >

                                        Confirm Password *

                                    </label>


                                    <div className="relative">

                                        <input
                                            id="agent-confirm-password"
                                            type={
                                                showConfirmPassword
                                                    ? "text"
                                                    : "password"
                                            }
                                            autoComplete="new-password"
                                            placeholder="Confirm your password"
                                            {...register("confirmPassword")}
                                            className={`${inputClass} pr-12`}
                                        />


                                        <button
                                            type="button"
                                            aria-label={
                                                showConfirmPassword
                                                    ? "Hide confirm password"
                                                    : "Show confirm password"
                                            }
                                            onClick={() =>
                                                setShowConfirmPassword(
                                                    previous => !previous
                                                )
                                            }
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                                        >

                                            {showConfirmPassword
                                                ? <EyeOff size={19} />
                                                : <Eye size={19} />
                                            }

                                        </button>

                                    </div>


                                    {errors.confirmPassword && (

                                        <p className={errorClass}>

                                            {errors.confirmPassword.message}

                                        </p>

                                    )}

                                </div>

                            </div>

                        </div>


                        <hr className="border-gray-100" />


                        {/* ======================== */}
                        {/* VERIFICATION DOCUMENTS   */}
                        {/* ======================== */}

                        <div>

                            <h3 className="text-lg font-bold text-gray-900">

                                Verification Documents

                            </h3>


                            <p className="text-sm text-gray-500 mt-2 mb-6">

                                Select clear and valid images
                                of your documents for verification.

                            </p>


                            <div className="grid sm:grid-cols-3 gap-4">


                                {/* Profile photo */}

                                <Controller
                                    name="profilePhoto"
                                    control={control}
                                    render={({ field }) => (

                                        <DocumentUpload
                                            label="Profile Photo"
                                            value={field.value}
                                            onChange={field.onChange}
                                            error={
                                                errors.profilePhoto?.message
                                            }
                                        />

                                    )}
                                />


                                {/* Vehicle RC */}

                                <Controller
                                    name="vehicleRC"
                                    control={control}
                                    render={({ field }) => (

                                        <DocumentUpload
                                            label="Vehicle RC"
                                            value={field.value}
                                            onChange={field.onChange}
                                            error={
                                                errors.vehicleRC?.message
                                            }
                                        />

                                    )}
                                />


                                {/* Driving licence */}

                                <Controller
                                    name="drivingLicence"
                                    control={control}
                                    render={({ field }) => (

                                        <DocumentUpload
                                            label="Driving Licence"
                                            value={field.value}
                                            onChange={field.onChange}
                                            error={
                                                errors.drivingLicence?.message
                                            }
                                        />

                                    )}
                                />

                            </div>

                        </div>


                        {/* ======================== */}
                        {/* APPROVAL INFORMATION     */}
                        {/* ======================== */}

                        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">

                            <ShieldCheck
                                size={24}
                                className="text-amber-600 shrink-0"
                            />


                            <div>

                                <h4 className="font-semibold text-amber-900">

                                    Application Review Required

                                </h4>


                                <p className="text-sm text-amber-800 mt-1">

                                    Your email must be verified
                                    and your application reviewed
                                    by our admin team before you
                                    can access the delivery portal.

                                </p>

                            </div>

                        </div>


                        {/* ======================== */}
                        {/* CONSENT                  */}
                        {/* ======================== */}

                        <div>

                            <label className="flex items-start gap-3 cursor-pointer">

                                <input
                                    type="checkbox"
                                    {...register("termsAccepted")}
                                    className="w-4 h-4 mt-1 accent-green-600 shrink-0"
                                />


                                <span className="text-sm text-gray-600">

                                    I confirm that the information
                                    provided is accurate and agree
                                    to the verification of my
                                    submitted documents.

                                </span>

                            </label>


                            {errors.termsAccepted && (

                                <p className={errorClass}>

                                    {errors.termsAccepted.message}

                                </p>

                            )}

                        </div>


                        {/* ======================== */}
                        {/* SUBMIT BUTTON            */}
                        {/* ======================== */}

                        <button
                            type="submit"
                            className="w-full rounded-full bg-green-500 hover:bg-green-600 text-white font-semibold py-4 flex items-center justify-center gap-2 transition-colors"
                        >

                            Submit Application

                            <ArrowRight size={19} />

                        </button>


                        {/* Login link */}

                        <p className="text-sm text-center text-gray-500">

                            Already a delivery partner?{" "}

                            <Link
                                to="/delivery/login"
                                className="font-semibold text-green-600 hover:underline"
                            >

                                Sign In

                            </Link>

                        </p>

                    </form>

                </section>

            </div>


            {/* ======================== */}
            {/* FOOTER                   */}
            {/* ======================== */}

            <footer className="text-center text-sm text-gray-400 py-8">

                © {new Date().getFullYear()} EasyBuy.
                All rights reserved.

            </footer>

        </main>

    );

}