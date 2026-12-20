import {
    Truck,
    Package,
    Clock,
    CheckCircle,
    Banknote,
    LogOut
} from "lucide-react";


import { useAuth } from "../../features/auth/hooks/useAuth";

import { useLogout } from "../../features/auth/hooks/useLogout";

import LogoutConfirmDialog from "../../components/common/LogoutConfirmDialog";



const stats = [

    {
        title: "Assigned Orders",
        icon: Package
    },

    {
        title: "Pending Deliveries",
        icon: Clock
    },

    {
        title: "Completed Deliveries",
        icon: CheckCircle
    },

    {
        title: "Total Earnings",
        icon: Banknote
    }

];



export default function DeliveryDashboardPage() {

    const { account } =
        useAuth("DELIVERY_AGENT");


    const logout = useLogout(

        "DELIVERY_AGENT",

        "/delivery/login"

    );



    return (

        <main className="min-h-screen bg-gray-50">


            {/* Header */}

            <header className="bg-white border-b px-5 sm:px-8 py-5 flex items-center justify-between">

                <div className="flex items-center gap-3 text-green-700">

                    <Truck size={28} />

                    <h1 className="text-xl font-bold">

                        EasyBuy Partner

                    </h1>

                </div>



                <button
                    type="button"
                    onClick={logout.openDialog}
                    disabled={logout.isLoading}
                    className="flex items-center gap-2 text-red-600 disabled:opacity-50"
                >

                    <LogOut size={20} />

                    Logout

                </button>

            </header>



            {/* Dashboard content */}

            <section className="max-w-7xl mx-auto p-5 sm:p-8">


                {/* Welcome section */}

                <h2 className="text-3xl font-bold text-gray-900">

                    Welcome back, {account?.name || "Partner"}!

                </h2>


                <p className="text-gray-500 mt-2">

                    Manage your assigned orders and deliveries.

                </p>



                {/* Statistics cards */}

                <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 mt-8">

                    {stats.map(item => (

                        <article
                            key={item.title}
                            className="bg-white border border-gray-200 rounded-2xl p-6"
                        >

                            <div className="w-12 h-12 rounded-xl bg-green-50 text-green-700 flex items-center justify-center">

                                <item.icon size={24} />

                            </div>


                            <p className="text-gray-500 mt-4">

                                {item.title}

                            </p>


                            <h3 className="text-3xl font-bold mt-2">

                                —

                            </h3>

                        </article>

                    ))}

                </div>



                {/* Assigned deliveries */}

                <div className="mt-8 bg-white border border-gray-200 rounded-2xl p-8">

                    <h3 className="text-xl font-bold">

                        Assigned Deliveries

                    </h3>


                    <p className="text-gray-500 mt-3">

                        Delivery management is under development.

                    </p>

                </div>

            </section>



            {/* Logout confirmation */}

            <LogoutConfirmDialog

                isOpen={logout.isOpen}

                isLoading={logout.isLoading}

                onClose={logout.closeDialog}

                onConfirm={logout.confirmLogout}

            />

        </main>

    );

}