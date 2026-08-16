"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { StepIndicator } from "./StepIndicator";
import { ServiceStep } from "./ServiceStep";
import { ScheduleStep } from "./ScheduleStep";
import { DetailsStep } from "./DetailsStep";
import { PaymentStep } from "./PaymentStep";
import { ReviewStep } from "./ReviewStep";
import { ConfirmationStep } from "./ConfirmationStep";
import { createInitialState, type BookingFormState } from "./types";
import { getServiceBySlug } from "@/lib/content";

const SCHEDULED_LABELS = ["Service", "Schedule", "Details", "Deposit", "Review"];
const EMERGENCY_LABELS = ["Service", "Details", "Deposit", "Review"];

export function BookingWizard({ initialServiceSlug }: { initialServiceSlug: string | null }) {
  const initialService = initialServiceSlug ? getServiceBySlug(initialServiceSlug) : undefined;
  const [state, setState] = useState<BookingFormState>(
    createInitialState(initialService?.slug ?? null, initialService?.name ?? "")
  );
  const [step, setStep] = useState(1);
  const [confirmation, setConfirmation] = useState<{ id: string; dateLabel: string; timeSlot: string } | null>(
    null
  );

  const isEmergency = state.urgency === "EMERGENCY";
  const labels = isEmergency ? EMERGENCY_LABELS : SCHEDULED_LABELS;
  const totalSteps = labels.length;

  function patch(p: Partial<BookingFormState>) {
    setState((prev) => ({ ...prev, ...p }));
  }

  // Scheduled flow steps: 1 service, 2 schedule, 3 details, 4 payment, 5 review
  // Emergency flow steps: 1 service, 2 details, 3 payment, 4 review (schedule skipped)
  function next() {
    setStep((s) => s + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function back() {
    setStep((s) => Math.max(1, s - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const displayStep = confirmation ? totalSteps : step;

  return (
    <div>
      {!confirmation && (
        <div className="mb-8">
          <StepIndicator step={displayStep} total={totalSteps} labels={labels} />
        </div>
      )}

      <motion.div
        key={confirmation ? "done" : `${isEmergency}-${step}`}
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.25 }}
      >
        {confirmation ? (
          <ConfirmationStep result={confirmation} />
        ) : step === 1 ? (
          <ServiceStep state={state} onChange={patch} onNext={next} />
        ) : !isEmergency && step === 2 ? (
          <ScheduleStep state={state} onChange={patch} onNext={next} onBack={back} />
        ) : step === (isEmergency ? 2 : 3) ? (
          <DetailsStep state={state} onChange={patch} onNext={next} onBack={back} />
        ) : step === (isEmergency ? 3 : 4) ? (
          <PaymentStep state={state} onChange={patch} onNext={next} onBack={back} />
        ) : step === (isEmergency ? 4 : 5) ? (
          <ReviewStep
            state={state}
            onBack={back}
            onBackToSchedule={() => setStep(2)}
            onSubmitted={setConfirmation}
          />
        ) : null}
      </motion.div>
    </div>
  );
}
