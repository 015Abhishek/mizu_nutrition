import { z } from "zod";

/** Returns the 10-digit Indian mobile number, or null when the input is not one. */
export function normaliseIndianMobile(input: string): string | null {
  let digits = input.replace(/[\s\-()]/g, "");
  if (digits.startsWith("+91")) digits = digits.slice(3);
  else if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

/** True when an ISO date (yyyy-mm-dd) is before the given ISO "today". */
export function isPastDate(isoDate: string, todayIso: string): boolean {
  return isoDate < todayIso;
}

const name = z.string().trim().min(2, "Please enter your full name").max(100, "Name is too long");
const mobile = z
  .string()
  .trim()
  .refine((v) => normaliseIndianMobile(v) !== null, "Enter a valid 10-digit Indian mobile number");
const email = z
  .string()
  .trim()
  .max(255)
  .refine((v) => v === "" || z.email().safeParse(v).success, "Enter a valid email address");
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const consent = z.boolean().refine((v) => v, "Please accept the privacy notice to continue");
const consultationType = z.enum(["online", "clinic"], { message: "Choose a consultation type" });

export const enquirySchema = z.object({
  fullName: name,
  mobile,
  email,
  healthGoal: z.string().trim().max(120),
  consultationType,
  preferredDate: z.union([z.literal(""), isoDate]),
  message: z.string().trim().max(1000, "Message is too long"),
  consent,
  // Honeypot: real visitors leave this empty.
  website: z.string().max(0),
});
export type EnquiryInput = z.infer<typeof enquirySchema>;

export const appointmentSchema = z.object({
  fullName: name,
  mobile,
  email,
  service: z.string().trim().min(1).max(120),
  consultationType,
  preferredDate: isoDate,
  preferredTime: z.string().trim().min(1).max(40),
  notes: z.string().trim().max(1000, "Notes are too long"),
  consent,
  website: z.string().max(0),
});
export type AppointmentInput = z.infer<typeof appointmentSchema>;

export type LeadStatus = "ok" | "duplicate" | "rate_limited" | "invalid" | "error";
