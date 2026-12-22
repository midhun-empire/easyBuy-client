import { userApi as api } from "../../../lib/axios";

import type {
    UserProfile,
    UpdateProfileRequest,
    ApiResponse
} from "../types/user.types";

export const profileApi = {

    async getProfile(
        signal?: AbortSignal
    ): Promise<UserProfile> {

        const response =
            await api.get<ApiResponse<UserProfile>>(
                "/users/profile",
                { signal }
            );

        return response.data.data;
    },

    async updateProfile(
        data: UpdateProfileRequest
    ): Promise<UserProfile> {

        const response =
            await api.patch<ApiResponse<UserProfile>>(
                "/users/profile",
                data
            );

        return response.data.data;
    },

    async uploadProfileImage(
        file: File
    ): Promise<UserProfile> {

        const formData = new FormData();

        formData.append("image", file);

        const response =
            await api.post<ApiResponse<UserProfile>>(
                "/users/profile/image",
                formData,
                {
                    headers: {
                        "Content-Type": undefined
                    }
                }
            );

        return response.data.data;
    },

    async deleteProfileImage(): Promise<UserProfile> {

        const response =
            await api.delete<ApiResponse<UserProfile>>(
                "/users/profile/image"
            );

        return response.data.data;
    }
};