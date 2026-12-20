
import { useEffect, useRef } from "react";

import { X, LoaderCircle } from "lucide-react";

import {
    useAdminAccount
} from "../hooks/useAdminAccounts";

import AccountStatusBadge from "./AccountStatusBadge";


interface Props {

    accountId: string;

    onClose: () => void;

}


export default function AccountDetailsDialog({

    accountId,

    onClose

}: Props) {

    const dialogRef =
        useRef<HTMLDialogElement>(null);

    const {

        data: account,

        isLoading,

        isError

    } = useAdminAccount(accountId);


    useEffect(() => {

        const dialog = dialogRef.current;

        dialog?.showModal();

        return () => {

            if (dialog?.open) dialog.close();

        };

    }, []);


    const formatDate = (
        date?: string | null
    ) => {

        return date

            ? new Date(date).toLocaleString("en-IN")

            : "—";

    };


    return (

        <dialog

            ref={dialogRef}

            aria-labelledby="account-details-title"

            onCancel={event => {

                event.preventDefault();

                onClose();

            }}

            className="
                fixed inset-0 m-auto
                w-[calc(100%_-_2rem)]
                max-w-lg max-h-[90vh]
                overflow-y-auto rounded-3xl
                bg-white p-7 shadow-xl
                backdrop:bg-black/50
            "

        >

            <div className="mb-6 flex items-center justify-between">

                <h2

                    id="account-details-title"

                    className="text-xl font-bold"

                >

                    Account Details

                </h2>

                <button

                    type="button"

                    aria-label="Close account details"

                    onClick={onClose}

                    className="rounded-full p-2 hover:bg-gray-100"

                >

                    <X size={20} />

                </button>

            </div>


            {isLoading && (

                <LoaderCircle
                    className="mx-auto my-10 animate-spin text-green-700"
                />

            )}


            {isError && (

                <p className="text-red-600">

                    Unable to load account details.

                </p>

            )}


            {account && (

                <>

                    <div className="mb-6 rounded-2xl bg-gray-50 p-4">

                        <h3 className="text-lg font-bold">

                            {account.name}

                        </h3>

                        <p className="mb-3 text-sm text-gray-500">

                            {account.email}

                        </p>

                        <AccountStatusBadge
                            status={account.status}
                        />

                    </div>


                    <div className="grid grid-cols-2 gap-5">

                        {[

                            ["Account ID", account.id],

                            ["Role", account.role],

                            ["Phone", account.phone || "—"],

                            [
                                "Email verified",
                                account.isEmailVerified
                                    ? "Yes"
                                    : "No"
                            ],

                            [
                                "Registered at",
                                formatDate(account.createdAt)
                            ],

                            [
                                "Approved at",
                                formatDate(account.approvedAt)
                            ],

                            [
                                "Approved by",
                                account.approvedBy || "—"
                            ],

                            [
                                "Rejected at",
                                formatDate(account.rejectedAt)
                            ],

                            [
                                "Rejected by",
                                account.rejectedBy || "—"
                            ]

                        ].map(([label, value]) => (

                            <div key={label}>

                                <p className="text-xs text-gray-500">

                                    {label}

                                </p>

                                <p className="mt-1 break-all text-sm font-medium">

                                    {value}

                                </p>

                            </div>

                        ))}

                    </div>


                    {account.rejectionReason && (

                        <div className="mt-6 rounded-xl bg-red-50 p-4">

                            <p className="text-sm font-semibold text-red-700">

                                Rejection reason

                            </p>

                            <p className="mt-2 text-sm text-red-600">

                                {account.rejectionReason}

                            </p>

                        </div>

                    )}

                </>

            )}

        </dialog>

    );

}
