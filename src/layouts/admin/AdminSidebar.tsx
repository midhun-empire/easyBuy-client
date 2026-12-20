import { NavLink } from "react-router-dom";

import {
    LayoutDashboard,
    Users,
    Store,
    Truck,
    Package,
    ShoppingBag,
    BadgePercent,
    Bell,
    ChartNoAxesColumn,
    Settings,
    Headset,
    LogOut
} from "lucide-react";

import { useLogout } from "../../features/auth/hooks/useLogout";

import LogoutConfirmDialog from "../../components/common/LogoutConfirmDialog";


const menuItems = [

    {
        label: "Dashboard",
        path: "dashboard",
        icon: LayoutDashboard
    },

    {
        label: "Users",
        path: "users",
        icon: Users
    },

    {
        label: "Vendors",
        path: "vendors",
        icon: Store
    },

    {
        label: "Delivery Agents",
        path: "agents",
        icon: Truck
    },

    {
        label: "Products",
        path: "products",
        icon: Package
    },

    {
        label: "Orders",
        path: "orders",
        icon: ShoppingBag
    },

    {
        label: "Coupons",
        path: "coupons",
        icon: BadgePercent
    },

    {
        label: "Notifications",
        path: "notifications",
        icon: Bell
    },

    {
        label: "Reports",
        path: "reports",
        icon: ChartNoAxesColumn
    },

    {
        label: "Settings",
        path: "settings",
        icon: Settings
    }

];


export default function AdminSidebar() {

    // Role-specific logout

    const logout = useLogout("ADMIN", "/admin/login");


    return (

        <>

            <aside className="
                w-64 shrink-0 bg-white
                border-r border-gray-200
                flex flex-col min-h-screen
                sticky top-0 h-screen overflow-y-auto
            ">

                {/* Logo */}

                <div className="px-6 py-8">

                    <h1 className="text-2xl font-bold text-[#066b35]">

                        EasyBuy

                    </h1>

                    <p className="text-sm text-gray-600 mt-1">

                        Marketplace Admin

                    </p>

                </div>


                {/* Navigation */}

                <div className="px-4 space-y-1">

                    {menuItems.map(item => (

                        <NavLink

                            key={item.path}

                            to={`/admin/${item.path}`}

                            end

                            className={({ isActive }) =>

                                `flex items-center gap-3
                                px-4 py-3 rounded-xl
                                text-sm font-medium
                                transition-colors ${

                                    isActive

                                        ? "bg-green-50 text-green-800"

                                        : "text-gray-600 hover:bg-gray-50"

                                }`

                            }

                        >

                            <item.icon size={20} />

                            {item.label}

                        </NavLink>

                    ))}

                </div>


                {/* Bottom section */}

                <div className="mt-auto p-4 space-y-4">

                    <NavLink

                        to="/admin/support"

                        className="
                            flex items-center justify-center
                            gap-2 bg-indigo-100
                            text-indigo-800 rounded-full
                            py-3 text-sm font-medium
                        "

                    >

                        <Headset size={18} />

                        Support Portal

                    </NavLink>


                    {/* Logout button */}

                    <button

                        type="button"

                        onClick={logout.openDialog}

                        disabled={logout.isLoading}

                        className="
                            flex items-center gap-3
                            text-gray-700 px-4 py-3
                            w-full hover:bg-red-50
                            hover:text-red-600 rounded-xl
                            transition-colors
                            disabled:opacity-50
                            disabled:cursor-not-allowed
                        "

                    >

                        <LogOut size={20} />

                        Logout

                    </button>

                </div>

            </aside>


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