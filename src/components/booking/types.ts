import type { Urgency } from "@/lib/types";

export type UploadedPhoto = { filename: string; url: string };

export type PaymentResult = {
  amountCents: number;
  stubReference: string;
  cardLastFour: string;
};

export type BookingFormState = {
  serviceSlug: string;
  serviceName: string;
  urgency: Urgency;
  date: string | null;
  timeSlot: string | null;
  name: string;
  phone: string;
  email: string;
  address: string;
  zip: string;
  description: string;
  photos: UploadedPhoto[];
  smsOptIn: boolean;
  payment: PaymentResult | null;
};

export const DEPOSIT_CENTS = 5000;

export function createInitialState(initialServiceSlug: string | null, serviceName: string): BookingFormState {
  return {
    serviceSlug: initialServiceSlug ?? "",
    serviceName,
    urgency: "STANDARD",
    date: null,
    timeSlot: null,
    name: "",
    phone: "",
    email: "",
    address: "",
    zip: "",
    description: "",
    photos: [],
    smsOptIn: true,
    payment: null,
  };
}
