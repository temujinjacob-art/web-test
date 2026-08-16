export type Urgency = "STANDARD" | "URGENT" | "EMERGENCY";
export type BookingStatus = "PENDING" | "CONFIRMED" | "COMPLETED" | "CANCELLED";
export type PaymentStatus = "PENDING" | "SUCCEEDED" | "FAILED";
export type SmsStatus = "QUEUED" | "SENT" | "FAILED";

export const URGENCY_VALUES: Urgency[] = ["STANDARD", "URGENT", "EMERGENCY"];
export const URGENCY_LABELS: Record<Urgency, string> = {
  STANDARD: "Standard — within the next few days",
  URGENT: "Urgent — today or tomorrow if possible",
  EMERGENCY: "Emergency — active leak / no water / flooding",
};
