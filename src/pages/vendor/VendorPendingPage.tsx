import { Link } from "react-router-dom";

import {
    CheckCircle,
    Clock
} from "lucide-react";


export default function VendorPendingPage() {

    return (

        <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6">

            <section className="bg-white rounded-3xl border border-gray-200 shadow-sm p-10 max-w-md w-full text-center">

                <div className="w-20 h-20 rounded-full bg-green-100 text-green-700 flex items-center justify-center mx-auto">

                    <CheckCircle size={42} />

                </div>


                <h1 className="text-3xl font-bold mt-6">

                    Application submitted!

                </h1>


                <p className="text-gray-500 mt-4 leading-relaxed">

                    Your email has been verified.

                    Your vendor account is awaiting approval
                    from the EasyBuy administration team.

                </p>


                <div className="bg-amber-50 text-amber-700 rounded-xl p-4 mt-6 flex items-center justify-center gap-3">

                    <Clock size={20} />

                    Pending approval

                </div>


                <Link
                    to="/vendor/login"
                    className="block bg-[#05652f] text-white rounded-xl py-3.5 mt-7 font-semibold"
                >

                    Back to login

                </Link>

            </section>

        </main>

    );

}