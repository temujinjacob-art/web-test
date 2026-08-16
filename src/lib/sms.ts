// STUB SMS sender. No real SMS provider (e.g. Twilio) is wired up — this
// simulates sending a text and always "succeeds" so the notification
// feature is fully visible end-to-end. Swapping in a real provider later
// means replacing only the body of `sendSms`.

export type SmsSendResult = {
  status: "SENT" | "FAILED";
};

export async function sendSms(toPhone: string, message: string): Promise<SmsSendResult> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  console.log(`[sms-stub] to=${toPhone} message="${message}"`);
  return { status: "SENT" };
}

export function bookingConfirmationMessage(params: {
  businessName: string;
  serviceName: string;
  dateLabel: string;
  timeSlot: string;
}): string {
  return `${params.businessName}: You're booked for ${params.serviceName} on ${params.dateLabel}, ${params.timeSlot}. Reply STOP to opt out.`;
}
