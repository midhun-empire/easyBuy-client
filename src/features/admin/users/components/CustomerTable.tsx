import { Eye, Ban, UserCheck } from "lucide-react";

import type { Customer } from "../types/adminCustomer.types";

import CustomerStatusBadge from "./CustomerStatusBadge";

interface Props {
  customers: Customer[];

  onView: (customer: Customer) => void;

  onAction: (customer: Customer) => void;
}

export default function CustomerTable({ customers, onView, onAction }: Props) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="border-b bg-gray-50 text-gray-500">
          <tr>
            <th className="p-4">Customer</th>

            <th className="p-4">Phone</th>

            <th className="p-4">Joined Date</th>

            <th className="p-4">Status</th>

            <th className="p-4">Actions</th>
          </tr>
        </thead>

        <tbody>
          {customers.length === 0 && (
            <tr>
              <td colSpan={5} className="p-12 text-center text-gray-500">
                No customers found
              </td>
            </tr>
          )}

          {customers.map((customer) => (
            <tr key={customer.accountId} className="border-b hover:bg-gray-50">
              <td className="p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 font-semibold text-green-700">
                    {customer.name.charAt(0).toUpperCase()}
                  </div>

                  <div>
                    <p className="font-medium">{customer.name}</p>

                    <p className="text-xs text-gray-500">{customer.email}</p>
                  </div>
                </div>
              </td>

              <td className="p-4">{customer.phone ?? "—"}</td>

              <td className="p-4">
                {new Date(customer.createdAt).toLocaleDateString("en-IN")}
              </td>

              <td className="p-4">
                <CustomerStatusBadge status={customer.status} />
              </td>

              <td className="p-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    title="View customer"
                    aria-label={`View ${customer.name}`}
                    onClick={() => onView(customer)}
                    className="rounded-lg border p-2 hover:bg-gray-100"
                  >
                    <Eye size={16} />
                  </button>

                  {customer.status === "ACTIVE" && (
                    <button
                      type="button"
                      onClick={() => onAction(customer)}
                      className="flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-red-600 hover:bg-red-50"
                    >
                      <Ban size={15} />
                      Block
                    </button>
                  )}

                  {customer.status === "BLOCKED" && (
                    <button
                      type="button"
                      onClick={() => onAction(customer)}
                      className="flex items-center gap-2 rounded-lg border border-green-200 px-3 py-2 text-green-600 hover:bg-green-50"
                    >
                      <UserCheck size={15} />
                      Unblock
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
