import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { useCustomerDetails } from "../hooks/useAdminCustomers";

import CustomerStatusBadge from "./CustomerStatusBadge";

interface Props {
  accountId: string | null;

  onClose: () => void;
}

export default function CustomerDetailsDialog({ accountId, onClose }: Props) {
  const {
    data: customer,
    isPending,
    isError,
    refetch,
  } = useCustomerDetails(accountId);

  return (
    <Dialog
      open={Boolean(accountId)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Customer Details</DialogTitle>

          <DialogDescription>
            View account and profile information.
          </DialogDescription>
        </DialogHeader>

        {isPending && (
          <p className="py-8 text-center text-gray-500">Loading customer...</p>
        )}

        {isError && (
          <div className="space-y-3">
            <p className="text-red-600">Unable to load customer details.</p>

            <button
              onClick={() => refetch()}
              className="rounded-lg border px-4 py-2"
            >
              Retry
            </button>
          </div>
        )}

        {customer && (
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              {customer.profile?.profileImage ? (
                <img
                  src={customer.profile.profileImage}
                  alt="Customer profile"
                  className="h-20 w-20 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-2xl font-semibold text-green-700">
                  {customer.name.charAt(0).toUpperCase()}
                </div>
              )}

              <div>
                <h2 className="text-xl font-semibold">
                  {customer.profile?.name ?? customer.name}
                </h2>

                <CustomerStatusBadge status={customer.status} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  label: "Email",
                  value: customer.email,
                },
                {
                  label: "Phone",
                  value: customer.phone,
                },
                {
                  label: "Gender",
                  value: customer.profile?.gender,
                },
                {
                  label: "Date of Birth",
                  value: customer.profile?.dateOfBirth
                    ? new Date(customer.profile.dateOfBirth).toLocaleDateString(
                        "en-IN",
                        { timeZone: "UTC" },
                      )
                    : null,
                },
                {
                  label: "Email Verified",
                  value: customer.isEmailVerified ? "Yes" : "No",
                },
                {
                  label: "Joined Date",
                  value: new Date(customer.createdAt).toLocaleDateString(
                    "en-IN",
                  ),
                },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-xs text-gray-500">{item.label}</p>

                  <p className="mt-1 break-words text-sm font-medium">
                    {item.value ?? "Not provided"}
                  </p>
                </div>
              ))}
            </div>

            {!customer.profile && (
              <p className="text-sm text-gray-500">
                Customer profile has not been created.
              </p>
            )}

            {customer.status === "BLOCKED" && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-4">
                <h3 className="font-medium text-red-700">Blocked Account</h3>

                <p className="mt-2 text-sm text-red-600">
                  {customer.blockReason ?? "No reason provided"}
                </p>

                {customer.blockedAt && (
                  <p className="mt-2 text-xs text-gray-500">
                    Blocked on:{" "}
                    {new Date(customer.blockedAt).toLocaleString("en-IN")}
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
