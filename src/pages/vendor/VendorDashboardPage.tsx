import { Link } from "react-router-dom";

import {
  Package,
  ShoppingBag,
  IndianRupee,
  Store,
  CheckCircle2,
  Circle,
} from "lucide-react";

import { useVendorProfile } from "../../features/vendor/hooks/useVendorProfile";

import StoreStatus from "../../features/vendor/components/StoreStatus";

export default function VendorDashboardPage() {
  const {
    data: vendor,

    isPending,

    refetch,
  } = useVendorProfile();

  if (isPending) {
    return <p className="p-8 text-gray-500">Loading vendor dashboard...</p>;
  }

  if ( !vendor) {
    return (
      <div className="space-y-4 rounded-xl border bg-white p-8">
        <h2 className="font-semibold">Unable to load vendor profile</h2>

        <p className="text-sm text-gray-500">
          Your vendor profile may not have been synchronized yet.
        </p>

        <button
          onClick={() => refetch()}
          className="rounded-lg border px-4 py-2"
        >
          Retry
        </button>
      </div>
    );
  }

  const stats = [
    {
      name: "Total Products",
      icon: Package,
    },

    {
      name: "Total Orders",
      icon: ShoppingBag,
    },

    {
      name: "Total Revenue",
      icon: IndianRupee,
    },
  ];

  const setupSteps = [
    {
      name: "Store name",
      completed: Boolean(vendor.storeName),
    },

    {
      name: "Store logo",
      completed: Boolean(vendor.logo),
    },

    {
      name: "Store address",
      completed: Boolean(vendor.address),
    },

    {
      name: "Operating hours",
      completed: vendor.operatingHours.length === 7,
    },
  ];

  const completed = setupSteps.filter((step) => step.completed).length;
  const isProfileComplete = setupSteps.every(step => step.completed);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-green-800 p-7 text-white">
        <Store size={32} />

        <h1 className="mt-4 text-2xl font-semibold">
          Welcome, {vendor.ownerName}
        </h1>

        <p className="mt-2 text-green-100">
          Manage your store and grow your business with EasyBuy.
        </p>
      </div>

      <StoreStatus vendor={vendor} />

      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.name} className="rounded-xl border bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">{stat.name}</p>

              <stat.icon size={22} className="text-green-700" />
            </div>

            <h2 className="mt-4 text-3xl font-semibold">—</h2>

            <p className="mt-2 text-xs text-gray-400">
              Service not connected yet
            </p>
          </div>
        ))}
      </div>

      {!isProfileComplete && (

      <div className="rounded-xl border bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">Complete Your Store Profile</h2>

          <span className="text-sm text-gray-500">
            {completed}/{setupSteps.length}
          </span>
        </div>

        <div className="mt-4 h-2 overflow-hidden rounded-full bg-gray-100">
          <div
            className="h-full bg-green-600"
            style={{
              width: `${(completed / setupSteps.length) * 100}%`,
            }}
          />
        </div>

        <div className="my-5 space-y-4">
          {setupSteps.map((step) => (
            <div key={step.name} className="flex items-center gap-3 text-sm">
              {step.completed ? (
                <CheckCircle2 size={20} className="text-green-600" />
              ) : (
                <Circle size={20} className="text-gray-400" />
              )}

              {step.name}
            </div>
          ))}
        </div>

        <Link
          to="/vendor/profile"
          className="inline-flex rounded-lg bg-green-700 px-4 py-2 text-sm text-white"
        >
          Manage Store Profile
        </Link>
      </div>
      )}
    </div>
  );
}
