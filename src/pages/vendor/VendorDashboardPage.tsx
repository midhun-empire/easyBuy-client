import {
    Store,
    Package,
    ShoppingBag,
    Banknote,
    Boxes,
    LogOut
} from "lucide-react";

import { useAppSelector } from "../../app/store/hooks";

import { useLogout } from "../../features/auth/hooks/useLogout";

import LogoutConfirmDialog from "../../components/common/LogoutConfirmDialog";


const stats = [

    {
        title: "Total Products",
        icon: Package
    },

    {
        title: "Total Orders",
        icon: ShoppingBag
    },

    {
        title: "Total Revenue",
        icon: Banknote
    },

    {
        title: "Low Stock Products",
        icon: Boxes
    }

];


export default function VendorDashboardPage() {

    const account = useAppSelector(
        state => state.auth.account
    );

    const logout = useLogout("/vendor/login");


    return (

        <main className="min-h-screen bg-gray-50">

            <header className="bg-white border-b px-8 py-5 flex items-center justify-between">

                <div className="flex items-center gap-3 text-green-700">

                    <Store size={28} />

                    <h1 className="text-xl font-bold">

                        EasyBuy Vendor

                    </h1>

                </div>


                <button
                    type="button"
                    onClick={logout.openDialog}
                    className="flex items-center gap-2 text-red-600"
                >

                    <LogOut size={20} />

                    Logout

                </button>

            </header>


            <section className="max-w-7xl mx-auto p-8">

                <h2 className="text-3xl font-bold">

                    Welcome back, {account?.name}!

                </h2>


                <p className="text-gray-500 mt-2">

                    Manage your store and monitor your business.

                </p>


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

            </section>


            <LogoutConfirmDialog

                isOpen={logout.isOpen}

                isLoading={logout.isLoading}

                onClose={logout.closeDialog}

                onConfirm={logout.confirmLogout}

            />

        </main>

    );

}