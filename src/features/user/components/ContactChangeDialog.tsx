import { useEffect, useState } from "react";

import {
    Mail,
    Smartphone,
    Loader2,
    ShieldCheck
} from "lucide-react";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription
} from "../../../components/ui/dialog";

import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";

import type {
    ContactChangeType
} from "../types/contactChange.types";

import {
    emailChangeSchema,
    phoneChangeSchema,
    contactOtpSchema
} from "../schemas/contactChangeSchema";

import {
    useRequestContactChange,
    useVerifyContactChange,
    useResendContactChange
} from "../hooks/useContactChange";

interface Props {

    open: boolean;

    onOpenChange: (open: boolean) => void;

    type: ContactChangeType;

    accountId: string;

    currentEmail: string;
}

export default function ContactChangeDialog({
    open,
    onOpenChange,
    type,
    accountId,
    currentEmail
}: Props) {

    const [step, setStep] = useState<"request" | "verify">(
        "request"
    );

    const [newValue, setNewValue] = useState("");

    const [currentPassword, setCurrentPassword] =
        useState("");

    const [requestId, setRequestId] = useState("");

    const [otp, setOtp] = useState("");

    const [error, setError] = useState("");

    const [resendDeadline, setResendDeadline] =
        useState(0);

    const [seconds, setSeconds] = useState(0);

    const requestMutation =
        useRequestContactChange();

    const verifyMutation =
        useVerifyContactChange(accountId);

    const resendMutation =
        useResendContactChange();

    const isPending =
        requestMutation.isPending ||
        verifyMutation.isPending ||
        resendMutation.isPending;

    const isEmail = type === "email";

    useEffect(() => {

        if (!open) return;

        const update = () => {

            setSeconds(
                Math.max(
                    0,
                    Math.ceil(
                        (resendDeadline - Date.now()) / 1000
                    )
                )
            );
        };

        update();

        const timer = window.setInterval(update, 1000);

        return () => window.clearInterval(timer);

    }, [open, resendDeadline]);

    const reset = () => {

        setStep("request");
        setNewValue("");
        setCurrentPassword("");
        setRequestId("");
        setOtp("");
        setError("");
        setSeconds(0);
        setResendDeadline(0);

        requestMutation.reset();
        verifyMutation.reset();
        resendMutation.reset();
    };

    const handleClose = (nextOpen: boolean) => {

        if (isPending) return;

        if (!nextOpen) {
            reset();
        }

        onOpenChange(nextOpen);
    };

    const handleRequest = async (
        event: React.FormEvent
    ) => {

        event.preventDefault();

        setError("");

        const schema = isEmail
            ? emailChangeSchema
            : phoneChangeSchema;

        const validation = schema.safeParse({
            newValue,
            currentPassword
        });

        if (!validation.success) {

            setError(
                validation.error.issues[0].message
            );

            return;
        }

        try {

            const result =
                await requestMutation.mutateAsync({
                    type,
                    newValue: validation.data.newValue,
                    currentPassword:
                        validation.data.currentPassword
                });

            setRequestId(result.requestId);

            setCurrentPassword("");

            setResendDeadline(
                Date.now() +
                result.resendAfter * 1000
            );

            setStep("verify");

        } catch {

            // Error toast handled by mutation hook.
        }
    };

    const handleVerify = async (
        event: React.FormEvent
    ) => {

        event.preventDefault();

        setError("");

        const validation = contactOtpSchema.safeParse({
            otp
        });

        if (!validation.success) {

            setError(
                validation.error.issues[0].message
            );

            return;
        }

        try {

            await verifyMutation.mutateAsync({
                type,
                requestId,
                otp
            });

            reset();

            onOpenChange(false);

        } catch {

            // Error toast handled by mutation hook.
        }
    };

    const handleResend = async () => {

        try {

            const result =
                await resendMutation.mutateAsync({
                    type,
                    requestId
                });

            setOtp("");

            setResendDeadline(
                Date.now() +
                result.resendAfter * 1000
            );

        } catch {

            // Error toast handled by mutation hook.
        }
    };

    return (

        <Dialog
            open={open}
            onOpenChange={handleClose}
        >

            <DialogContent className="sm:max-w-md">

                <DialogHeader>

                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-green-50 text-green-700">

                        {isEmail
                            ? <Mail size={24} />
                            : <Smartphone size={24} />
                        }

                    </div>

                    <DialogTitle>

                        {step === "request"

                            ? `Change ${isEmail
                                ? "email address"
                                : "phone number"}`

                            : "Verify your request"
                        }

                    </DialogTitle>

                    <DialogDescription>

                        {step === "request"

                            ? "Confirm your password to securely update your account information."

                            : `Enter the verification code sent to ${isEmail
                                ? newValue
                                : currentEmail}.`
                        }

                    </DialogDescription>

                </DialogHeader>

                {step === "request" ? (

                    <form
                        onSubmit={handleRequest}
                        className="space-y-5"
                    >

                        <div className="space-y-2">

                            <Label htmlFor="new-contact">

                                {isEmail
                                    ? "New email address"
                                    : "New phone number"
                                }

                            </Label>

                            <Input
                                id="new-contact"
                                type={isEmail ? "email" : "tel"}
                                placeholder={isEmail
                                    ? "new@example.com"
                                    : "+919876543210"
                                }
                                value={newValue}
                                onChange={event =>
                                    setNewValue(event.target.value)
                                }
                                disabled={isPending}
                                required
                            />

                        </div>

                        <div className="space-y-2">

                            <Label htmlFor="current-password">

                                Current password

                            </Label>

                            <Input
                                id="current-password"
                                type="password"
                                autoComplete="current-password"
                                value={currentPassword}
                                onChange={event =>
                                    setCurrentPassword(
                                        event.target.value
                                    )
                                }
                                disabled={isPending}
                                required
                            />

                        </div>

                        <div className="flex gap-3 rounded-lg bg-green-50 p-3 text-sm text-green-800">

                            <ShieldCheck className="h-5 w-5 shrink-0" />

                            <p>

                                {isEmail

                                    ? "A verification code will be sent to your new email address."

                                    : "A verification code will be sent to your existing verified email address. SMS verification is not required."
                                }

                            </p>

                        </div>

                        {error && (

                            <p className="text-sm text-red-600">

                                {error}

                            </p>
                        )}

                        <Button
                            type="submit"
                            className="w-full bg-green-700 hover:bg-green-800"
                            disabled={isPending}
                        >

                            {requestMutation.isPending && (

                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />

                            )}

                            Send verification OTP

                        </Button>

                    </form>

                ) : (

                    <form
                        onSubmit={handleVerify}
                        className="space-y-5"
                    >

                        <div className="space-y-2">

                            <Label htmlFor="contact-otp">

                                Verification code

                            </Label>

                            <Input
                                id="contact-otp"
                                inputMode="numeric"
                                autoComplete="one-time-code"
                                maxLength={6}
                                placeholder="000000"
                                className="h-14 text-center text-2xl tracking-[0.5em]"
                                value={otp}
                                onChange={event =>
                                    setOtp(
                                        event.target.value
                                            .replace(/\D/g, "")
                                            .slice(0, 6)
                                    )
                                }
                                disabled={isPending}
                                required
                            />

                        </div>

                        {error && (

                            <p className="text-sm text-red-600">

                                {error}

                            </p>
                        )}

                        <Button
                            type="submit"
                            className="w-full bg-green-700 hover:bg-green-800"
                            disabled={
                                isPending ||
                                otp.length !== 6
                            }
                        >

                            {verifyMutation.isPending && (

                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />

                            )}

                            Verify and update

                        </Button>

                        <Button
                            type="button"
                            variant="ghost"
                            className="w-full"
                            disabled={
                                seconds > 0 ||
                                isPending
                            }
                            onClick={handleResend}
                        >

                            {seconds > 0

                                ? `Resend OTP in ${seconds}s`

                                : "Resend OTP"
                            }

                        </Button>

                        <Button
                            type="button"
                            variant="outline"
                            className="w-full"
                            disabled={isPending}
                            onClick={reset}
                        >

                            Start a new request

                        </Button>

                    </form>

                )}

            </DialogContent>

        </Dialog>
    );
}