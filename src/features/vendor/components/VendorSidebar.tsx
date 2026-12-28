import { NavLink } from "react-router-dom";

import {
  Store,
  LayoutDashboard,
  Package,
  ShoppingBag,
  Settings,
  Bell,
  Headphones,
  LogOut,
} from "lucide-react";

import { useLogout } from "../../auth/hooks/useLogout";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

const menuItems = [
  {
    name: "Dashboard",
    path: "/vendor/dashboard",
    icon: LayoutDashboard,
  },

  {
    name: "Products",
    path: "/vendor/products",
    icon: Package,
  },

  {
    name: "Orders",
    path: "/vendor/orders",
    icon: ShoppingBag,
  },

  {
    name: "Store Profile",
    path: "/vendor/profile",
    icon: Settings,
  },

  {
    name: "Notifications",
    path: "/vendor/notifications",
    icon: Bell,
  },

  {
    name: "Support",
    path: "/vendor/support",
    icon: Headphones,
  },
];

export default function VendorSidebar() {
  const logout = useLogout("VENDOR", "/vendor/login");

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r bg-white">
      <div className="flex items-center gap-3 border-b p-6">
        <div className="rounded-xl bg-green-700 p-3 text-white">
          <Store size={22} />
        </div>

        <div>
          <h1 className="font-bold text-green-700">EasyBuy</h1>

          <p className="text-xs text-gray-500">Vendor Portal</p>
        </div>
      </div>

      <nav className="flex-1 space-y-2 p-4">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium ${
                isActive
                  ? "bg-green-50 text-green-700"
                  : "text-gray-600 hover:bg-gray-50"
              }`
            }
          >
            <item.icon size={19} />

            {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="border-t p-4">
        <button
          onClick={logout.openDialog}
          className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm text-red-600 hover:bg-red-50"
        >
          <LogOut size={19} />
          Logout
        </button>
      </div>

      <Dialog
        open={logout.isOpen}
        onOpenChange={(open) => {
          if (!open) logout.closeDialog();
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm logout</DialogTitle>

            <DialogDescription>
              Are you sure you want to log out?
            </DialogDescription>
          </DialogHeader>

          <DialogFooter>
            <Button
              variant="outline"
              disabled={logout.isLoading}
              onClick={logout.closeDialog}
            >
              Cancel
            </Button>

            <Button
              variant="destructive"
              disabled={logout.isLoading}
              onClick={logout.confirmLogout}
            >
              {logout.isLoading ? "Logging out..." : "Logout"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </aside>
  );
}
