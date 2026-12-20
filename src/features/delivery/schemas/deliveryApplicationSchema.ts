import { z } from "zod";


// Maximum image size: 5 MB

const MAX_FILE_SIZE = 5 * 1024 * 1024;


// Supported image formats

const ACCEPTED_IMAGE_TYPES = [

    "image/jpeg",

    "image/png",

    "image/webp"

];



// Reusable image validation schema

const imageSchema = z

    .instanceof(File)

    .nullable()

    .refine(

        file => file !== null,

        "Please select an image"

    )

    .refine(

        file => !file || file.size > 0,

        "Image cannot be empty"

    )

    .refine(

        file => !file || file.size <= MAX_FILE_SIZE,

        "Image size must not exceed 5 MB"

    )

    .refine(

        file => !file ||
            ACCEPTED_IMAGE_TYPES.includes(file.type),

        "Only JPG, PNG and WebP images are allowed"

    );



// Delivery agent application schema

export const deliveryApplicationSchema = z.object({


    // Full name

    name: z.string()

        .trim()

        .min(3, "Name must contain at least 3 characters")

        .max(100, "Name cannot exceed 100 characters"),



    // Email

    email: z.string()

        .trim()

        .min(1, "Email is required")

        .email("Enter a valid email address"),



    // Phone number

    phone: z.string()

        .trim()

        .min(1, "Phone number is required")

        .regex(

            /^\+?[1-9]\d{9,14}$/,

            "Enter a valid phone number"

        ),



    // Password

    password: z.string()

        .min(8, "Password must contain at least 8 characters")

        .regex(

            /[A-Z]/,

            "Password must contain an uppercase letter"

        )

        .regex(

            /[a-z]/,

            "Password must contain a lowercase letter"

        )

        .regex(

            /[0-9]/,

            "Password must contain a number"

        )

        .regex(

            /[^A-Za-z0-9\s]/,

            "Password must contain a special character"

        )

        .refine(

            value => new TextEncoder().encode(value).length <= 72,

            "Password is too long"

        ),



    // Confirm password

    confirmPassword: z.string()

        .min(1, "Please confirm your password"),



    // Profile photo

    profilePhoto: imageSchema,



    // Vehicle registration certificate

    vehicleRC: imageSchema,



    // Driving licence

    drivingLicence: imageSchema,



    // Terms and conditions

    termsAccepted: z.boolean()

        .refine(

            value => value === true,

            "You must accept the document verification consent"

        )



}).refine(

    data => data.password === data.confirmPassword,

    {

        message: "Passwords do not match",

        path: ["confirmPassword"]

    }

);



// Generate TypeScript type from Zod schema

export type DeliveryApplicationForm = z.infer<

    typeof deliveryApplicationSchema

>;