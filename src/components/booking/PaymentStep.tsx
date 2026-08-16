"use client";

import { useState } from "react";
import { CreditCard, ShieldCheck, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { DEPOSIT_CENTS, type BookingFormState } from "./types";

const inputClass =
  "w-full rounded-lg border border-slate/25 px-4 py-2.5 text-ink outline-none focus:border-blue";

export function PaymentStep({
  state,
  onChange,
  onNext,
  onBack,
}: {
  state: BookingFormState;
  onChange: (patch: Partial<BookingFormState>) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  const [cardNumber, setCardNumber] = useState("4242 4242 4242 4242");
  const [expiry, setExpiry] = useState("12/28");
  const [cvc, setCvc] = useState("123");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isEmergency = state.urgency === "EMERGENCY";
  const amountCents = isEmergency ? 0 : DEPOSIT_CENTS;

  async function pay() {
    setLoading(true);
    setError(null);
    const res = await fetch("/api/payments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amountCents, cardNumber, expiry, cvc }),
    });
    const data = await res.json();
    setLoading(false);
    if (!data.success) {
      setError(data.error ?? "Payment failed.");
      return;
    }
    onChange({
      payment: { amountCents: data.amountCents, stubReference: data.stubReference, cardLastFour: data.cardLastFour },
    });
    onNext();
  }

  function skip() {
    onChange({ payment: null });
    onNext();
  }

  return (
    <div className="space-y-6">
      <h2 className="font-display text-xl font-bold text-ink">Secure your appointment</h2>

      {isEmergency ? (
        <p className="rounded-lg bg-mist px-4 py-3 text-sm text-slate">
          No deposit is required for emergency dispatch — you'll settle payment with the plumber once the
          job is done.
        </p>
      ) : (
        <>
          <div className="flex items-center gap-2 rounded-lg bg-amber/10 px-4 py-2.5 text-sm font-medium text-amber">
            <ShieldCheck className="h-4 w-4" />
            Test mode — this is a simulated charge. No real payment is processed and no card data is stored.
          </div>

          <div className="rounded-2xl border border-slate/15 bg-white p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-semibold text-ink">Refundable booking deposit</span>
              <span className="font-display text-xl font-bold text-ink">${(amountCents / 100).toFixed(2)}</span>
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-ink">Card number</label>
                <div className="relative">
                  <CreditCard className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-light" />
                  <input
                    className={`${inputClass} pl-10`}
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-ink">Expiry (MM/YY)</label>
                  <input className={inputClass} value={expiry} onChange={(e) => setExpiry(e.target.value)} />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-ink">CVC</label>
                  <input className={inputClass} value={cvc} onChange={(e) => setCvc(e.target.value)} />
                </div>
              </div>
            </div>
            {error && <p className="mt-3 text-sm text-accent">{error}</p>}
          </div>
        </>
      )}

      <div className="flex flex-wrap gap-3">
        <Button variant="outline" size="lg" onClick={onBack}>
          Back
        </Button>
        {isEmergency ? (
          <Button variant="accent" size="lg" onClick={skip}>
            Continue
          </Button>
        ) : (
          <>
            <Button variant="accent" size="lg" onClick={pay} disabled={loading}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : `Pay $${(amountCents / 100).toFixed(2)} Deposit`}
            </Button>
            <Button variant="ghost" size="lg" onClick={skip} disabled={loading}>
              Skip for now, pay on arrival
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
