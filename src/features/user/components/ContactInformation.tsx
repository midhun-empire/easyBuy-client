import { useState } from "react";

import {
    Mail,
    Smartphone,
    ShieldCheck
} from "lucide-react";

import { Button } from "../../../components/ui/button";

import type {
    UserProfile
} from "../types/user.types";

import type {
    ContactChangeType
} from "../types/contactChange.types";

import ContactChangeDialog from "./ContactChangeDialog";

interface Props {
    profile: UserProfile;
}

export default function ContactInformation({
    profile
}: Props) {

    const [changeType, setChangeType] =
        useState<ContactChangeType | null>(null);

    return (

        <section className="space-y-5">

            <div>

                <h3 className="text-lg font-semibold">

                    Contact information

                </h3>

                <p className="mt-1 text-sm text-gray-500">

                    Manage your email address and phone number.

                </p>

            </div>

            <div className="rounded-xl border p-4">

                <div className="flex items-center justify-between gap-4">

                    <div className="flex min-w-0 items-center gap-3">

                        <div className="rounded-lg bg-gray-100 p-3">

                            <Mail size={20} />

                        </div>

                        <div className="min-w-0">

                            <p className="text-sm text-gray-500">

                                Email address

                            </p>

                            <p className="break-all font-medium">

                                {profile.email}

                            </p>

                            <div className="mt-1 flex items-center gap-1 text-xs text-green-700">

                                <ShieldCheck size={14} />

                                Verified email

                            </div>

                        </div>

                    </div>

                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                            setChangeType("email")
                        }
                    >

                        Change

                    </Button>

                </div>

            </div>

            <div className="rounded-xl border p-4">

                <div className="flex items-center justify-between gap-4">

                    <div className="flex min-w-0 items-center gap-3">

                        <div className="rounded-lg bg-gray-100 p-3">

                            <Smartphone size={20} />

                        </div>

                        <div>

                            <p className="text-sm text-gray-500">

                                Phone number

                            </p>

                            <p className="font-medium">

                                {profile.phone || "Not added"}

                            </p>

                        </div>

                    </div>

                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                            setChangeType("phone")
                        }
                    >

                        Change

                    </Button>

                </div>

            </div>

            {changeType && (

                <ContactChangeDialog
                    key={`${profile.accountId}-${changeType}`}
                    open={true}
                    type={changeType}
                    accountId={profile.accountId}
                    currentEmail={profile.email}
                    onOpenChange={open => {

                        if (!open) {
                            setChangeType(null);
                        }

                    }}
                />

            )}

        </section>
    );
}