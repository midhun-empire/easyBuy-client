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

export interface AuthState {
    account: Account | null;
    accessToken: string | null;
    isAuthenticated: boolean;
    isInitializing: boolean;
}

export interface LoginResponse {
    success: boolean;
    message: string;
    data: {
        accessToken: string;
        account: Account;
    };
}