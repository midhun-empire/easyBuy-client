export type ManagedRole =
    | "VENDOR"
    | "DELIVERY_AGENT";


export type AccountStatus =
    | "PENDING_VERIFICATION"
    | "PENDING_APPROVAL"
    | "ACTIVE"
    | "REJECTED"
    | "BLOCKED"
    | "DEACTIVATED";


export interface ManagedAccount {

    id: string;

    name: string;

    email: string;

    phone?: string;

    role: ManagedRole;

    status: AccountStatus;

    isEmailVerified: boolean;

    approvedBy?: string | null;

    approvedAt?: string | null;

    rejectedBy?: string | null;

    rejectedAt?: string | null;

    rejectionReason?: string | null;

    createdAt: string;

    updatedAt: string;

}


export interface AccountFilters {

    role: ManagedRole;

    status?: AccountStatus;

    search?: string;

    page: number;

    limit: number;

}


export interface Pagination {

    page: number;

    limit: number;

    total: number;

    totalPages: number;

}


export interface AccountListData {

    accounts: ManagedAccount[];

    pagination: Pagination;

}


export interface ApiResponse<T> {

    success: boolean;

    message: string;

    data: T;

}


export interface RejectAccountRequest {

    accountId: string;

    reason: string;

}