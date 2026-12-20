import type { ReactNode } from "react";

import {
    ShoppingBag,
    Check,
    ShieldCheck
} from "lucide-react";

import { Link } from "react-router-dom";


interface DeliveryAuthLayoutProps {

    children: ReactNode;

}


const benefits = [

    "Receive Assigned Orders",

    "Pick Products from Stores",

    "Deliver to Customers",

    "Track Earnings"

];


export default function DeliveryAuthLayout({
    children
}: DeliveryAuthLayoutProps) {

    return (

        <main className="min-h-screen grid lg:grid-cols-2">


            {/* Left promotional section */}

            <section className="hidden lg:flex flex-col bg-[#ecfdf3] px-12 xl:px-20 pt-14">


                {/* Logo */}

                <Link
                    to="/"
                    className="flex items-center gap-3"
                >

                    <div className="w-12 h-12 rounded-xl bg-green-500 text-white flex items-center justify-center shadow-md">

                        <ShoppingBag size={25} />

                    </div>

                    <span className="text-2xl font-bold text-gray-900">

                        EasyBuy

                    </span>

                </Link>


                {/* Heading */}

                <div className="mt-12">

                    <h1 className="text-5xl font-extrabold leading-tight text-gray-900">

                        Deliver Smarter with

                        <span className="block text-green-500">

                            EasyBuy

                        </span>

                    </h1>


                    <p className="text-lg text-gray-600 leading-relaxed mt-6 max-w-lg">

                        Manage assigned orders, pick products
                        from stores, and deliver seamlessly
                        to customers.

                    </p>

                </div>


                {/* Benefits */}

                <div className="space-y-5 mt-10">

                    {benefits.map(benefit => (

                        <div
                            key={benefit}
                            className="flex items-center gap-3"
                        >

                            <div className="w-7 h-7 rounded-full bg-green-100 text-green-600 flex items-center justify-center">

                                <Check size={17} />

                            </div>


                            <span className="text-gray-700 font-medium">

                                {benefit}

                            </span>

                        </div>

                    ))}

                </div>


                {/* Delivery illustration */}

                <div className="mt-auto pt-10 pb-6">

                    <img
                        src="/images/delivery-partner.webp"
                        alt="EasyBuy delivery partner"
                        className="w-full max-w-lg mx-auto object-contain"
                    />

                </div>

            </section>



            {/* Right authentication section */}

            <section className="bg-[#f6f7f9] flex flex-col items-center justify-center px-5 py-12">


                {/* Mobile logo */}

                <Link
                    to="/"
                    className="lg:hidden flex items-center gap-2 text-green-600 mb-8"
                >

                    <ShoppingBag size={28} />

                    <span className="text-2xl font-bold">

                        EasyBuy

                    </span>

                </Link>


                {/* Authentication content */}

                <div className="w-full max-w-lg">

                    {children}

                </div>



                {/* Approval notice */}

                <div className="w-full max-w-lg mt-8 bg-green-50 border border-green-100 rounded-2xl p-5 flex items-start gap-4">

                    <div className="w-11 h-11 shrink-0 rounded-xl bg-green-100 text-green-600 flex items-center justify-center">

                        <ShieldCheck size={24} />

                    </div>


                    <div>

                        <h3 className="font-bold text-gray-900">

                            Approval Required

                        </h3>

                        <p className="text-sm text-gray-600 mt-1">

                            Only admin-approved fulfillment
                            partners can access the EasyBuy
                            partner portal.

                        </p>

                    </div>

                </div>



                {/* Footer */}

                <div className="flex items-center gap-2 mt-10 text-gray-400 text-xs tracking-wider">

                    <ShieldCheck size={15} />

                    SECURE PARTNER ACCESS PROTECTED BY EASYBUY

                </div>

            </section>

        </main>

    );

}