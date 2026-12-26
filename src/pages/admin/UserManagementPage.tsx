import { useEffect, useState } from "react";

import { ChevronLeft, ChevronRight, RefreshCw } from "lucide-react";

import { useAdminCustomers } from "../../features/admin/users/hooks/useAdminCustomers";

import type { Customer,CustomerStatus } from "../../features/admin/users/types/adminCustomer.types";

import CustomerStats from "../../features/admin/users/components/CustomerStats";

import CustomerFilters from "../../features/admin/users/components/CustomerFilters";

import CustomerTable from "../../features/admin/users/components/CustomerTable";

import CustomerDetailsDialog from "../../features/admin/users/components/CustomerDetailsDialog";

import CustomerActionDialog from "../../features/admin/users/components/CustomerActionDialog";

export default function UserManagementPage() {
  const [search, setSearch] = useState("");

  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [status, setStatus] = useState<CustomerStatus | "ALL">("ALL");

  const [page, setPage] = useState(1);

  const [selectedAccountId, setSelectedAccountId] = useState<string | null>(
    null,
  );

  const [actionCustomer, setActionCustomer] = useState<Customer | null>(null);

  const limit = 10;

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 400);

    return () => clearTimeout(timeout);
  }, [search]);

  const { data, isPending, isError, isFetching, isPlaceholderData, refetch } =
    useAdminCustomers({
      page,

      limit,

      search: debouncedSearch || undefined,

      status: status === "ALL" ? undefined : status,
    });

  const customers = data?.customers ?? [];

  const pagination = data?.pagination;

  const totalPages = Math.max(pagination?.totalPages ?? 1, 1);

  useEffect(() => {
    if (!isPlaceholderData && pagination && page > totalPages) {
      setPage(totalPages);
    }
  }, [pagination, totalPages, page, isPlaceholderData]);

  function handleSearch(value: string) {
    setSearch(value);

    setPage(1);
  }

  function handleStatusChange(value: CustomerStatus | "ALL") {
    setStatus(value);

    setPage(1);
  }

  return (
    <div className="space-y-6 p-4 lg:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            User Management
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            View and manage registered EasyBuy customers.
          </p>
        </div>

        <button
          disabled={isFetching}
          onClick={() => refetch()}
          className="flex items-center gap-2 rounded-lg border bg-white px-4 py-2 text-sm"
        >
          <RefreshCw size={16} className={isFetching ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      <CustomerStats />

      <div className="rounded-xl border bg-white">
        <div className="border-b p-5">
          <CustomerFilters
            search={search}
            status={status}
            onSearchChange={handleSearch}
            onStatusChange={handleStatusChange}
          />
        </div>

        {isPending ? (
          <div className="p-12 text-center text-gray-500">
            Loading customers...
          </div>
        ) : isError ? (
          <div className="space-y-4 p-12 text-center">
            <p className="text-red-600">Failed to load customers.</p>

            <button
              onClick={() => refetch()}
              className="rounded-lg border px-4 py-2"
            >
              Try Again
            </button>
          </div>
        ) : (
          <CustomerTable
            customers={customers}
            onView={(customer) => setSelectedAccountId(customer.accountId)}
            onAction={setActionCustomer}
          />
        )}

        {pagination && !isError && (
          <div className="flex flex-wrap items-center justify-between gap-3 p-5">
            <p className="text-sm text-gray-500">
              Showing{" "}
              {pagination.total === 0
                ? 0
                : (pagination.page - 1) * pagination.limit + 1}
              –{Math.min(pagination.page * pagination.limit, pagination.total)}{" "}
              of {pagination.total} customers
            </p>

            <div className="flex items-center gap-3">
              <button
                aria-label="Previous page"
                disabled={page <= 1 || isFetching}
                onClick={() => setPage((previous) => Math.max(previous - 1, 1))}
                className="rounded-lg border p-2 disabled:opacity-40"
              >
                <ChevronLeft size={18} />
              </button>

              <span className="text-sm">
                Page {page} of {totalPages}
              </span>

              <button
                aria-label="Next page"
                disabled={page >= totalPages || isFetching}
                onClick={() =>
                  setPage((previous) => Math.min(previous + 1, totalPages))
                }
                className="rounded-lg border p-2 disabled:opacity-40"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}
      </div>

      {selectedAccountId && (
        <CustomerDetailsDialog
          accountId={selectedAccountId}
          onClose={() => setSelectedAccountId(null)}
        />
      )}

      {actionCustomer && (
        <CustomerActionDialog
          key={actionCustomer.accountId}
          customer={actionCustomer}
          onClose={() => setActionCustomer(null)}
        />
      )}
    </div>
  );
}
