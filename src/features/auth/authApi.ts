import { api } from "../../lib/axios";

import type {
    LoginResponse
} from "./types/auth.types";


interface RegisterRequest {

    name: string;
    email: string;
    phone: string;
    password: string;
    confirmPassword: string;

}


export const authApi = {

    // Login

    login: (data: {
        email: string;
        password: string;
    }) =>

        api.post<LoginResponse>("/auth/login", {

            ...data,
            role: "USER"

        }),

        adminLogin: (data: {
    email: string;
    password: string;
}) =>

    api.post<LoginResponse>("/auth/login", {

        email: data.email,
        password: data.password,
        role: "ADMIN"

    }),


    // Registration

    register: (data: RegisterRequest) =>

        api.post("/auth/register/user", data),


    // Verify OTP

    verify: (data: Record<string, string>) =>

        api.post("/auth/verify-otp", data),


    // Resend OTP

    resend: (email: string) =>

        api.post("/auth/resend-otp", {
            email
        }),


    // Forgot password

    forgot: (email: string) =>

        api.post("/auth/forgot-password", {
            email
        }),


    // Reset password

    reset: (data: Record<string, string>) =>

        api.post("/auth/reset-password", data),


    // Refresh access token

    refresh: () =>

        api.post<LoginResponse>("/auth/refresh-token"),


    // Logout

    logout: () =>

        api.post("/auth/logout"),

        // Vendor registration

vendorRegister: (data: {
    name: string;
    email: string;
    phone: string;
    password: string;
    confirmPassword: string;
}) =>

    api.post("/auth/register/vendor", data),


// Vendor login

vendorLogin: (data: {
    email: string;
    password: string;
}) =>

    api.post<LoginResponse>("/auth/login", {

        ...data,
        role: "VENDOR"

    }),


        


        

};