import { parseISO, startOfDay } from "date-fns";
import { z } from "zod";

export const searchSchema = z
  .object({
    checkIn: z
      .string()
      .min(1, "Date must be informed")
      .refine(
        (date) => {
          const parsedDate = parseISO(date);
          return startOfDay(parsedDate) >= startOfDay(new Date());
        },
        {
          message: "Please insert a valid Check-in date",
        },
      ),
    checkOut: z.string().min(1, "Date must be informed"),
  })
  .refine(
    (data) => {
      const checkInDate = parseISO(data.checkIn);
      const checkOutDate = parseISO(data.checkOut);

      return startOfDay(checkOutDate) > startOfDay(checkInDate);
    },
    {
      message: "Check-out date must be after check-in date",
      path: ["checkOut"],
    },
  );

export type SearchValues = z.infer<typeof searchSchema>;
