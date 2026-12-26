import { Users, UserCheck, UserX } from "lucide-react";

import { useCustomerStatistics } from "../hooks/useAdminCustomers";

export default function CustomerStats() {
  const { data, isPending, isError } = useCustomerStatistics();

  const stats = [
    {
      label: "Total Users",
      value: data?.total,
      icon: Users,
      color: "bg-blue-100 text-blue-600",
    },
    {
      label: "Active Users",
      value: data?.active,
      icon: UserCheck,
      color: "bg-green-100 text-green-600",
    },
    {
      label: "Blocked Users",
      value: data?.blocked,
      icon: UserX,
      color: "bg-red-100 text-red-600",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {stats.map((stat) => (
        <div key={stat.label} className="rounded-xl border bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">{stat.label}</p>

              <h2 className="mt-2 text-3xl font-semibold">
                {isPending || isError ? "—" : (stat.value ?? "—")}
              </h2>
            </div>

            <div className={`rounded-xl p-3 ${stat.color}`}>
              <stat.icon size={24} />
            </div>
          </div>
        </div>
      ))}

      {isError && (
        <p className="text-sm text-red-600">
          Unable to load customer statistics.
        </p>
      )}
    </div>
  );
}
