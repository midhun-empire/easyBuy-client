import { useEffect } from "react";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import {
    LockKeyhole,
    Loader2,
    Save
} from "lucide-react";

import {
    profileSchema,
    type ProfileFormData
} from "../schemas/profileSchema";

import {
    useUpdateProfile
} from "../hooks/useProfile";

import type {
    UserProfile,
    UpdateProfileRequest
} from "../types/user.types";

interface Props {
    profile: UserProfile;
}

const inputClass = `
    w-full
    rounded-lg
    border
    border-gray-200
    bg-white
    px-4
    py-3
    text-sm
    text-gray-900
    outline-none
    transition
    focus:border-green-500
    focus:ring-2
    focus:ring-green-100
    disabled:opacity-60
`;

const labelClass =
    "block text-sm font-medium text-gray-700";

function getFormValues(
    profile: UserProfile
): ProfileFormData {

    return {

        name: profile.name,

        gender: profile.gender ?? "",

        dateOfBirth: profile.dateOfBirth ?? ""
    };
}

export default function ProfileForm({
    profile
}: Props) {

    const updateMutation =
        useUpdateProfile(profile.accountId);

    const {

        register,

        handleSubmit,

        reset,

        formState: {
            errors,
            isDirty,
            dirtyFields
        }

    } = useForm<ProfileFormData>({

        resolver: zodResolver(profileSchema),

        defaultValues: getFormValues(profile),

        mode: "onBlur"
    });


    // Synchronize server data without overwriting
    // unsaved customer changes.

    useEffect(() => {

        if (!isDirty) {

            reset({

                name: profile.name,

                gender: profile.gender ?? "",

                dateOfBirth: profile.dateOfBirth ?? ""
            });
        }

    }, [
        profile.name,
        profile.gender,
        profile.dateOfBirth,
        isDirty,
        reset
    ]);


    async function onSubmit(
        data: ProfileFormData
    ) {

        const payload: UpdateProfileRequest = {};


        // Send only modified fields.

        if (dirtyFields.name) {

            payload.name = data.name;
        }

        if (dirtyFields.gender) {

            payload.gender = data.gender || null;
        }

        if (dirtyFields.dateOfBirth) {

            payload.dateOfBirth =
                data.dateOfBirth || null;
        }

        if (Object.keys(payload).length === 0) {

            return;
        }

        try {

            const updatedProfile =
                await updateMutation.mutateAsync(payload);

            reset(
                getFormValues(updatedProfile)
            );

        } catch {

            // Error toast handled by mutation hook.
        }
    }


    return (

        <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
        >

            <fieldset
                disabled={updateMutation.isPending}
                className="grid gap-6 md:grid-cols-2"
            >

                {/* Full name */}

                <div className="space-y-2 md:col-span-2">

                    <label
                        htmlFor="name"
                        className={labelClass}
                    >

                        Full name

                        <span className="ml-1 text-red-500">

                            *

                        </span>

                    </label>

                    <input
                        id="name"
                        type="text"
                        placeholder="Enter your full name"
                        autoComplete="name"
                        {...register("name")}
                        className={`${inputClass} ${
                            errors.name
                                ? "border-red-400"
                                : ""
                        }`}
                    />

                    {errors.name && (

                        <p className="text-xs text-red-600">

                            {errors.name.message}

                        </p>

                    )}

                </div>


                {/* Email address */}

                <div className="space-y-2">

                    <label
                        htmlFor="email"
                        className={labelClass}
                    >

                        Email address

                    </label>

                    <div className="relative">

                        <input
                            id="email"
                            type="email"
                            value={profile.email}
                            readOnly
                            className={`${inputClass} cursor-not-allowed bg-gray-50 pr-10 text-gray-500`}
                        />

                        <LockKeyhole
                            size={16}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                    </div>

                </div>


                {/* Phone number */}

                <div className="space-y-2">

                    <label
                        htmlFor="phone"
                        className={labelClass}
                    >

                        Phone number

                    </label>

                    <div className="relative">

                        <input
                            id="phone"
                            type="tel"
                            value={profile.phone ?? ""}
                            placeholder="Not provided"
                            readOnly
                            className={`${inputClass} cursor-not-allowed bg-gray-50 pr-10 text-gray-500`}
                        />

                        <LockKeyhole
                            size={16}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                    </div>

                </div>


                {/* Gender */}

                <div className="space-y-2">

                    <label
                        htmlFor="gender"
                        className={labelClass}
                    >

                        Gender

                    </label>

                    <select
                        id="gender"
                        {...register("gender")}
                        className={inputClass}
                    >

                        <option value="">

                            Select gender

                        </option>

                        <option value="MALE">

                            Male

                        </option>

                        <option value="FEMALE">

                            Female

                        </option>

                        <option value="OTHER">

                            Other

                        </option>

                        <option value="PREFER_NOT_TO_SAY">

                            Prefer not to say

                        </option>

                    </select>

                    {errors.gender && (

                        <p className="text-xs text-red-600">

                            {errors.gender.message}

                        </p>

                    )}

                </div>


                {/* Date of birth */}

                <div className="space-y-2">

                    <label
                        htmlFor="dateOfBirth"
                        className={labelClass}
                    >

                        Date of birth

                    </label>

                    <input
                        id="dateOfBirth"
                        type="date"
                        max={
                            new Date()
                                .toISOString()
                                .slice(0, 10)
                        }
                        {...register("dateOfBirth")}
                        className={`${inputClass} ${
                            errors.dateOfBirth
                                ? "border-red-400"
                                : ""
                        }`}
                    />

                    {errors.dateOfBirth && (

                        <p className="text-xs text-red-600">

                            {errors.dateOfBirth.message}

                        </p>

                    )}

                </div>

            </fieldset>


            {/* Information */}

            <div className="flex items-start gap-2 rounded-lg bg-gray-50 p-3">

                <LockKeyhole
                    size={15}
                    className="mt-0.5 shrink-0 text-gray-500"
                />

                <p className="text-xs leading-relaxed text-gray-500">

                    Email and phone number are managed by your
                    authentication account. Changing these
                    details requires separate verification.

                </p>

            </div>


            {/* Form actions */}

            <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-6">

                <button
                    type="button"
                    disabled={
                        !isDirty ||
                        updateMutation.isPending
                    }
                    onClick={() =>
                        reset(getFormValues(profile))
                    }
                    className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                >

                    Cancel

                </button>

                <button
                    type="submit"
                    disabled={
                        !isDirty ||
                        updateMutation.isPending
                    }
                    className="flex items-center gap-2 rounded-lg bg-green-600 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                >

                    {updateMutation.isPending ? (

                        <Loader2
                            size={16}
                            className="animate-spin"
                        />

                    ) : (

                        <Save size={16} />

                    )}

                    {updateMutation.isPending
                        ? "Saving..."
                        : "Save changes"
                    }

                </button>

            </div>

        </form>
    );
}