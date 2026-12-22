import {
    useCallback,
    useEffect,
    useRef,
    useState
} from "react";

import Cropper from "react-easy-crop";

import type {
    Area,
    Point
} from "react-easy-crop";

import {
    Crop,
    ZoomIn,
    ZoomOut,
    RotateCcw,
    Loader2,
    AlertCircle
} from "lucide-react";

import { toast } from "sonner";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

import {
    createImage,
    cropImage
} from "../utils/cropImage";


// ========================================
// Props
// ========================================

interface ImageCropDialogProps {

    file: File;

    open: boolean;

    onOpenChange: (open: boolean) => void;

    onCropComplete: (file: File) => Promise<void>;
}


// ========================================
// Component
// ========================================

export default function ImageCropDialog({

    file,

    open,

    onOpenChange,

    onCropComplete

}: ImageCropDialogProps) {


    const [imageSrc, setImageSrc] =
        useState("");


    const [crop, setCrop] =
        useState<Point>({
            x: 0,
            y: 0
        });


    const [zoom, setZoom] =
        useState(1);


    const [
        croppedAreaPixels,
        setCroppedAreaPixels
    ] = useState<Area | null>(null);


    const [isLoading, setIsLoading] =
        useState(true);


    const [isProcessing, setIsProcessing] =
        useState(false);


    const [imageError, setImageError] =
        useState<string | null>(null);


    const processingRef = useRef(false);


    // ========================================
    // Load and validate selected image
    // ========================================

    useEffect(() => {

        let active = true;

        const objectUrl =
            URL.createObjectURL(file);

        setIsLoading(true);

        setImageError(null);

        setImageSrc("");

        setCroppedAreaPixels(null);

        setCrop({
            x: 0,
            y: 0
        });

        setZoom(1);


        async function loadImage() {

            try {

                await createImage(objectUrl);

                if (!active) return;

                setImageSrc(objectUrl);

            } catch {

                if (!active) return;

                setImageError(
                    "Unable to load the selected image. Please select another photo."
                );

            } finally {

                if (active) {

                    setIsLoading(false);
                }
            }
        }

        void loadImage();


        // Release object URL on unmount

        return () => {

            active = false;

            URL.revokeObjectURL(objectUrl);
        };

    }, [file]);


    // ========================================
    // Store cropping coordinates
    // ========================================

    const handleCropComplete = useCallback(

        (
            _croppedArea: Area,

            croppedPixels: Area
        ) => {

            setCroppedAreaPixels(
                croppedPixels
            );
        },

        []
    );


    // ========================================
    // Reset crop
    // ========================================

    const handleReset = () => {

        if (isProcessing) return;

        setCrop({
            x: 0,
            y: 0
        });

        setZoom(1);
    };


    // ========================================
    // Crop and upload
    // ========================================

    const handleSave = async () => {

        if (
            !imageSrc ||
            !croppedAreaPixels ||
            processingRef.current ||
            imageError
        ) {

            return;
        }

        processingRef.current = true;

        setIsProcessing(true);


        try {

            let croppedFile: File;


            // Generate cropped image

            try {

                croppedFile = await cropImage(

                    imageSrc,

                    croppedAreaPixels
                );

            } catch {

                toast.error(
                    "Unable to crop image. Please try again."
                );

                return;
            }


            // Upload using existing profile mutation

            await onCropComplete(croppedFile);


            // Close after successful upload

            onOpenChange(false);

        } catch {

            // Upload error is handled by
            // useUploadProfileImage mutation.
            // Keep dialog open for retry.

        } finally {

            processingRef.current = false;

            setIsProcessing(false);
        }
    };


    // ========================================
    // Handle dialog closing
    // ========================================

    const handleOpenChange = (
        nextOpen: boolean
    ) => {

        if (!processingRef.current) {

            onOpenChange(nextOpen);
        }
    };


    // ========================================
    // UI
    // ========================================

    return (

        <Dialog
            open={open}
            onOpenChange={handleOpenChange}
        >

            <DialogContent
                className="
                    w-[95vw]
                    max-w-lg
                    max-h-[90dvh]
                    overflow-y-auto
                    rounded-2xl
                    p-0
                    data-[state=open]:animate-none
                    data-[state=closed]:animate-none
                "
            >

                {/* Dialog header */}

                <DialogHeader className="px-6 pt-6">

                    <DialogTitle className="flex items-center gap-2 text-xl">

                        <Crop
                            size={21}
                            className="text-green-600"
                        />

                        Crop profile photo

                    </DialogTitle>

                    <DialogDescription>

                        Drag and zoom your photo to fit
                        inside the circle.

                    </DialogDescription>

                </DialogHeader>


                {/* Cropping area */}

                <div className="px-6">

                    <div className="relative h-[280px] w-full overflow-hidden rounded-xl bg-gray-900 sm:h-[340px]">


                        {/* Image loading */}

                        {isLoading && (

                            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">

                                <Loader2
                                    size={30}
                                    className="animate-spin text-white"
                                />

                                <p className="text-sm text-gray-300">

                                    Loading image...

                                </p>

                            </div>
                        )}


                        {/* Image loading error */}

                        {imageError && (

                            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">

                                <AlertCircle
                                    size={32}
                                    className="text-red-400"
                                />

                                <p className="text-sm text-white">

                                    {imageError}

                                </p>

                            </div>
                        )}


                        {/* Image cropper */}

                        {!isLoading &&
                            !imageError &&
                            imageSrc && (

                            <Cropper

                                image={imageSrc}

                                crop={crop}

                                zoom={zoom}

                                aspect={1}

                                cropShape="round"

                                showGrid={false}

                                minZoom={1}

                                maxZoom={3}

                                onCropChange={value => {

                                    if (!isProcessing) {

                                        setCrop(value);
                                    }
                                }}

                                onZoomChange={value => {

                                    if (!isProcessing) {

                                        setZoom(value);
                                    }
                                }}

                                onCropComplete={
                                    handleCropComplete
                                }
                            />
                        )}


                        {/* Processing overlay */}

                        {isProcessing && (

                            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-black/50">

                                <Loader2
                                    size={32}
                                    className="animate-spin text-white"
                                />

                                <p className="text-sm font-medium text-white">

                                    Saving profile photo...

                                </p>

                            </div>
                        )}

                    </div>

                </div>


                {/* Zoom controls */}

                <div className="space-y-4 px-6">

                    <div className="flex items-center justify-between">

                        <span className="text-sm font-medium text-gray-700">

                            Zoom

                        </span>

                        <span className="text-sm text-gray-500">

                            {zoom.toFixed(1)}x

                        </span>

                    </div>


                    <div className="flex items-center gap-3">

                        <ZoomOut
                            size={20}
                            className="text-gray-500"
                        />

                        <input

                            type="range"

                            aria-label="Image zoom"

                            min={1}

                            max={3}

                            step={0.05}

                            value={zoom}

                            disabled={
                                isProcessing ||
                                isLoading ||
                                Boolean(imageError)
                            }

                            onChange={event => {

                                setZoom(
                                    Number(event.target.value)
                                );
                            }}

                            className="w-full cursor-pointer accent-green-600 disabled:opacity-50"
                        />

                        <ZoomIn
                            size={20}
                            className="text-gray-500"
                        />

                    </div>


                    {/* Reset button */}

                    <button

                        type="button"

                        onClick={handleReset}

                        disabled={
                            isProcessing ||
                            isLoading ||
                            Boolean(imageError)
                        }

                        className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-green-600 disabled:opacity-50"
                    >

                        <RotateCcw size={15} />

                        Reset crop

                    </button>

                </div>


                {/* Footer */}

                <div className="flex justify-end gap-3 border-t border-gray-100 px-6 py-5">

                    <Button

                        type="button"

                        variant="outline"

                        disabled={isProcessing}

                        onClick={() =>
                            handleOpenChange(false)
                        }
                    >

                        Cancel

                    </Button>


                    <Button

                        type="button"

                        disabled={
                            isProcessing ||
                            isLoading ||
                            Boolean(imageError) ||
                            !croppedAreaPixels
                        }

                        onClick={handleSave}

                        className="bg-green-600 text-white hover:bg-green-700"
                    >

                        {isProcessing ? (

                            <>

                                <Loader2
                                    size={16}
                                    className="mr-2 animate-spin"
                                />

                                Saving...

                            </>

                        ) : (

                            <>

                                <Crop
                                    size={16}
                                    className="mr-2"
                                />

                                Crop & save

                            </>
                        )}

                    </Button>

                </div>

            </DialogContent>

        </Dialog>
    );
}