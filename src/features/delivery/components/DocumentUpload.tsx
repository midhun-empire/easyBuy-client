import { useEffect, useRef, useState } from "react";

import {
    CloudUpload,
    X,
    FileImage
} from "lucide-react";


interface DocumentUploadProps {

    label: string;

    description?: string;

    value?: File | null;

    error?: string;

    onChange: (file: File | null) => void;

}


export default function DocumentUpload({

    label,
    description,
    value,
    error,
    onChange

}: DocumentUploadProps) {


    const inputRef = useRef<HTMLInputElement>(null);

    const [preview, setPreview] = useState("");



    // Generate image preview

    useEffect(() => {

        if (!value) {

            setPreview("");

            return;

        }


        const objectUrl = URL.createObjectURL(value);

        setPreview(objectUrl);


        return () => {

            URL.revokeObjectURL(objectUrl);

        };

    }, [value]);



    // Remove selected image

    const removeImage = () => {

        onChange(null);

        if (inputRef.current) {

            inputRef.current.value = "";

        }

    };



    return (

        <div className="min-w-0">


            {/* Document label */}

            <label className="block text-sm font-semibold text-gray-700 mb-2">

                {label}

                <span className="text-red-500 ml-1">

                    *

                </span>

            </label>



            {/* Optional description */}

            {description && (

                <p className="text-xs text-gray-500 mb-3">

                    {description}

                </p>

            )}



            {/* Hidden file input */}

            <input

                ref={inputRef}

                type="file"

                accept="image/jpeg,image/png,image/webp"

                aria-label={label}

                className="hidden"

                onChange={event => {

                    const file = event.target.files?.[0];

                    if (file) {

                        onChange(file);

                    }

                    event.target.value = "";

                }}

            />



            {value ? (

                /* Selected image preview */

                <div className={`relative rounded-xl border p-3 ${
                    error
                        ? "border-red-300 bg-red-50"
                        : "border-green-200 bg-green-50"
                }`}>


                    {/* Remove button */}

                    <button

                        type="button"

                        onClick={removeImage}

                        aria-label={`Remove ${label}`}

                        className="absolute right-2 top-2 bg-white rounded-full p-1.5 shadow-sm text-red-500 hover:bg-red-100 z-10"

                    >

                        <X size={17} />

                    </button>



                    {/* Image preview */}

                    {preview && (

                        <img

                            src={preview}

                            alt={`${label} preview`}

                            className="h-28 w-full object-contain rounded-lg"

                        />

                    )}



                    {/* File information */}

                    <div className="flex items-center gap-2 mt-3">

                        <FileImage

                            size={18}

                            className="text-green-600 shrink-0"

                        />


                        <div className="min-w-0">

                            <p className="text-xs font-medium text-gray-700 truncate">

                                {value.name}

                            </p>


                            <p className="text-xs text-gray-500 mt-1">

                                {(value.size / 1024 / 1024).toFixed(2)} MB

                            </p>

                        </div>

                    </div>



                    {/* Replace image */}

                    <button

                        type="button"

                        onClick={() => inputRef.current?.click()}

                        className="text-xs text-green-700 font-semibold mt-3 hover:underline"

                    >

                        Replace image

                    </button>

                </div>

            ) : (

                /* Upload placeholder */

                <button

                    type="button"

                    onClick={() => inputRef.current?.click()}

                    className={`w-full min-h-40 border-2 border-dashed rounded-xl px-3 py-6 flex flex-col items-center justify-center transition-colors cursor-pointer ${
                        error
                            ? "border-red-300 bg-red-50"
                            : "border-gray-300 bg-gray-50 hover:bg-green-50 hover:border-green-400"
                    }`}

                >

                    <div className="w-12 h-12 rounded-xl bg-green-100 text-green-600 flex items-center justify-center mb-3">

                        <CloudUpload size={25} />

                    </div>


                    <span className="text-sm font-semibold text-gray-700">

                        Click to upload

                    </span>


                    <span className="text-xs text-gray-400 mt-2">

                        JPG, PNG, WebP

                    </span>


                    <span className="text-xs text-gray-400 mt-1">

                        Maximum 5 MB

                    </span>

                </button>

            )}



            {/* Validation error */}

            {error && (

                <p

                    role="alert"

                    className="text-xs text-red-600 mt-2"

                >

                    {error}

                </p>

            )}

        </div>

    );

}