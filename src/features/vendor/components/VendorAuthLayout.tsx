
import type { ReactNode } from "react";

import {
    ShoppingBasket,
    Store,
    PackageCheck,
    TrendingUp,
    Truck
} from "lucide-react";


interface VendorAuthLayoutProps {
    children: ReactNode;
}


export default function VendorAuthLayout({
    children
}: VendorAuthLayoutProps) {

    return (

        <main className="min-h-screen grid lg:grid-cols-2 bg-white">

            {/* Left branding section */}

            <section className="hidden lg:flex flex-col justify-between bg-[#05652f] text-white p-14">

                <div>

                    <div className="flex items-center gap-3">

                        <ShoppingBasket size={36} />

                        <h1 className="text-4xl font-bold">
                            EasyBuy
                        </h1>

                    </div>

                    <p className="text-green-100 mt-2">
                        Vendor Partner Portal
                    </p>

                </div>


                <div className="py-12">

                    <Store
                        size={100}
                        strokeWidth={1}
                        className="text-green-200 mb-8"
                    />

                    <h2 className="text-5xl font-bold leading-tight">

                        Grow your business with EasyBuy.

                    </h2>

                    <p className="text-green-100 mt-5 text-lg">

                        Reach more customers, manage your
                        products and grow your sales with
                        our marketplace.

                    </p>


                    <div className="space-y-5 mt-10">

                        <div className="flex items-center gap-4">

                            <PackageCheck size={24} />

                            <span>
                                Manage products and inventory
                            </span>

                        </div>

                        <div className="flex items-center gap-4">

                            <TrendingUp size={24} />

                            <span>
                                Track sales and business performance
                            </span>

                        </div>

                        <div className="flex items-center gap-4">

                            <Truck size={24} />

                            <span>
                                Easy order fulfilment
                            </span>

                        </div>

                    </div>

                </div>


                <p className="text-sm text-green-200">

                    EasyBuy Vendor Partner Program

                </p>

            </section>


            {/* Authentication content */}

            <section className="flex items-center justify-center px-6 py-10">

                <div className="w-full max-w-md">

                    {children}

                </div>

            </section>

        </main>

    );

}
