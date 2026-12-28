import { Outlet } from "react-router-dom";

import VendorSidebar from "../../features/vendor/components/VendorSidebar";

import VendorHeader from "../../features/vendor/components/VendorHeader";

export default function VendorLayout() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <VendorSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <VendorHeader />

        <main className="flex-1 overflow-x-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
