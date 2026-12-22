import {
    Search,
    Bell,
    Settings,
    UserRound
} from "lucide-react";

import { Link } from "react-router-dom";

import { useAppSelector } from "../../app/store/hooks";


export default function AdminHeader() {

    const account = useAppSelector(
        state => state.auth.ADMIN.account
    );


    return (

        <header className="h-18 bg-white border-b border-gray-200 px-6 flex items-center justify-between sticky top-0 z-30">

            <div className="relative w-full max-w-sm">

                <Search
                    size={19}
                    className="absolute left-4 top-3 text-gray-500"
                />

                <input
                    type="search"
                    disabled
                    placeholder="Search analytics, orders, or users..."
                    className="bg-gray-100 rounded-full w-full pl-12 pr-4 py-3 text-sm outline-none"
                />

            </div>


            <div className="flex items-center gap-6 ml-4">

                <Link
                    to="/admin/notifications"
                    aria-label="Notifications"
                    className="text-gray-600 hover:text-green-700"
                >

                    <Bell size={22} />

                </Link>


                <Link
                    to="/admin/settings"
                    aria-label="Settings"
                    className="text-gray-600 hover:text-green-700"
                >

                    <Settings size={22} />

                </Link>


                <div className="h-9 border-l border-gray-200" />


                <div className="flex items-center gap-3">

                    <div className="text-right hidden sm:block">

                        <p className="text-sm font-semibold text-gray-900">

                            {account?.name || "Admin User"}

                        </p>

                        <p className="text-[10px] tracking-widest text-gray-500">

                            ADMIN

                        </p>

                    </div>


                    <div className="w-11 h-11 rounded-full bg-green-100 text-green-700 flex items-center justify-center">

                        <UserRound size={23} />

                    </div>

                </div>

            </div>

        </header>

    );

}