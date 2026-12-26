import { Search } from "lucide-react";

import type { CustomerStatus } from "../types/adminCustomer.types";

interface Props {
  search: string;

  status: CustomerStatus | "ALL";

  onSearchChange: (value: string) => void;

  onStatusChange: (value: CustomerStatus | "ALL") => void;
}

export default function CustomerFilters({
  search,
  status,
  onSearchChange,
  onStatusChange,
}: Props) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <div className="relative flex-1">
        <Search size={18} className="absolute left-3 top-3 text-gray-400" />

        <input
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search name, email or phone..."
          aria-label="Search customers"
          className="w-full rounded-lg border py-2.5 pl-10 pr-4 outline-none focus:border-green-500"
        />
      </div>

      <select
        value={status}
        aria-label="Filter by account status"
        onChange={(event) =>
          onStatusChange(event.target.value as CustomerStatus | "ALL")
        }
        className="rounded-lg border bg-white px-4 py-2.5"
      >
        <option value="ALL">All Status</option>

        <option value="ACTIVE">Active</option>

        <option value="BLOCKED">Blocked</option>

        <option value="PENDING_VERIFICATION">Pending Verification</option>

        <option value="PENDING_APPROVAL">Pending Approval</option>

        <option value="REJECTED">Rejected</option>

        <option value="DEACTIVATED">Deactivated</option>
      </select>
    </div>
  );
}
