import { z } from "zod";

export const profileSchema = z.object({

    name: z.string()
        .trim()
        .min(3, "Name must contain at least 3 characters")
        .max(100, "Name cannot exceed 100 characters"),

    gender: z.enum([
        "",
        "MALE",
        "FEMALE",
        "OTHER",
        "PREFER_NOT_TO_SAY"
    ]),

    dateOfBirth: z.string().refine(

        value => {

            if (!value) return true;

            const date = new Date(`${value}T00:00:00Z`);
            const isValid =
                /^\d{4}-\d{2}-\d{2}$/.test(value) &&
                !Number.isNaN(date.getTime()) &&
                date.toISOString().slice(0, 10) === value;

            const today =
                new Date().toISOString().slice(0, 10);

            return isValid && value <= today;
        },

        {
            message: "Enter a valid date of birth"
        }
    )
});

export type ProfileFormData =
    z.infer<typeof profileSchema>;

export const profileImageSchema = z.instanceof(File)

    .refine(
        file => file.size > 0,
        "Image cannot be empty"
    )

    .refine(
        file => file.size <= 5 * 1024 * 1024,
        "Image must be less than or equal to 5 MB"
    )

    .refine(
        file => [
            "image/jpeg",
            "image/png",
            "image/webp"
        ].includes(file.type),

        "Only JPG, PNG and WebP images are allowed"
    );