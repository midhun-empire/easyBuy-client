import type { CustomerStatus } from "../types/adminCustomer.types";

interface Props {
  status: CustomerStatus;
}

export default function CustomerStatusBadge({ status }: Props) {
  const styles: Record<CustomerStatus, string> = {
    ACTIVE: "bg-green-100 text-green-700",

    BLOCKED: "bg-red-100 text-red-700",

    PENDING_VERIFICATION: "bg-yellow-100 text-yellow-700",

    PENDING_APPROVAL: "bg-orange-100 text-orange-700",

    REJECTED: "bg-red-100 text-red-700",

    DEACTIVATED: "bg-gray-100 text-gray-700",
  };

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
        styles[status] ?? "bg-gray-100 text-gray-700"
      }`}
    >
      {status.replaceAll("_", " ")}
    </span>
  );
}
