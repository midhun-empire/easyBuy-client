
import { useEffect, useRef } from "react";

import { LogOut, X, LoaderCircle } from "lucide-react";


interface LogoutConfirmDialogProps {

    isOpen: boolean;

    isLoading: boolean;

    onClose: () => void;

    onConfirm: () => void | Promise<void>;

}


export default function LogoutConfirmDialog({

    isOpen,
    isLoading,
    onClose,
    onConfirm

}: LogoutConfirmDialogProps) {

    const dialogRef =
        useRef<HTMLDialogElement>(null);


    useEffect(() => {

        const dialog = dialogRef.current;

        if (!dialog) return;

        if (isOpen && !dialog.open) {

            dialog.showModal();

        } else if (!isOpen && dialog.open) {

            dialog.close();

        }

    }, [isOpen]);


    return (

        <dialog

            ref={dialogRef}

            aria-labelledby="logout-title"

            aria-describedby="logout-description"

            onCancel={(event) => {

                event.preventDefault();

                if (!isLoading) {

                    onClose();

                }

            }}

            className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-md rounded-3xl bg-white p-0 shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm"

        >

            <div className="p-7">

                {/* Header */}

                <div className="flex items-start justify-between mb-5">

                    <div className="w-14 h-14 rounded-full bg-red-100 text-red-600 flex items-center justify-center">

                        <LogOut size={27} />

                    </div>


                    <button

                        type="button"

                        aria-label="Close dialog"

                        onClick={onClose}

                        disabled={isLoading}

                        className="text-gray-400 hover:text-gray-700 cursor-pointer disabled:opacity-50"

                    >

                        <X size={22} />

                    </button>

                </div>


                {/* Title */}

                <h2

                    id="logout-title"

                    className="text-2xl font-bold text-gray-900"

                >

                    Confirm logout

                </h2>


                {/* Description */}

                <p

                    id="logout-description"

                    className="text-gray-500 text-sm leading-relaxed mt-3"

                >

                    Are you sure you want to log out of your account?

                    You will need to sign in again to continue.

                </p>


                {/* Buttons */}

                <div className="grid grid-cols-2 gap-3 mt-7">

                    <button

                        type="button"

                        autoFocus

                        onClick={onClose}

                        disabled={isLoading}

                        className="border border-gray-200 rounded-xl py-3 text-gray-700 font-medium hover:bg-gray-50 disabled:opacity-50"

                    >

                        Cancel

                    </button>


                    <button

                        type="button"

                        onClick={onConfirm}

                        disabled={isLoading}

                        className="bg-red-600 hover:bg-red-700 text-white rounded-xl py-3 font-medium flex items-center justify-center gap-2 disabled:opacity-60"

                    >

                        {isLoading ? (

                            <>

                                <LoaderCircle
                                    size={18}
                                    className="animate-spin"
                                />

                                Logging out...

                            </>

                        ) : (

                            "Yes, logout"

                        )}

                    </button>

                </div>

            </div>

        </dialog>

    );

}
