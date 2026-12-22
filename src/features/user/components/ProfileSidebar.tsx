import {
    UserRound,
    Package,
    MapPin,
    Heart,
    Wallet,
    Headphones,
    ChevronRight
} from "lucide-react";

import { Link } from "react-router-dom";

import type {
    UserProfile
} from "../types/user.types";

interface Props {
    profile: UserProfile;
}

const upcomingItems = [

    {
        label: "My Orders",
        icon: Package
    },

    {
        label: "My Addresses",
        icon: MapPin
    },

    {
        label: "Wishlist",
        icon: Heart
    },

    {
        label: "My Wallet",
        icon: Wallet
    },

    {
        label: "Help & Support",
        icon: Headphones
    }
];

export default function ProfileSidebar({
    profile
}: Props) {

    return (

        <aside className="h-fit overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

            {/* Customer information */}

            <div className="flex flex-col items-center border-b border-gray-100 p-6 text-center">

                <div className="mb-4 flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-green-50 ring-4 ring-green-100">

                    {profile.profileImage ? (

                        <img
                            src={profile.profileImage}
                            alt="Customer profile"
                            className="h-full w-full object-cover"
                        />

                    ) : (

                        <UserRound
                            size={34}
                            className="text-green-600"
                        />

                    )}

                </div>

                <h3 className="max-w-full break-words font-semibold text-gray-900">

                    {profile.name}

                </h3>

                <p className="mt-1 max-w-full break-all text-xs text-gray-500">

                    {profile.email}

                </p>

                <span className="mt-3 rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">

                    Customer

                </span>

            </div>


            {/* Navigation */}

            <nav className="space-y-1 p-3">

                <Link
                    to="/profile"
                    aria-current="page"
                    className="flex items-center gap-3 rounded-lg bg-green-50 px-4 py-3 text-sm font-medium text-green-700"
                >

                    <UserRound size={19} />

                    <span className="flex-1">

                        My Profile

                    </span>

                    <ChevronRight size={16} />

                </Link>

                {upcomingItems.map(item => {

                    const Icon = item.icon;

                    return (

                        <button
                            key={item.label}
                            type="button"
                            disabled
                            title="Coming soon"
                            className="flex w-full cursor-not-allowed items-center gap-3 rounded-lg px-4 py-3 text-left text-sm text-gray-400"
                        >

                            <Icon size={19} />

                            <span className="flex-1">

                                {item.label}

                            </span>

                        </button>
                    );
                })}

            </nav>

        </aside>
    );
}