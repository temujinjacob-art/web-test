import { nanoid } from "nanoid";

// STUB payment processor. No real payment gateway is wired up — this
// simulates a deposit charge so the flow and UI are fully visible and
// demoable. Swapping in a real processor (e.g. Stripe) later means
// replacing only the body of `processDeposit`, not the API contract.

export type DepositInput = {
  amountCents: number;
  cardNumber: string;
  expiry: string;
  cvc: string;
};

export type DepositResult = {
  success: true;
  stubReference: string;
  cardLastFour: string;
} | {
  success: false;
  error: string;
};

export async function processDeposit(input: DepositInput): Promise<DepositResult> {
  const digitsOnly = input.cardNumber.replace(/\s+/g, "");

  if (digitsOnly.length < 12 || digitsOnly.length > 19 || !/^\d+$/.test(digitsOnly)) {
    return { success: false, error: "Enter a valid card number." };
  }
  if (!/^\d{2}\s*\/\s*\d{2}$/.test(input.expiry)) {
    return { success: false, error: "Enter expiry as MM/YY." };
  }
  if (!/^\d{3,4}$/.test(input.cvc)) {
    return { success: false, error: "Enter a valid CVC." };
  }

  // Simulate network latency of a real payment processor.
  await new Promise((resolve) => setTimeout(resolve, 900));

  return {
    success: true,
    stubReference: `stub_${nanoid(12)}`,
    cardLastFour: digitsOnly.slice(-4),
  };
}
