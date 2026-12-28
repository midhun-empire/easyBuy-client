import { useUpdateStoreStatus } from "../hooks/useVendorProfile";

import type { VendorProfile } from "../types/vendor.types";

import { Button } from "@/components/ui/button";

interface Props {
  vendor: VendorProfile;
}

export default function StoreStatus({ vendor }: Props) {
  const mutation = useUpdateStoreStatus();

  const profileComplete = Boolean(
    vendor.storeName &&
    vendor.address &&
    vendor.operatingHours.some((hour) => !hour.isClosed),
  );

  return (
    <div className="rounded-xl border bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-semibold">Store Availability</h3>

          <p className="mt-1 text-sm text-gray-500">
            {vendor.isOpen
              ? "Your store is marked open"
              : "Your store is currently closed"}
          </p>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-sm ${
            vendor.isOpen
              ? "bg-green-100 text-green-700"
              : "bg-gray-100 text-gray-700"
          }`}
        >
          {vendor.isOpen ? "Open" : "Closed"}
        </span>

        <Button
          variant={vendor.isOpen ? "destructive" : "default"}
          disabled={mutation.isPending || (!vendor.isOpen && !profileComplete)}
          onClick={() => mutation.mutate(!vendor.isOpen)}
        >
          {mutation.isPending
            ? "Updating..."
            : vendor.isOpen
              ? "Close Store"
              : "Open Store"}
        </Button>
      </div>

      {!profileComplete && (
        <p className="mt-3 text-sm text-amber-600">
          Complete your store name, address and operating hours before opening.
        </p>
      )}
    </div>
  );
}
