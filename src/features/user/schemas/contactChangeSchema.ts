import { z } from "zod";

export const emailChangeSchema = z.object({

    newValue: z.string()
        .trim()
        .email("Enter a valid email address")
        .max(254),

    currentPassword: z.string()
        .min(1, "Current password is required")
        .max(128)
});

export const phoneChangeSchema = z.object({

    newValue: z.string()
        .trim()
        .regex(
            /^\+[1-9]\d{7,14}$/,
            "Enter phone number with country code"
        ),

    currentPassword: z.string()
        .min(1, "Current password is required")
        .max(128)
});

export const contactOtpSchema = z.object({

    otp: z.string().regex(
        /^\d{6}$/,
        "Enter a valid six-digit OTP"
    )
});