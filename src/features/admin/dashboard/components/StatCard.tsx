import {
    TrendingUp,
    type LucideIcon
} from "lucide-react";


interface StatCardProps {

    title: string;

    value: string;

    growth: string;

    icon: LucideIcon;

    variant?: string;

}


export default function StatCard({

    title,
    value,
    growth,
    icon: Icon,
    variant = "default"

}: StatCardProps) {


    const cardStyle =

        variant === "success"

            ? "bg-[#056b2e] text-white border-green-700"

            : variant === "danger"

                ? "bg-[#fbd9d5] text-red-800 border-red-200"

                : "bg-white text-gray-900 border-gray-200";


    const iconStyle =

        variant === "success"

            ? "bg-white/15 text-white"

            : variant === "danger"

                ? "bg-red-200 text-red-700"

                : "bg-green-50 text-green-700";


    const badgeStyle =

        variant === "success"

            ? "bg-white/15 text-white"

            : variant === "danger"

                ? "bg-red-200 text-red-700"

                : "bg-green-50 text-green-700";


    return (

        <article className={`rounded-[32px] border p-6 min-h-40 shadow-sm ${cardStyle}`}>

            <div className="flex items-center justify-between gap-2">

                <div className={`w-11 h-11 rounded-full flex items-center justify-center ${iconStyle}`}>

                    <Icon size={22} />

                </div>


                <span className={`rounded-full px-3 py-2 text-xs flex items-center gap-1 ${badgeStyle}`}>

                    {growth.startsWith("+") && (

                        <TrendingUp size={13} />

                    )}

                    {growth}

                </span>

            </div>


            <div className="mt-5">

                <p className="text-sm font-medium opacity-85">

                    {title}

                </p>

                <h2 className="text-3xl font-bold mt-1 tracking-tight">

                    {value}

                </h2>

            </div>

        </article>

    );

}