import { z } from "zod";


const email = z.string()
    .trim()
    .email("Enter a valid email address");


const password = z.string()
    .min(8, "Password must contain at least 8 characters")
    .regex(/[A-Z]/, "Include an uppercase letter")
    .regex(/[a-z]/, "Include a lowercase letter")
    .regex(/[0-9]/, "Include a number")
    .regex(/[^\w\s]/, "Include a special character")
    .refine(
        value => new TextEncoder().encode(value).length <= 72,
        "Password is too long"
    );


const otp = z.string()
    .regex(/^\d{6}$/, "Enter a valid six-digit OTP");


// Login

export const vendorLoginSchema = z.object({

    email,

    password: z.string()
        .min(1, "Password is required")

});


// Registration

export const vendorRegisterSchema = z.object({

    name: z.string()
        .trim()
        .min(2, "Enter your full name"),

    email,

    phone: z.string()
        .regex(
            /^\+?[1-9]\d{9,14}$/,
            "Enter a valid phone number"
        ),

    password,

    confirmPassword: z.string()

}).refine(
    data => data.password === data.confirmPassword,
    {
        path: ["confirmPassword"],
        message: "Passwords do not match"
    }
);


// Verify OTP

export const vendorOtpSchema = z.object({

    email,
    otp

});


// Forgot password

export const vendorForgotPasswordSchema = z.object({

    email

});


// Reset password

export const vendorResetPasswordSchema = z.object({

    email,

    otp,

    newPassword: password,

    confirmPassword: z.string()

}).refine(
    data => data.newPassword === data.confirmPassword,
    {
        path: ["confirmPassword"],
        message: "Passwords do not match"
    }
);