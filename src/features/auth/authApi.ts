import { publicApi } from "../../lib/axios";

import type {
    LoginResponse,
    Role
} from "./types/auth.types";


interface LoginRequest {

    email: string;
    password: string;

}


interface RegisterRequest {

    name: string;
    email: string;
    phone: string;
    password: string;
    confirmPassword: string;

}


export const authApi = {

    // Customer login

    login: (data: LoginRequest) =>

        publicApi.post<LoginResponse>(
            "/auth/login",
            {
                ...data,
                role: "USER"
            }
        ),


    // Admin login

    adminLogin: (data: LoginRequest) =>

        publicApi.post<LoginResponse>(
            "/auth/login",
            {
                ...data,
                role: "ADMIN"
            }
        ),


    // Vendor login

    vendorLogin: (data: LoginRequest) =>

        publicApi.post<LoginResponse>(
            "/auth/login",
            {
                ...data,
                role: "VENDOR"
            }
        ),


    // Delivery agent login

    deliveryAgentLogin: (data: LoginRequest) =>

        publicApi.post<LoginResponse>(
            "/auth/login",
            {
                ...data,
                role: "DELIVERY_AGENT"
            }
        ),


    // Customer registration

    register: (data: RegisterRequest) =>

        publicApi.post(
            "/auth/register/user",
            data
        ),


    // Vendor registration

    vendorRegister: (data: RegisterRequest) =>

        publicApi.post(
            "/auth/register/vendor",
            data
        ),


    // Delivery agent account registration

    deliveryAgentRegister: (data: RegisterRequest) =>

        publicApi.post(
            "/auth/register/delivery-agent",
            data
        ),


    // Verify OTP

    verify: (data: Record<string, string>) =>

        publicApi.post(
            "/auth/verify-otp",
            data
        ),


    // Resend OTP

    resend: (email: string) =>

        publicApi.post(
            "/auth/resend-otp",
            { email }
        ),


    // Forgot password

    forgot: (email: string) =>

        publicApi.post(
            "/auth/forgot-password",
            { email }
        ),


    // Reset password

    reset: (data: Record<string, string>) =>

        publicApi.post(
            "/auth/reset-password",
            data
        ),


    // Refresh role-specific session

    refreshToken: (role: Role) =>

        publicApi.post<LoginResponse>(
            "/auth/refresh-token",
            { role }
        ),


    // Logout role-specific session

    logout: (role: Role) =>

        publicApi.post(
            "/auth/logout",
            { role }
        )

};