import { z } from "zod";

export const reservationSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, "Full name is required")
    .refine(
      (value) => {
        const parts = value.split(/\s+/).filter(Boolean);

        return parts.length >= 2;
      },
      {
        message: "Please enter at least a first and last name",
      },
    ),
  email: z.email("Please enter a valid email address"),
  phone: z
    .string()
    .trim()
    .min(1, "Phone is required")
    .regex(/^\+[1-9]\d{7,14}$/, {
      message: "Use the international format, e.g. +5511999999999",
    }),
});

export type ReservationValues = z.infer<typeof reservationSchema>;
