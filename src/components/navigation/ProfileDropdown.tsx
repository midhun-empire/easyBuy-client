
import { useState, useEffect, useRef } from "react";

import { Link } from "react-router-dom";

import {

    UserRound,
    ChevronDown,
    Package,
    Heart,
    Wallet,
    Headset,
    LogOut

} from "lucide-react";

import { useAppSelector } from "../../app/store/hooks";

import { useLogout } from "../../features/auth/hooks/useLogout";

import LogoutConfirmDialog from "../common/LogoutConfirmDialog";


const menuItems = [

    {
        label: "My Profile",
        path: "/profile",
        icon: UserRound
    },

    {
        label: "My Orders",
        path: "/orders",
        icon: Package
    },

    {
        label: "My Wishlist",
        path: "/wishlist",
        icon: Heart
    },

    {
        label: "My Wallet",
        path: "/wallet",
        icon: Wallet
    },

    {
        label: "Help & Support",
        path: "/support",
        icon: Headset
    }

];


export default function ProfileDropdown() {

    const [isOpen, setIsOpen] = useState(false);

    const dropdownRef = useRef<HTMLDivElement>(null);


    const account = useAppSelector(

        state => state.auth.USER.account

    );


    // Reusable logout hook

    const logout = useLogout("USER","/");


    // Close dropdown when clicking outside

    useEffect(() => {

        const handleClickOutside = (event: MouseEvent) => {

            if (

                dropdownRef.current &&

                !dropdownRef.current.contains(
                    event.target as Node
                )

            ) {

                setIsOpen(false);

            }

        };


        document.addEventListener(
            "mousedown",
            handleClickOutside
        );


        return () => {

            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );

        };

    }, []);


    return (

        <>

            <div
                ref={dropdownRef}
                className="relative"
            >

                {/* Profile button */}

                <button

                    type="button"

                    aria-label="Profile menu"

                    aria-expanded={isOpen}

                    onClick={() => setIsOpen(!isOpen)}

                    className="flex items-center gap-2 cursor-pointer"

                >

                    <div className="w-10 h-10 rounded-full bg-green-100 text-green-700 flex items-center justify-center">

                        <UserRound size={21} />

                    </div>


                    <ChevronDown size={16} />

                </button>


                {/* Profile dropdown */}

                {isOpen && (

                    <div className="absolute right-0 top-14 w-64 bg-white border border-gray-200 rounded-xl shadow-lg z-50">

                        {/* Account information */}

                        <div className="p-4 border-b border-gray-100">

                            <p className="font-semibold text-gray-900">

                                {account?.name}

                            </p>


                            <p className="text-sm text-gray-500 break-all">

                                {account?.email}

                            </p>

                        </div>


                        {/* Menu items */}

                        <div className="p-2">

                            {menuItems.map(item => (

                                <Link

                                    key={item.path}

                                    to={item.path}

                                    onClick={() => setIsOpen(false)}

                                    className="flex items-center gap-3 px-3 py-3 rounded-lg text-sm text-gray-700 hover:bg-green-50"

                                >

                                    <item.icon size={18} />

                                    {item.label}

                                </Link>

                            ))}

                        </div>


                        {/* Logout button */}

                        <div className="border-t border-gray-100 p-2">

                            <button

                                type="button"

                                onClick={() => {

                                    setIsOpen(false);

                                    logout.openDialog();

                                }}

                                className="flex items-center gap-3 w-full px-3 py-3 text-red-600 hover:bg-red-50 rounded-lg text-sm"

                            >

                                <LogOut size={18} />

                                Logout

                            </button>

                        </div>

                    </div>

                )}

            </div>


            {/* Logout confirmation modal */}

            <LogoutConfirmDialog

                isOpen={logout.isOpen}

                isLoading={logout.isLoading}

                onClose={logout.closeDialog}

                onConfirm={logout.confirmLogout}

            />

        </>

    );

}
