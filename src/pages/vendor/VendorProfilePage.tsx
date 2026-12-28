import { useVendorProfile } from "../../features/vendor/hooks/useVendorProfile";

import StoreLogo from "../../features/vendor/components/StoreLogo";

import StoreStatus from "../../features/vendor/components/StoreStatus";

import VendorProfileForm from "../../features/vendor/components/VendorProfileForm";

import StoreAddressForm from "../../features/vendor/components/StoreAddressForm";

import OperatingHoursForm from "../../features/vendor/components/OperatingHoursForm";

export default function VendorProfilePage() {
  const {
    data: vendor,

    isPending,

    isError,

    refetch,
  } = useVendorProfile();

  if (isPending) {
    return (
      <div className="space-y-5">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="h-40 animate-pulse rounded-xl bg-gray-200"
          />
        ))}
      </div>
    );
  }

  if (isError || !vendor) {
    return (
      <div className="space-y-4 rounded-xl border bg-white p-8">
        <p className="text-red-600">Unable to load vendor profile</p>

        <button
          onClick={() => refetch()}
          className="rounded-lg border px-4 py-2"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Store Profile</h1>

        <p className="mt-1 text-sm text-gray-500">
          Manage your business information and availability.
        </p>
      </div>

      <StoreStatus vendor={vendor} />

      <StoreLogo key={`logo-${vendor.accountId}`} logo={vendor.logo} />

      <VendorProfileForm key={`profile-${vendor.accountId}`} vendor={vendor} />

      <StoreAddressForm
        key={`address-${vendor.accountId}`}
        address={vendor.address}
      />

      <OperatingHoursForm
        key={`hours-${vendor.accountId}`}
        operatingHours={vendor.operatingHours}
      />
    </div>
  );
}
