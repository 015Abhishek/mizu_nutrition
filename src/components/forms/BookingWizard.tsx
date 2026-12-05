import { useMutation } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { format, startOfDay } from "date-fns";
import { ArrowLeft, Check, CircleCheck, Loader2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { CtaArrow, ctaClass } from "@/components/common/cta";
import { Calendar } from "@/components/ui/calendar";
import { site } from "@/config/site";
import { services } from "@/data/services";
import { appointmentSchema, type AppointmentInput } from "@/lib/lead-schemas";
import { submitAppointmentRequest } from "@/lib/leads.functions";
import { track } from "@/lib/tracking";
import { cn } from "@/lib/utils";
import { ChoiceCards, Field, fieldA11y, inputClass, statusMessages } from "./fields";

const stepNames = ["Service", "Consultation", "Date & Time", "Your Details", "Review"] as const;
const times = ["Morning", "Afternoon", "Evening"] as const;
const typeLabels = { online: "Online Consultation", clinic: `Clinic Consultation in ${site.city}` } as const;

type Draft = {
  service: string;
  consultationType: "online" | "clinic" | "";
  date: Date | undefined;
  time: string;
  fullName: string;
  mobile: string;
  email: string;
  notes: string;
  consent: boolean;
  website: string;
};

export function BookingWizard({ initialService = "" }: { initialService?: string }) {
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<Draft>({
    service: services.find((s) => s.slug === initialService)?.title ?? "",
    consultationType: "",
    date: undefined,
    time: "",
    fullName: "",
    mobile: "",
    email: "",
    notes: "",
    consent: false,
    website: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [failure, setFailure] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  const set = <K extends keyof Draft>(key: K, value: Draft[K]) => setDraft((d) => ({ ...d, [key]: value }));

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    heading.current?.focus();
  }, [step, done]);

  const payload = (): AppointmentInput | null => {
    if (!draft.date || draft.consultationType === "") return null;
    return {
      fullName: draft.fullName,
      mobile: draft.mobile,
      email: draft.email,
      service: draft.service,
      consultationType: draft.consultationType,
      preferredDate: format(draft.date, "yyyy-MM-dd"),
      preferredTime: draft.time,
      notes: draft.notes,
      consent: draft.consent,
      website: draft.website,
    };
  };

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    if (step === 0 && !draft.service) next["service"] = "Please choose a nutrition service";
    if (step === 1 && !draft.consultationType) next["consultationType"] = "Please choose a consultation type";
    if (step === 2) {
      if (!draft.date) next["date"] = "Please choose a preferred date";
      if (!draft.time) next["time"] = "Please choose a preferred time";
    }
    if (step === 3) {
      const data = payload();
      const result = data ? appointmentSchema.safeParse(data) : null;
      if (result && !result.success) {
        for (const issue of result.error.issues) {
          const key = String(issue.path[0] ?? "form");
          next[key] ??= issue.message;
        }
      }
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const send = useServerFn(submitAppointmentRequest);
  const mutation = useMutation({
    mutationFn: (values: AppointmentInput) => send({ data: values }),
    onSuccess: ({ status }) => {
      if (status === "ok") {
        track("appointment_request_submitted");
        setDone(true);
      } else {
        setFailure(statusMessages[status]);
      }
    },
    onError: () => setFailure(statusMessages.error),
  });

  const submit = () => {
    const data = payload();
    if (!data || mutation.isPending) return;
    setFailure(null);
    mutation.mutate(data);
  };

  const summary = [
    { label: "Nutrition service", value: draft.service },
    { label: "Consultation type", value: draft.consultationType ? typeLabels[draft.consultationType] : "" },
    { label: "Preferred date", value: draft.date ? format(draft.date, "EEEE, d MMMM yyyy") : "" },
    { label: "Preferred time", value: draft.time },
    { label: "Name", value: draft.fullName },
    { label: "Mobile", value: draft.mobile },
    ...(draft.email ? [{ label: "Email", value: draft.email }] : []),
    ...(draft.notes ? [{ label: "Notes", value: draft.notes }] : []),
  ];

  if (done) {
    return (
      <div role="status" className="rounded-3xl bg-white p-8 text-center shadow-soft md:p-14">
        <CircleCheck aria-hidden className="mx-auto size-14 text-forest" strokeWidth={1.5} />
        <h2 ref={heading} tabIndex={-1} className="mt-6 text-h3 font-medium text-forest outline-hidden">
          Your consultation request has been received.
        </h2>
        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
          Thank you, {draft.fullName.trim().split(" ")[0]}. This is a request for your preferred time, not a confirmed
          appointment. Our team will contact you to confirm the details.
        </p>
        <dl className="mx-auto mt-8 max-w-md divide-y divide-forest/10 text-left">
          {summary.slice(0, 4).map((row) => (
            <div key={row.label} className="flex justify-between gap-6 py-3">
              <dt className="text-sm text-muted-foreground">{row.label}</dt>
              <dd className="text-right font-medium text-ink">{row.value}</dd>
            </div>
          ))}
        </dl>
        <Link to="/" className={ctaClass("primary", "mt-10")}>
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-white p-6 shadow-soft md:p-10">
      <ol aria-label="Booking progress" className="grid grid-cols-5 gap-2">
        {stepNames.map((name, i) => (
          <li key={name} aria-current={i === step ? "step" : undefined}>
            <span className={cn("block h-1.5 rounded-full transition-colors duration-500", i <= step ? "bg-forest" : "bg-forest/15")} />
            <span className={cn("mt-2 hidden text-xs font-semibold sm:block", i === step ? "text-forest" : "text-muted-foreground")}>
              {i < step ? <Check aria-hidden className="mr-1 inline size-3" /> : null}
              {name}
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-sm font-semibold text-coral-deep">
        Step {step + 1} of {stepNames.length}
      </p>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-2 min-h-[20rem]"
        >
          {step === 0 ? (
            <>
              <h2 ref={heading} tabIndex={-1} className="text-h3 font-medium text-forest outline-hidden">Select your service</h2>
              <div className="mt-6">
                <ChoiceCards
                  name="service"
                  legend="Nutrition service"
                  value={draft.service}
                  onChange={(v) => set("service", v)}
                  error={errors["service"]}
                  options={services.map((s) => ({ value: s.title, label: s.title }))}
                />
              </div>
            </>
          ) : null}

          {step === 1 ? (
            <>
              <h2 ref={heading} tabIndex={-1} className="text-h3 font-medium text-forest outline-hidden">Choose consultation type</h2>
              <div className="mt-6">
                <ChoiceCards
                  name="consultationType"
                  legend="How would you like to consult?"
                  value={draft.consultationType}
                  onChange={(v) => set("consultationType", v)}
                  error={errors["consultationType"]}
                  options={[
                    { value: "online", label: typeLabels.online, hint: "Consult from wherever you are" },
                    { value: "clinic", label: typeLabels.clinic, hint: "Meet in person at the clinic" },
                  ]}
                />
              </div>
            </>
          ) : null}

          {step === 2 ? (
            <>
              <h2 ref={heading} tabIndex={-1} className="text-h3 font-medium text-forest outline-hidden">Select preferred date &amp; time</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                This is your preferred time, not a confirmed slot. We will contact you to confirm availability.
              </p>
              <div className="mt-6 grid gap-8 md:grid-cols-[auto_minmax(0,1fr)]">
                <div>
                  <Calendar
                    mode="single"
                    selected={draft.date}
                    onSelect={(d) => set("date", d)}
                    disabled={{ before: startOfDay(new Date()) }}
                    startMonth={new Date()}
                    className="rounded-xl border border-input"
                  />
                  {errors["date"] ? (
                    <p role="alert" className="mt-2 text-sm font-medium text-destructive">{errors["date"]}</p>
                  ) : null}
                </div>
                <ChoiceCards
                  name="time"
                  legend="Preferred time of day"
                  columns="grid-cols-1"
                  value={draft.time}
                  onChange={(v) => set("time", v)}
                  error={errors["time"]}
                  options={times.map((t) => ({ value: t, label: t }))}
                />
              </div>
            </>
          ) : null}

          {step === 3 ? (
            <>
              <h2 ref={heading} tabIndex={-1} className="text-h3 font-medium text-forest outline-hidden">Your contact information</h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <Field id="bk-name" label="Full Name" error={errors["fullName"]}>
                  <input id="bk-name" autoComplete="name" value={draft.fullName} onChange={(e) => set("fullName", e.target.value)} className={inputClass} {...fieldA11y("bk-name", errors["fullName"])} />
                </Field>
                <Field id="bk-mobile" label="Mobile Number" error={errors["mobile"]}>
                  <input id="bk-mobile" type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile number" value={draft.mobile} onChange={(e) => set("mobile", e.target.value)} className={inputClass} {...fieldA11y("bk-mobile", errors["mobile"])} />
                </Field>
                <Field id="bk-email" label="Email Address" optional error={errors["email"]} className="sm:col-span-2">
                  <input id="bk-email" type="email" autoComplete="email" value={draft.email} onChange={(e) => set("email", e.target.value)} className={inputClass} {...fieldA11y("bk-email", errors["email"])} />
                </Field>
                <Field id="bk-notes" label="Additional Notes" optional error={errors["notes"]} className="sm:col-span-2">
                  <textarea id="bk-notes" rows={3} maxLength={1000} placeholder="Please do not share medical records here." value={draft.notes} onChange={(e) => set("notes", e.target.value)} className={inputClass} />
                </Field>
              </div>
              <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden">
                <label>
                  Website
                  <input tabIndex={-1} autoComplete="off" value={draft.website} onChange={(e) => set("website", e.target.value)} />
                </label>
              </div>
              <label className="mt-6 flex items-start gap-3 text-sm leading-relaxed text-ink/80">
                <input type="checkbox" checked={draft.consent} onChange={(e) => set("consent", e.target.checked)} className="mt-1 size-4 shrink-0 accent-forest" />
                <span>
                  I agree to be contacted about my request and accept the{" "}
                  <Link to="/privacy-policy" className="font-semibold text-forest underline underline-offset-4">Privacy Policy</Link>.
                </span>
              </label>
              {errors["consent"] ? (
                <p role="alert" className="mt-2 text-sm font-medium text-destructive">{errors["consent"]}</p>
              ) : null}
            </>
          ) : null}

          {step === 4 ? (
            <>
              <h2 ref={heading} tabIndex={-1} className="text-h3 font-medium text-forest outline-hidden">Review &amp; submit</h2>
              <dl className="mt-6 divide-y divide-forest/10 rounded-2xl bg-offwhite px-6">
                {summary.map((row) => (
                  <div key={row.label} className="grid gap-1 py-4 sm:grid-cols-[12rem_minmax(0,1fr)]">
                    <dt className="text-sm text-muted-foreground">{row.label}</dt>
                    <dd className="font-medium break-words text-ink">{row.value}</dd>
                  </div>
                ))}
              </dl>
              {failure ? (
                <p role="alert" className="mt-6 rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm font-medium text-destructive">{failure}</p>
              ) : null}
            </>
          ) : null}
        </motion.div>
      </AnimatePresence>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-forest/10 pt-6">
        {step > 0 ? (
          <button type="button" onClick={() => { setErrors({}); setStep((s) => s - 1); }} className={ctaClass("outline")}>
            <ArrowLeft aria-hidden className="size-4" />
            Back
          </button>
        ) : (
          <span />
        )}
        {step < 4 ? (
          <button type="button" onClick={() => { if (validate()) setStep((s) => s + 1); }} className={ctaClass("primary")}>
            Continue
            <CtaArrow />
          </button>
        ) : (
          <button type="button" onClick={submit} disabled={mutation.isPending} className={ctaClass("primary", "disabled:cursor-not-allowed disabled:opacity-70")}>
            {mutation.isPending ? <Loader2 aria-hidden className="size-4 animate-spin" /> : null}
            {mutation.isPending ? "Sending…" : "Submit Consultation Request"}
          </button>
        )}
      </div>
    </div>
  );
}
