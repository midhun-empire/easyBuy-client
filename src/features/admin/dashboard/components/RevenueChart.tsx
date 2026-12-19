import { useState } from "react";

import {
    BarChart,
    Bar,
    XAxis,
    Tooltip,
    ResponsiveContainer,
    Cell
} from "recharts";

import {
    weeklyAnalytics
} from "../data/dashboardData";


const colors = [

    "#e3f0e8",
    "#c8e0d1",
    "#d5e8dc",
    "#99c6ad",
    "#b9d8c6",
    "#7fb79a",
    "#aed0bd"

];


export default function RevenueChart() {

    const [mode, setMode] =
        useState<"revenue" | "orders">("revenue");


    return (

        <section className="bg-white border border-gray-200 rounded-[32px] p-6 shadow-sm">

            <div className="flex flex-wrap items-start justify-between gap-4 mb-8">

                <div>

                    <h2 className="text-2xl font-bold text-gray-900">

                        {mode === "revenue"
                            ? "Revenue Analytics"
                            : "Order Analytics"
                        }

                    </h2>


                    <p className="text-sm text-gray-500 mt-1">

                        Weekly {mode} trends across all regions

                    </p>

                </div>


                <div className="flex bg-gray-100 rounded-full p-1">

                    <button
                        type="button"
                        onClick={() => setMode("revenue")}
                        className={`px-4 py-2 rounded-full text-sm font-medium ${
                            mode === "revenue"
                                ? "bg-white text-green-700 shadow-sm"
                                : "text-gray-600"
                        }`}
                    >

                        Revenue

                    </button>


                    <button
                        type="button"
                        onClick={() => setMode("orders")}
                        className={`px-4 py-2 rounded-full text-sm font-medium ${
                            mode === "orders"
                                ? "bg-white text-green-700 shadow-sm"
                                : "text-gray-600"
                        }`}
                    >

                        Orders

                    </button>

                </div>

            </div>


            <div className="h-72 w-full">

                <ResponsiveContainer width="100%" height="100%">

                    <BarChart
                        data={weeklyAnalytics}
                        barCategoryGap="15%"
                    >

                        <XAxis
                            dataKey="day"
                            axisLine={false}
                            tickLine={false}
                            tickMargin={16}
                            tick={{ fontSize: 12 }}
                        />


                        <Tooltip

                            cursor={{ fill: "#f0fdf4" }}

                            formatter={(value) =>

                                mode === "revenue"

                                    ? `₹${Number(value).toLocaleString("en-IN")}`

                                    : `${value} orders`

                            }

                        />


                        <Bar
                            dataKey={mode}
                            radius={[28, 28, 0, 0]}
                            maxBarSize={75}
                        >

                            {weeklyAnalytics.map((item, index) => (

                                <Cell
                                    key={item.day}
                                    fill={colors[index]}
                                />

                            ))}

                        </Bar>

                    </BarChart>

                </ResponsiveContainer>

            </div>

        </section>

    );

}