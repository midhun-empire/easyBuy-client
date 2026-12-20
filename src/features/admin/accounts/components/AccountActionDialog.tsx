
import { useEffect, useRef, useState } from "react";

import {

    CheckCircle2,

    XCircle,

    LoaderCircle

} from "lucide-react";

import type {
    ManagedAccount
} from "../types/adminAccount.types";


interface Props {

    account: ManagedAccount;

    action: "approve" | "reject";

    isLoading: boolean;

    onClose: () => void;

    onConfirm: (reason: string) => Promise<void>;

}


export default function AccountActionDialog({

    account,

    action,

    isLoading,

    onClose,

    onConfirm

}: Props) {

    const [reason, setReason] = useState("");

    const dialogRef =
        useRef<HTMLDialogElement>(null);

    const isReject = action === "reject";


    useEffect(() => {

        const dialog = dialogRef.current;

        if (dialog && !dialog.open) {

            dialog.showModal();

        }

        return () => {

            if (dialog?.open) {

                dialog.close();

            }

        };

    }, []);


    return (

        <dialog

            ref={dialogRef}

            aria-labelledby="account-action-title"

            onCancel={event => {

                event.preventDefault();

                if (!isLoading) onClose();

            }}

            className="
                fixed inset-0 m-auto
                w-[calc(100%_-_2rem)]
                max-w-md rounded-3xl
                bg-white p-7 shadow-2xl
                backdrop:bg-black/50
            "

        >

            <div className={`
                mb-5 flex h-14 w-14
                items-center justify-center
                rounded-full
                ${isReject
                    ? "bg-red-100 text-red-600"
                    : "bg-green-100 text-green-700"}
            `}>

                {isReject
                    ? <XCircle size={28} />
                    : <CheckCircle2 size={28} />}

            </div>


            <h2

                id="account-action-title"

                className="text-xl font-bold text-gray-900"

            >

                {isReject
                    ? "Reject account?"
                    : "Approve account?"}

            </h2>


            <p className="mt-3 text-sm leading-6 text-gray-500">

                Are you sure you want to {action}{" "}

                <strong className="text-gray-800">

                    {account.name}

                </strong>?

                {" "}

                {isReject

                    ? "This account will not be allowed to log in."

                    : "This account will be allowed to log in."}

            </p>


            {isReject && (

                <div className="mt-5">

                    <label
                        htmlFor="rejection-reason"
                        className="text-sm font-medium"
                    >

                        Rejection reason

                    </label>

                    <textarea

                        id="rejection-reason"

                        value={reason}

                        onChange={event =>
                            setReason(event.target.value)
                        }

                        placeholder="Enter rejection reason..."

                        rows={4}

                        maxLength={500}

                        disabled={isLoading}

                        className="
                            mt-2 w-full rounded-xl
                            border border-gray-200
                            p-3 text-sm outline-none
                            focus:border-red-500
                        "

                    />

                    <p className="mt-1 text-right text-xs text-gray-400">

                        {reason.length}/500

                    </p>

                </div>

            )}


            <div className="mt-6 grid grid-cols-2 gap-3">

                <button

                    type="button"

                    autoFocus

                    disabled={isLoading}

                    onClick={onClose}

                    className="
                        rounded-xl border
                        py-3 text-sm font-semibold
                        hover:bg-gray-50
                    "

                >

                    Cancel

                </button>


                <button

                    type="button"

                    disabled={

                        isLoading ||

                        (isReject &&
                            reason.trim().length < 5)

                    }

                    onClick={() => {

                        void onConfirm(reason.trim());

                    }}

                    className={`
                        flex items-center justify-center
                        gap-2 rounded-xl py-3
                        text-sm font-semibold text-white
                        disabled:opacity-50
                        ${isReject
                            ? "bg-red-600 hover:bg-red-700"
                            : "bg-green-700 hover:bg-green-800"}
                    `}

                >

                    {isLoading && (

                        <LoaderCircle
                            size={17}
                            className="animate-spin"
                        />

                    )}

                    {isLoading

                        ? "Processing..."

                        : isReject

                            ? "Reject"

                            : "Approve"}

                </button>

            </div>

        </dialog>

    );

}
