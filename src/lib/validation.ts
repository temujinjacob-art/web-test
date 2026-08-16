import { z } from "zod";
import { URGENCY_VALUES } from "@/lib/types";
import { TIME_SLOTS } from "@/lib/availability";

export const bookingSchema = z
  .object({
    serviceSlug: z.string().min(1),
    serviceName: z.string().min(1),
    name: z.string().trim().min(2, "Enter your full name."),
    phone: z.string().trim().min(7, "Enter a valid phone number."),
    email: z.string().trim().email("Enter a valid email."),
    address: z.string().trim().min(5, "Enter your service address."),
    zip: z.string().trim().min(4, "Enter your ZIP code."),
    urgency: z.enum(URGENCY_VALUES as [string, ...string[]]),
    description: z.string().trim().min(10, "Tell us a bit more about the issue."),
    date: z.string().nullable(),
    timeSlot: z.enum([...TIME_SLOTS] as [string, ...string[]]).nullable(),
    smsOptIn: z.boolean(),
    photos: z.array(z.object({ filename: z.string(), url: z.string() })).max(6),
    payment: z
      .object({
        amountCents: z.number().int().nonnegative(),
        stubReference: z.string().min(1),
        cardLastFour: z.string().length(4),
      })
      .nullable()
      .optional(),
  })
  .refine((data) => data.urgency === "EMERGENCY" || (data.date && data.timeSlot), {
    message: "Choose a date and time slot.",
    path: ["date"],
  });

export const depositSchema = z.object({
  amountCents: z.number().int().positive(),
  cardNumber: z.string().min(1),
  expiry: z.string().min(1),
  cvc: z.string().min(1),
});
