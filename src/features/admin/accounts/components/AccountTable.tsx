
import {

    Eye,

    Check,

    X,

    UserRound,

    Store,

    Truck

} from "lucide-react";

import type {
    ManagedAccount
} from "../types/adminAccount.types";

import AccountStatusBadge from "./AccountStatusBadge";


interface AccountTableProps {

    accounts: ManagedAccount[];

    onView: (account: ManagedAccount) => void;

    onApprove: (account: ManagedAccount) => void;

    onReject: (account: ManagedAccount) => void;

}


export default function AccountTable({

    accounts,

    onView,

    onApprove,

    onReject

}: AccountTableProps) {

    if (accounts.length === 0) {

        return (

            <div className="py-20 text-center">

                <UserRound
                    size={48}
                    className="mx-auto mb-4 text-gray-300"
                />

                <h3 className="font-semibold text-gray-800">

                    No accounts found

                </h3>

                <p className="mt-2 text-sm text-gray-500">

                    Try changing your search or filters.

                </p>

            </div>

        );

    }


    return (

        <div className="overflow-x-auto">

            <table className="w-full text-left text-sm">

                <thead className="border-b bg-gray-50 text-gray-500">

                    <tr>

                        <th className="px-5 py-4 font-medium">
                            Account
                        </th>

                        <th className="px-5 py-4 font-medium">
                            Phone
                        </th>

                        <th className="px-5 py-4 font-medium">
                            Registered Date
                        </th>

                        <th className="px-5 py-4 font-medium">
                            Email Verification
                        </th>

                        <th className="px-5 py-4 font-medium">
                            Status
                        </th>

                        <th className="px-5 py-4 font-medium">
                            Actions
                        </th>

                    </tr>

                </thead>


                <tbody className="divide-y divide-gray-100">

                    {accounts.map(account => {

                        const AccountIcon =
                            account.role === "VENDOR"
                                ? Store
                                : Truck;

                        return (

                            <tr
                                key={account.id}
                                className="hover:bg-gray-50"
                            >

                                <td className="px-5 py-5">

                                    <div className="flex items-center gap-3">

                                        <div className="
                                            flex h-11 w-11
                                            shrink-0
                                            items-center
                                            justify-center
                                            rounded-xl
                                            bg-green-50
                                            text-green-700
                                        ">

                                            <AccountIcon size={20} />

                                        </div>

                                        <div>

                                            <p className="font-semibold text-gray-900">

                                                {account.name}

                                            </p>

                                            <p className="text-xs text-gray-500">

                                                {account.email}

                                            </p>

                                        </div>

                                    </div>

                                </td>


                                <td className="px-5 py-5 whitespace-nowrap">

                                    {account.phone || "—"}

                                </td>


                                <td className="px-5 py-5 whitespace-nowrap">

                                    {new Date(
                                        account.createdAt
                                    ).toLocaleDateString("en-IN")}

                                </td>


                                <td className="px-5 py-5">

                                    <span className={
                                        account.isEmailVerified
                                            ? "text-green-700"
                                            : "text-amber-600"
                                    }>

                                        {account.isEmailVerified
                                            ? "Verified"
                                            : "Not verified"}

                                    </span>

                                </td>


                                <td className="px-5 py-5">

                                    <AccountStatusBadge
                                        status={account.status}
                                    />

                                </td>


                                <td className="px-5 py-5">

                                    <div className="flex items-center gap-2">

                                        <button

                                            type="button"

                                            title="View details"

                                            aria-label="View account details"

                                            onClick={() =>
                                                onView(account)
                                            }

                                            className="
                                                rounded-lg border
                                                p-2 text-gray-600
                                                hover:bg-gray-100
                                            "

                                        >

                                            <Eye size={17} />

                                        </button>


                                        {account.status ===
                                            "PENDING_APPROVAL" && (

                                            <>

                                                <button

                                                    type="button"

                                                    title="Approve account"

                                                    aria-label="Approve account"

                                                    disabled={!account.isEmailVerified}

                                                    onClick={() =>
                                                        onApprove(account)
                                                    }

                                                    className="
                                                        rounded-lg
                                                        bg-green-100
                                                        p-2 text-green-700
                                                        hover:bg-green-200
                                                        disabled:opacity-40
                                                    "

                                                >

                                                    <Check size={17} />

                                                </button>


                                                <button

                                                    type="button"

                                                    title="Reject account"

                                                    aria-label="Reject account"

                                                    onClick={() =>
                                                        onReject(account)
                                                    }

                                                    className="
                                                        rounded-lg
                                                        bg-red-100
                                                        p-2 text-red-700
                                                        hover:bg-red-200
                                                    "

                                                >

                                                    <X size={17} />

                                                </button>

                                            </>

                                        )}

                                    </div>

                                </td>

                            </tr>

                        );

                    })}

                </tbody>

            </table>

        </div>

    );

}
