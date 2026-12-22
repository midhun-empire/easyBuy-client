export type Gender =
    | "MALE"
    | "FEMALE"
    | "OTHER"
    | "PREFER_NOT_TO_SAY";

export interface UserProfile {
    id: string;
    accountId: string;

    name: string;
    email: string;
    phone: string | null;

    gender: Gender | null;
    dateOfBirth: string | null;

    profileImage: string | null;

    createdAt: string;
    updatedAt: string;
}

export interface UpdateProfileRequest {
    name?: string;
    gender?: Gender | null;
    dateOfBirth?: string | null;
}

export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

export interface ApiErrorResponse {
    success: boolean;
    message: string;
    code?: string;

    errors?: {
        field: string;
        message: string;
    }[];
}