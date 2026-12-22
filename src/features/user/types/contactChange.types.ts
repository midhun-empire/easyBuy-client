export type ContactChangeType = "email" | "phone";

export interface ContactChangeRequest {

    type: ContactChangeType;

    newValue: string;

    currentPassword: string;
}

export interface ContactChangeChallenge {

    requestId: string;

    expiresIn: number;

    resendAfter: number;
}

export interface VerifyContactChangeRequest {

    type: ContactChangeType;

    requestId: string;

    otp: string;
}

export interface ResendContactChangeRequest {

    type: ContactChangeType;

    requestId: string;
}

export interface ContactChangeResult {

    type: ContactChangeType;

    value: string;

    updatedAt: string;
}