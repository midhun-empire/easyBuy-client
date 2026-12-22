import {
    useRef,
    useState
} from "react";

import type {
    ChangeEvent
} from "react";

import {
    Camera,
    Trash2,
    UserRound,
    Loader2,
    Upload
} from "lucide-react";

import { toast } from "sonner";

import type {
    UserProfile
} from "../types/user.types";

import {
    useUploadProfileImage,
    useDeleteProfileImage
} from "../hooks/useProfile";

import {
    profileImageSchema
} from "../schemas/profileSchema";

import ImageCropDialog from "./ImageCropDialog";


// ========================================
// Props
// ========================================

interface ProfileImageProps {

    profile: UserProfile;
}


// ========================================
// Component
// ========================================

export default function ProfileImage({

    profile

}: ProfileImageProps) {


    const inputRef =
        useRef<HTMLInputElement>(null);


    const [selectedFile, setSelectedFile] =
        useState<File | null>(null);


    const [
        showDeleteConfirmation,
        setShowDeleteConfirmation
    ] = useState(false);


    const uploadMutation =
        useUploadProfileImage(
            profile.accountId
        );


    const deleteMutation =
        useDeleteProfileImage(
            profile.accountId
        );


    const isPending =

        uploadMutation.isPending ||

        deleteMutation.isPending;


    const isBusy =

        isPending ||

        selectedFile !== null;


    // ========================================
    // Open file picker
    // ========================================

    const handleOpenFilePicker = () => {

        if (isBusy) return;

        setShowDeleteConfirmation(false);

        inputRef.current?.click();
    };


    // ========================================
    // Select and validate image
    // ========================================

    const handleSelectImage = (
        event: ChangeEvent<HTMLInputElement>
    ) => {

        const file =
            event.target.files?.[0];


        // Allow selecting the same file again

        event.target.value = "";


        if (!file || isBusy) return;


        // Validate file type and size

        const result =
            profileImageSchema.safeParse(file);


        if (!result.success) {

            toast.error(

                result.error.issues[0]?.message ||

                "Invalid image"
            );

            return;
        }


        // Open cropping dialog

        setShowDeleteConfirmation(false);

        setSelectedFile(file);
    };


    // ========================================
    // Upload cropped image
    // ========================================

    const handleCroppedImage = async (
        croppedFile: File
    ): Promise<void> => {

        const result =
            profileImageSchema.safeParse(
                croppedFile
            );


        if (!result.success) {

            const message =

                result.error.issues[0]?.message ||

                "Invalid cropped image";


            toast.error(message);

            throw new Error(message);
        }


        await uploadMutation.mutateAsync(
            croppedFile
        );
    };


    // ========================================
    // Delete profile image
    // ========================================

    const handleDeleteImage = () => {

        if (isBusy) return;


        deleteMutation.mutate(

            undefined,

            {
                onSuccess: () => {

                    setShowDeleteConfirmation(false);
                }
            }
        );
    };


    // ========================================
    // UI
    // ========================================

    return (

        <div className="space-y-5">

            <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">


                {/* Profile avatar */}

                <div className="relative">

                    <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-green-100 bg-gray-100">

                        {profile.profileImage ? (

                            <img

                                src={profile.profileImage}

                                alt="Profile photo"

                                className="h-full w-full object-cover"
                            />

                        ) : (

                            <UserRound

                                size={48}

                                className="text-gray-400"
                            />
                        )}

                    </div>


                    {/* Upload loading overlay */}

                    {uploadMutation.isPending && (

                        <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/40">

                            <Loader2

                                size={26}

                                className="animate-spin text-white"
                            />

                        </div>
                    )}


                    {/* Camera button */}

                    <button

                        type="button"

                        aria-label="Change profile photo"

                        disabled={isBusy}

                        onClick={handleOpenFilePicker}

                        className="absolute bottom-0 right-0 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-green-600 text-white shadow-sm transition-colors hover:bg-green-700 disabled:opacity-50"
                    >

                        <Camera size={17} />

                    </button>

                </div>


                {/* Profile photo information */}

                <div className="min-w-0 space-y-3">

                    <div>

                        <h3 className="font-semibold text-gray-900">

                            Profile photo

                        </h3>

                        <p className="mt-1 text-sm text-gray-500">

                            Upload and crop your profile photo.

                        </p>

                        <p className="mt-1 text-xs text-gray-400">

                            JPG, PNG or WebP. Maximum 5 MB.

                        </p>

                    </div>


                    {/* Action buttons */}

                    <div className="flex flex-wrap gap-3">


                        {/* Upload button */}

                        <button

                            type="button"

                            disabled={isBusy}

                            onClick={handleOpenFilePicker}

                            className="flex items-center gap-2 rounded-lg border border-green-600 px-4 py-2 text-sm font-medium text-green-700 transition-colors hover:bg-green-50 disabled:opacity-50"
                        >

                            <Upload size={16} />

                            {profile.profileImage

                                ? "Change photo"

                                : "Upload photo"
                            }

                        </button>


                        {/* Remove button */}

                        {profile.profileImage && (

                            <button

                                type="button"

                                disabled={isBusy}

                                onClick={() =>
                                    setShowDeleteConfirmation(true)
                                }

                                className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50"
                            >

                                <Trash2 size={16} />

                                Remove

                            </button>
                        )}

                    </div>

                </div>

            </div>


            {/* Hidden file input */}

            <input

                ref={inputRef}

                type="file"

                accept="image/jpeg,image/png,image/webp"

                onChange={handleSelectImage}

                className="hidden"
            />


            {/* Image crop dialog */}

            {selectedFile && (

                <ImageCropDialog

                    file={selectedFile}

                    open={true}

                    onOpenChange={open => {

                        if (!open) {

                            setSelectedFile(null);
                        }
                    }}

                    onCropComplete={
                        handleCroppedImage
                    }
                />
            )}


            {/* Delete confirmation */}

            {showDeleteConfirmation && (

                <div className="rounded-xl border border-red-200 bg-red-50 p-4">

                    <h4 className="text-sm font-semibold text-red-800">

                        Remove profile photo?

                    </h4>

                    <p className="mt-1 text-sm text-red-600">

                        Your current profile photo will
                        be removed.

                    </p>


                    <div className="mt-4 flex justify-end gap-3">


                        {/* Cancel button */}

                        <button

                            type="button"

                            disabled={isBusy}

                            onClick={() =>
                                setShowDeleteConfirmation(false)
                            }

                            className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                        >

                            Cancel

                        </button>


                        {/* Confirm deletion */}

                        <button

                            type="button"

                            disabled={isBusy}

                            onClick={handleDeleteImage}

                            className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
                        >

                            {deleteMutation.isPending && (

                                <Loader2

                                    size={15}

                                    className="animate-spin"
                                />
                            )}

                            Remove photo

                        </button>

                    </div>

                </div>
            )}

        </div>
    );
}