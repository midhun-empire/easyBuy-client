import type { Area } from "react-easy-crop";


// ========================================
// Load image
// ========================================

export function createImage(
    url: string
): Promise<HTMLImageElement> {

    return new Promise((resolve, reject) => {

        const image = new Image();

        image.onload = () => {

            resolve(image);
        };

        image.onerror = () => {

            reject(
                new Error("Unable to load selected image")
            );
        };

        image.src = url;
    });
}


// ========================================
// Generate cropped image
// ========================================

export async function cropImage(
    imageSrc: string,
    croppedAreaPixels: Area
): Promise<File> {

    const image = await createImage(imageSrc);


    // Validate crop dimensions

    if (
        croppedAreaPixels.width <= 0 ||
        croppedAreaPixels.height <= 0
    ) {

        throw new Error("Invalid cropping area");
    }


    // Create canvas

    const canvas = document.createElement("canvas");

    const context = canvas.getContext("2d");

    if (!context) {

        throw new Error(
            "Unable to initialize image canvas"
        );
    }


    // Output image resolution

    const outputSize = 500;

    canvas.width = outputSize;

    canvas.height = outputSize;


    // Background for transparent images

    context.fillStyle = "#ffffff";

    context.fillRect(
        0,
        0,
        outputSize,
        outputSize
    );


    // Improve image quality

    context.imageSmoothingEnabled = true;

    context.imageSmoothingQuality = "high";


    // Draw selected cropping area

    context.drawImage(

        image,

        croppedAreaPixels.x,

        croppedAreaPixels.y,

        croppedAreaPixels.width,

        croppedAreaPixels.height,

        0,

        0,

        outputSize,

        outputSize
    );


    // Convert canvas to File

    return new Promise((resolve, reject) => {

        canvas.toBlob(

            blob => {

                if (!blob) {

                    reject(
                        new Error("Image cropping failed")
                    );

                    return;
                }

                const croppedFile = new File(

                    [blob],

                    `profile-${Date.now()}.jpg`,

                    {
                        type: "image/jpeg",
                        lastModified: Date.now()
                    }
                );

                resolve(croppedFile);
            },

            "image/jpeg",

            0.9
        );
    });
}