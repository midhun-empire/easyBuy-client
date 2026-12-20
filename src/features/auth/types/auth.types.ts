export type Role =
    | "USER"
    | "ADMIN"
    | "VENDOR"
    | "DELIVERY_AGENT";


export interface Account {

    id: string;
    name: string;
    email: string;
    role: Role;
    status: string;

}


export interface AuthSession {

    account: Account | null;

    accessToken: string | null;

    isAuthenticated: boolean;

    isInitializing: boolean;

}


export type AuthState = Record<Role, AuthSession>;


export interface CredentialsPayload {

    account: Account;

    accessToken: string;

}


export interface LoginResponse {

    success: boolean;

    message: string;

    data: {

        accessToken: string;

        account: Account;

    };

}