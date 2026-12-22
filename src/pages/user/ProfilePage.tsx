import { useSelector } from "react-redux";

import { Link } from "react-router-dom";

import {
    UserRound,
    ShieldCheck,
    AlertCircle,
    RefreshCw,
    ChevronRight
} from "lucide-react";

import type {
    RootState
} from "../../app/store/store";

import {
    useProfile,
    getErrorMessage
} from "../../features/user/hooks/useProfile";

import ProfileSidebar from
    "../../features/user/components/ProfileSidebar";

import ProfileImage from
    "../../features/user/components/ProfileImage";

import ProfileForm from
    "../../features/user/components/ProfileForm";

import ProfileSkeleton from
    "../../features/user/components/ProfileSkeleton";

import ContactInformation from
    "../../features/user/components/ContactInformation";


export default function ProfilePage() {

    const account = useSelector(
        (state: RootState) =>
            state.auth.USER.account
    );

    const {
        data: profile,
        isPending,
        isError,
        isFetching,
        error,
        refetch

    } = useProfile(account?.id ?? "");


    // ========================================
    // Account validation
    // ========================================

    if (!account) {

        return null;
    }


    // ========================================
    // Loading state
    // ========================================

    if (isPending) {

        return <ProfileSkeleton />;
    }


    // ========================================
    // Error state
    // ========================================

    if (!profile) {

        return (

            <main className="min-h-screen bg-gray-50 px-4 py-16">

                <div className="mx-auto max-w-lg rounded-2xl border border-gray-200 bg-white p-10 text-center shadow-sm">

                    <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-50">

                        <AlertCircle
                            size={32}
                            className="text-red-500"
                        />

                    </div>

                    <h2 className="text-xl font-semibold text-gray-900">

                        Unable to load profile

                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-gray-500">

                        {getErrorMessage(error)}

                    </p>

                    <button
                        type="button"
                        disabled={isFetching}
                        onClick={() => refetch()}
                        className="mx-auto mt-6 flex items-center gap-2 rounded-lg bg-green-600 px-5 py-3 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50"
                    >

                        <RefreshCw
                            size={16}
                            className={
                                isFetching
                                    ? "animate-spin"
                                    : ""
                            }
                        />

                        {isFetching
                            ? "Loading..."
                            : "Try again"
                        }

                    </button>

                    <Link
                        to="/"
                        className="mt-5 inline-block text-sm text-gray-500 hover:text-green-600"
                    >

                        Back to home

                    </Link>

                </div>

            </main>
        );
    }


    // ========================================
    // Profile ownership validation
    // ========================================

    if (profile.accountId !== account.id) {

        return (

            <div className="p-8 text-center text-red-600">

                Unable to verify profile ownership.
                Please sign in again.

            </div>
        );
    }


    // ========================================
    // Main profile UI
    // ========================================

    return (

        <main className="min-h-screen bg-gray-50">

            <div className="mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-12">

                {/* Breadcrumb */}

                <nav
                    aria-label="Breadcrumb"
                    className="mb-6 flex items-center gap-2 text-sm text-gray-500"
                >

                    <Link
                        to="/"
                        className="hover:text-green-600"
                    >

                        Home

                    </Link>

                    <ChevronRight size={14} />

                    <span>

                        My Account

                    </span>

                    <ChevronRight size={14} />

                    <span className="font-medium text-green-700">

                        My Profile

                    </span>

                </nav>


                {/* Main layout */}

                <div className="grid items-start gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">

                    {/* Left sidebar */}

                    <ProfileSidebar
                        profile={profile}
                    />


                    {/* Right content */}

                    <div className="min-w-0 space-y-6">

                        {/* Page heading */}

                        <div>

                            <h1 className="text-3xl font-bold tracking-tight text-gray-900">

                                My Profile

                            </h1>

                            <p className="mt-2 text-sm text-gray-500">

                                View and manage your personal information.

                            </p>

                        </div>


                        {/* Account information */}

                        <div className="flex items-center gap-4 rounded-xl border border-green-100 bg-green-50 p-4">

                            <div className="rounded-full bg-green-100 p-3">

                                <ShieldCheck
                                    size={23}
                                    className="text-green-700"
                                />

                            </div>

                            <div>

                                <h3 className="text-sm font-semibold text-green-900">

                                    Verified customer account

                                </h3>

                                <p className="mt-1 text-xs text-green-700">

                                    Manage your EasyBuy profile securely.

                                </p>

                            </div>

                        </div>


                        {/* Background refetch error */}

                        {isError && (

                            <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">

                                Unable to refresh your profile.

                                <button
                                    type="button"
                                    disabled={isFetching}
                                    onClick={() => refetch()}
                                    className="ml-2 font-medium underline disabled:opacity-50"
                                >

                                    {isFetching
                                        ? "Refreshing..."
                                        : "Retry"
                                    }

                                </button>

                            </div>

                        )}


                        {/* Profile card */}

                        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-8">

                            {/* Personal information heading */}

                            <div className="mb-8 flex items-center gap-3">

                                <UserRound
                                    size={22}
                                    className="text-green-600"
                                />

                                <h2 className="text-lg font-semibold text-gray-900">

                                    Personal information

                                </h2>

                            </div>


                            {/* Profile image */}

                            <ProfileImage
                                key={`image-${profile.accountId}`}
                                profile={profile}
                            />


                            {/* Divider */}

                            <div className="my-8 border-t border-gray-100" />


                            {/* Personal information form */}

                            <ProfileForm
                                key={`form-${profile.accountId}`}
                                profile={profile}
                            />


                            {/* Divider */}

                            <div className="my-8 border-t border-gray-100" />


                            {/* Email and phone number management */}

                            <ContactInformation
                                key={`contact-${profile.accountId}`}
                                profile={profile}
                            />

                        </section>

                    </div>

                </div>

            </div>

        </main>
    );
}