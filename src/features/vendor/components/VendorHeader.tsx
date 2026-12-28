import { Store } from "lucide-react";

import { useVendorProfile } from "../hooks/useVendorProfile";

import { useAppSelector } from "../../../app/store/hooks";

export default function VendorHeader() {
  const account = useAppSelector((state) => state.auth.VENDOR.account);

  const { data: vendor } = useVendorProfile();

  return (
    <header className="flex items-center justify-between border-b bg-white px-6 py-4">
      <div>
        <h2 className="font-semibold">Vendor Workspace</h2>

        <p className="text-xs text-gray-500">Manage your EasyBuy store</p>
      </div>

      <div className="flex items-center gap-3">
        {vendor?.logo ? (
          <img
            src={vendor.logo}
            alt="Store logo"
            className="h-10 w-10 rounded-full object-cover"
          />
        ) : (
          <div className="rounded-full bg-green-100 p-3 text-green-700">
            <Store size={18} />
          </div>
        )}

        <div>
          <p className="text-sm font-medium">
            {vendor?.storeName || account?.name || "Vendor"}
          </p>

          <p className="text-xs text-gray-500">Store Owner</p>
        </div>
      </div>
    </header>
  );
}
