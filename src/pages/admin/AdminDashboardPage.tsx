
import {
    CalendarDays,
    Download
} from "lucide-react";

import {
    useAppSelector
} from "../../app/store/hooks";

import StatCard from "../../features/admin/dashboard/components/StatCard";

import RevenueChart from "../../features/admin/dashboard/components/RevenueChart";

import OrderOverview from "../../features/admin/dashboard/components/OrderOverview";

import {
    dashboardStats
} from "../../features/admin/dashboard/data/dashboardData";
import { useAuth } from "../../features/auth/hooks/useAuth";


export default function AdminDashboardPage() {

   const { account } = useAuth("ADMIN");


    const today = new Date().toLocaleDateString(

        "en-IN",

        {
            day: "numeric",
            month: "long",
            year: "numeric"
        }

    );


    // Export dashboard statistics as CSV

    const exportReport = () => {

        const rows = [

            ["Metric", "Value", "Growth"],

            ...dashboardStats.map(item => [

                item.title,
                item.value,
                item.growth

            ])

        ];


        const csv = rows.map(row =>

            row.map(value =>

                `"${value.replace(/"/g, '""')}"`

            ).join(",")

        ).join("\n");


        const blob = new Blob(

            ["\uFEFF", csv],

            {
                type: "text/csv;charset=utf-8;"
            }

        );


        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;

        link.download = "easybuy-dashboard-demo.csv";

        document.body.appendChild(link);

        link.click();

        link.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1000);

    };


    return (

        <div className="space-y-10">

            {/* Welcome section */}

            <div className="flex flex-wrap items-end justify-between gap-5">

                <div>

                    <h1 className="text-3xl font-bold text-gray-900">

                        Welcome back, {account?.name || "Admin"} 👋

                    </h1>


                    <p className="text-gray-600 mt-2">

                        Here's what's happening on EasyBuy today.

                        <span className="text-green-700 ml-2">

                            {today}

                        </span>

                    </p>


                    <p className="text-xs text-gray-500 mt-2">

                        Dashboard preview — sample data

                    </p>

                </div>


                <div className="flex items-center gap-3">

                    <button
                        type="button"
                        disabled
                        className="flex items-center gap-2 px-5 py-3 rounded-full border border-gray-200 bg-white text-sm font-medium"
                    >

                        <CalendarDays size={17} />

                        This Month

                    </button>


                    <button
                        type="button"
                        onClick={exportReport}
                        className="flex items-center gap-2 px-5 py-3 rounded-full bg-[#056b2e] hover:bg-green-800 text-white text-sm font-medium"
                    >

                        <Download size={17} />

                        Export Report

                    </button>

                </div>

            </div>


            {/* Statistics cards */}

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

                {dashboardStats.map(item => (

                    <StatCard
                        key={item.title}
                        {...item}
                    />

                ))}

            </div>


            {/* Revenue analytics and order overview */}

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

                <div className="xl:col-span-2">

                    <RevenueChart />

                </div>


                <OrderOverview />

            </div>

        </div>

    );

}
