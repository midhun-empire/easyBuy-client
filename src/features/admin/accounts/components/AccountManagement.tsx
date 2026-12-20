
import { useEffect, useState } from "react";

import {

    Search,

    RefreshCw,

    Store,

    Truck,

    Clock,

    CheckCircle2,

    XCircle,

    ChevronLeft,

    ChevronRight,

    LoaderCircle

} from "lucide-react";

import {

    useAdminAccounts,

    useApproveAccount,

    useRejectAccount

} from "../hooks/useAdminAccounts";

import type {

    ManagedRole,

    ManagedAccount,

    AccountStatus

} from "../types/adminAccount.types";

import AccountTable from "./AccountTable";

import AccountActionDialog from "./AccountActionDialog";

import AccountDetailsDialog from "./AccountDetailsDialog";


interface Props {

    role: ManagedRole;

}


export default function AccountManagement({
    role
}: Props) {

    const isVendor = role === "VENDOR";

    const title = isVendor

        ? "Vendor Management"

        : "Delivery Agent Management";


    const [search, setSearch] = useState("");

    const [debouncedSearch, setDebouncedSearch] =
        useState("");

    const [status, setStatus] =
        useState<AccountStatus | "">("");

    const [page, setPage] = useState(1);

    const [selectedAccount, setSelectedAccount] =
        useState<ManagedAccount | null>(null);

    const [action, setAction] =
        useState<"approve" | "reject" | null>(null);

    const [viewAccountId, setViewAccountId] =
        useState<string | null>(null);


    // Debounce search

    useEffect(() => {

        const timer = setTimeout(() => {

            setDebouncedSearch(search.trim());

            setPage(1);

        }, 400);

        return () => clearTimeout(timer);

    }, [search]);


    // Fetch account list

    const {

        data,

        isLoading,

        isError,

        isFetching,

        refetch

    } = useAdminAccounts({

        role,

        status: status || undefined,

        search: debouncedSearch || undefined,

        page,

        limit: 10

    });


    // Fetch account counts

    const totalQuery = useAdminAccounts({

        role,

        page: 1,

        limit: 1

    });


    const pendingQuery = useAdminAccounts({

        role,

        status: "PENDING_APPROVAL",

        page: 1,

        limit: 1

    });


    const activeQuery = useAdminAccounts({

        role,

        status: "ACTIVE",

        page: 1,

        limit: 1

    });


    const rejectedQuery = useAdminAccounts({

        role,

        status: "REJECTED",

        page: 1,

        limit: 1

    });


    const approveMutation = useApproveAccount();

    const rejectMutation = useRejectAccount();


    const isProcessing =

        approveMutation.isPending ||

        rejectMutation.isPending;


    const accounts = data?.accounts || [];

    const pagination = data?.pagination;


    // Adjust page after a filtered account disappears

    useEffect(() => {

        if (pagination) {

            const lastPage = Math.max(
                1,
                pagination.totalPages
            );

            if (page > lastPage) {

                setPage(lastPage);

            }

        }

    }, [pagination, page]);


    function openAction(

        account: ManagedAccount,

        selectedAction: "approve" | "reject"

    ) {

        setSelectedAccount(account);

        setAction(selectedAction);

    }


    function closeAction() {

        setSelectedAccount(null);

        setAction(null);

    }


    async function handleConfirm(reason: string) {

        if (!selectedAccount || !action || isProcessing) {

            return;

        }

        try {

            if (action === "approve") {

                await approveMutation.mutateAsync(
                    selectedAccount.id
                );

            } else {

                await rejectMutation.mutateAsync({

                    accountId: selectedAccount.id,

                    reason

                });

            }

            closeAction();

        } catch {

            // Error toast is handled by mutation hooks.
            // Keep dialog open so admin can retry.

        }

    }


    const stats = [

        {

            label: isVendor
                ? "Total Vendors"
                : "Total Agents",

            value: totalQuery.data?.pagination.total,

            icon: isVendor ? Store : Truck,

            style: "bg-blue-50 text-blue-700"

        },

        {

            label: "Pending Approval",

            value: pendingQuery.data?.pagination.total,

            icon: Clock,

            style: "bg-amber-50 text-amber-700"

        },

        {

            label: "Active Accounts",

            value: activeQuery.data?.pagination.total,

            icon: CheckCircle2,

            style: "bg-green-50 text-green-700"

        },

        {

            label: "Rejected Accounts",

            value: rejectedQuery.data?.pagination.total,

            icon: XCircle,

            style: "bg-red-50 text-red-700"

        }

    ];


    return (

        <section className="space-y-6">


            {/* Page heading */}

            <div className="flex flex-wrap items-center justify-between gap-4">

                <div>

                    <h1 className="text-3xl font-bold text-gray-900">

                        {title}

                    </h1>

                    <p className="mt-2 text-sm text-gray-500">

                        Manage, review and approve{" "}

                        {isVendor
                            ? "vendor"
                            : "delivery agent"} accounts.

                    </p>

                </div>


                <button

                    type="button"

                    disabled={isFetching}

                    onClick={() => {

                        void Promise.all([

                            refetch(),

                            totalQuery.refetch(),

                            pendingQuery.refetch(),

                            activeQuery.refetch(),

                            rejectedQuery.refetch()

                        ]);

                    }}

                    className="
                        flex items-center gap-2
                        rounded-xl border
                        bg-white px-4 py-3
                        text-sm font-medium
                        hover:bg-gray-50
                    "

                >

                    <RefreshCw

                        size={17}

                        className={
                            isFetching
                                ? "animate-spin"
                                : ""
                        }

                    />

                    Refresh

                </button>

            </div>


            {/* Statistics */}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

                {stats.map(stat => {

                    const Icon = stat.icon;

                    return (

                        <div

                            key={stat.label}

                            className="
                                rounded-2xl border
                                border-gray-100
                                bg-white p-5
                            "

                        >

                            <div className={`
                                mb-4 flex h-12 w-12
                                items-center justify-center
                                rounded-xl
                                ${stat.style}
                            `}>

                                <Icon size={23} />

                            </div>

                            <p className="text-sm text-gray-500">

                                {stat.label}

                            </p>

                            <h2 className="mt-2 text-3xl font-bold text-gray-900">

                                {stat.value?.toLocaleString("en-IN") ?? "—"}

                            </h2>

                        </div>

                    );

                })}

            </div>


            {/* Account management table */}

            <div className="
                overflow-hidden rounded-2xl
                border border-gray-100 bg-white
            ">

                {/* Filters */}

                <div className="
                    flex flex-wrap items-center
                    justify-between gap-4
                    border-b border-gray-100 p-5
                ">

                    <div className="relative w-full sm:max-w-sm">

                        <Search

                            size={18}

                            className="
                                absolute left-3 top-1/2
                                -translate-y-1/2
                                text-gray-400
                            "

                        />

                        <input

                            type="search"

                            aria-label="Search accounts"

                            value={search}

                            maxLength={100}

                            onChange={event =>
                                setSearch(event.target.value)
                            }

                            placeholder={
                                isVendor
                                    ? "Search vendors..."
                                    : "Search delivery agents..."
                            }

                            className="
                                w-full rounded-xl
                                border border-gray-200
                                py-3 pl-10 pr-4
                                text-sm outline-none
                                focus:border-green-600
                            "

                        />

                    </div>


                    <select

                        aria-label="Filter by account status"

                        value={status}

                        onChange={event => {

                            setStatus(
                                event.target.value as AccountStatus | ""
                            );

                            setPage(1);

                        }}

                        className="
                            rounded-xl border
                            border-gray-200 bg-white
                            px-4 py-3 text-sm
                            outline-none
                        "

                    >

                        <option value="">
                            All statuses
                        </option>

                        <option value="PENDING_APPROVAL">
                            Pending Approval
                        </option>

                        <option value="PENDING_VERIFICATION">
                            Pending Verification
                        </option>

                        <option value="ACTIVE">
                            Active
                        </option>

                        <option value="REJECTED">
                            Rejected
                        </option>

                        <option value="BLOCKED">
                            Blocked
                        </option>

                        <option value="DEACTIVATED">
                            Deactivated
                        </option>

                    </select>

                </div>


                {/* Loading state */}

                {isLoading ? (

                    <div className="flex justify-center py-24">

                        <LoaderCircle

                            size={32}

                            className="animate-spin text-green-700"

                        />

                    </div>

                ) : isError ? (

                    <div className="py-16 text-center">

                        <p className="text-red-600">

                            Unable to retrieve accounts.

                        </p>

                        <button

                            type="button"

                            onClick={() => void refetch()}

                            className="mt-3 text-sm font-semibold text-green-700"

                        >

                            Try again

                        </button>

                    </div>

                ) : (

                    <AccountTable

                        accounts={accounts}

                        onView={account =>
                            setViewAccountId(account.id)
                        }

                        onApprove={account =>
                            openAction(account, "approve")
                        }

                        onReject={account =>
                            openAction(account, "reject")
                        }

                    />

                )}


                {/* Pagination */}

                {pagination && !isError && (

                    <div className="
                        flex flex-wrap items-center
                        justify-between gap-3
                        border-t border-gray-100 p-5
                    ">

                        <p className="text-sm text-gray-500">

                            {pagination.total} accounts found

                        </p>


                        <div className="flex items-center gap-3">

                            <button

                                type="button"

                                aria-label="Previous page"

                                disabled={page === 1 || isFetching}

                                onClick={() =>
                                    setPage(previous => previous - 1)
                                }

                                className="
                                    rounded-lg border p-2
                                    disabled:opacity-40
                                "

                            >

                                <ChevronLeft size={18} />

                            </button>


                            <span className="text-sm font-medium">

                                Page {page} of{" "}

                                {Math.max(
                                    1,
                                    pagination.totalPages
                                )}

                            </span>


                            <button

                                type="button"

                                aria-label="Next page"

                                disabled={
                                    page >= pagination.totalPages ||
                                    isFetching
                                }

                                onClick={() =>
                                    setPage(previous => previous + 1)
                                }

                                className="
                                    rounded-lg border p-2
                                    disabled:opacity-40
                                "

                            >

                                <ChevronRight size={18} />

                            </button>

                        </div>

                    </div>

                )}

            </div>


            {/* Approval and rejection confirmation */}

            {selectedAccount && action && (

                <AccountActionDialog

                    key={`${selectedAccount.id}-${action}`}

                    account={selectedAccount}

                    action={action}

                    isLoading={isProcessing}

                    onClose={closeAction}

                    onConfirm={handleConfirm}

                />

            )}


            {/* Account details */}

            {viewAccountId && (

                <AccountDetailsDialog

                    accountId={viewAccountId}

                    onClose={() =>
                        setViewAccountId(null)
                    }

                />

            )}

        </section>

    );

}
