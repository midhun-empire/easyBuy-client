import {
    orderOverview
} from "../data/dashboardData";


export default function OrderOverview() {

    const total = orderOverview.reduce(

        (sum, item) => sum + item.count,

        0

    );


    return (

        <section className="bg-white border border-gray-200 rounded-[32px] p-6 shadow-sm">

            <h2 className="text-2xl font-bold text-gray-900 mb-7">

                Order Overview

            </h2>


            <div className="space-y-6">

                {orderOverview.map(item => (

                    <div key={item.label}>

                        <div className="flex items-center justify-between gap-2 mb-2">

                            <span className="text-sm font-medium text-gray-600">

                                {item.label}

                            </span>


                            <span className="text-sm font-semibold text-gray-900">

                                {item.count.toLocaleString("en-IN")} Orders

                            </span>

                        </div>


                        <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">

                            <div

                                className="h-full rounded-full transition-all"

                                style={{

                                    backgroundColor: item.color,

                                    width: `${(item.count / total) * 100}%`

                                }}

                            />

                        </div>

                    </div>

                ))}

            </div>

        </section>

    );

}