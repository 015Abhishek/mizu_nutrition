import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { CircleCheck, Loader2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";

import { ctaClass } from "@/components/common/cta";
import { coreServices } from "@/data/services";
import { enquirySchema, type EnquiryInput } from "@/lib/lead-schemas";
import { submitEnquiry } from "@/lib/leads.functions";
import { track } from "@/lib/tracking";
import { ChoiceCards, Field, fieldA11y, inputClass, statusMessages } from "./fields";

export function EnquiryForm({ defaultGoal = "" }: { defaultGoal?: string }) {
  const [done, setDone] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const [today, setToday] = useState("");
  const started = useRef(false);

  useEffect(() => {
    const now = new Date();
    setToday(`${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`);
  }, []);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: "",
      mobile: "",
      email: "",
      healthGoal: defaultGoal,
      consultationType: "online",
      preferredDate: "",
      message: "",
      consent: false,
      website: "",
    },
  });

  const send = useServerFn(submitEnquiry);
  const mutation = useMutation({
    mutationFn: (values: EnquiryInput) => send({ data: values }),
    onSuccess: ({ status }) => {
      if (status === "ok") {
        track("enquiry_form_submitted");
        setDone(true);
      } else {
        setFailure(statusMessages[status]);
      }
    },
    onError: () => setFailure(statusMessages.error),
  });

  if (done) {
    return (
      <div role="status" className="rounded-2xl border border-forest/15 bg-white p-8 text-center md:p-12">
        <CircleCheck aria-hidden className="mx-auto size-12 text-forest" strokeWidth={1.5} />
        <h3 className="mt-5 font-display text-2xl font-medium text-forest">Thank you for reaching out.</h3>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          Your consultation request has been received. Our team will contact you to discuss the next steps.
        </p>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit((values) => {
        if (mutation.isPending) return;
        setFailure(null);
        mutation.mutate(values);
      })}
      onFocus={() => {
        if (!started.current) {
          started.current = true;
          track("enquiry_form_start");
        }
      }}
      className="rounded-2xl border border-forest/15 bg-white p-6 md:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="enq-name" label="Full Name" error={errors.fullName?.message}>
          <input id="enq-name" autoComplete="name" className={inputClass} {...fieldA11y("enq-name", errors.fullName?.message)} {...register("fullName")} />
        </Field>
        <Field id="enq-mobile" label="Mobile Number" error={errors.mobile?.message}>
          <input id="enq-mobile" type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile number" className={inputClass} {...fieldA11y("enq-mobile", errors.mobile?.message)} {...register("mobile")} />
        </Field>
        <Field id="enq-email" label="Email Address" optional error={errors.email?.message}>
          <input id="enq-email" type="email" autoComplete="email" className={inputClass} {...fieldA11y("enq-email", errors.email?.message)} {...register("email")} />
        </Field>
        <Field id="enq-goal" label="Health Goal" optional error={errors.healthGoal?.message}>
          <select id="enq-goal" className={inputClass} {...register("healthGoal")}>
            <option value="">Select a goal</option>
            {coreServices.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="General wellness">General wellness</option>
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Controller
            control={control}
            name="consultationType"
            render={({ field }) => (
              <ChoiceCards
                name="enq-type"
                legend="Preferred Consultation Type"
                value={field.value}
                onChange={field.onChange}
                error={errors.consultationType?.message}
                options={[
                  { value: "online", label: "Online Consultation" },
                  { value: "clinic", label: "Clinic Consultation" },
                ]}
              />
            )}
          />
        </div>
        <Field id="enq-date" label="Preferred Date" optional error={errors.preferredDate?.message} className="sm:col-span-2">
          <input id="enq-date" type="date" min={today || undefined} className={inputClass} {...register("preferredDate")} />
        </Field>
        <Field id="enq-message" label="Message" optional error={errors.message?.message} className="sm:col-span-2">
          <textarea id="enq-message" rows={4} maxLength={1000} placeholder="Anything you would like us to know. Please do not share medical records here." className={inputClass} {...register("message")} />
        </Field>
      </div>

      {/* Spam trap: hidden from people, left empty by real visitors. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" {...register("website")} />
        </label>
      </div>

      <div className="mt-6">
        <label className="flex items-start gap-3 text-sm leading-relaxed text-ink/80">
          <input type="checkbox" className="mt-1 size-4 shrink-0 accent-forest" {...fieldA11y("enq-consent", errors.consent?.message)} {...register("consent")} />
          <span>
            I agree to be contacted about my enquiry and accept the{" "}
            <Link to="/privacy-policy" className="font-semibold text-forest underline underline-offset-4">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.consent?.message ? (
          <p id="enq-consent-error" role="alert" className="mt-2 text-sm font-medium text-destructive">
            {errors.consent.message}
          </p>
        ) : null}
      </div>

      {failure ? (
        <p role="alert" className="mt-6 rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm font-medium text-destructive">
          {failure}
        </p>
      ) : null}

      <button type="submit" disabled={mutation.isPending} className={ctaClass("primary", "mt-8 w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto")}>
        {mutation.isPending ? <Loader2 aria-hidden className="size-4 animate-spin" /> : null}
        {mutation.isPending ? "Sending…" : "Book My Consultation"}
      </button>
    </form>
  );
}
