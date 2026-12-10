import { sendBrevoNotification } from "./brevo.server";
import type { LeadStatus } from "./lead-schemas";

async function sendToGoogleSheet(row: Record<string, string | null | undefined>): Promise<void> {
  const webhookUrl = process.env["GOOGLE_SHEETS_WEBHOOK_URL"]?.trim();
  if (!webhookUrl) return;

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(row),
    });
    if (!res.ok) {
      console.error("[sheets] Failed to append row", { status: res.status });
    }
  } catch (err) {
    console.error("[sheets] Network error appending row", err);
  }
}

export type EnquiryPayload = {
  fullName: string;
  mobileNumber: string;
  email: string | null;
  serviceInterest: string | null;
  consultationType: "online" | "clinic";
  preferredDate: string | null;
  message: string | null;
  privacyConsent: boolean;
};

export type AppointmentPayload = {
  fullName: string;
  mobileNumber: string;
  email: string | null;
  selectedService: string;
  consultationType: "online" | "clinic";
  preferredDate: string;
  preferredTime: string;
  notes: string | null;
  privacyConsent: boolean;
};

/**
 * Server handler for enquiry submissions — validates and sends a Brevo notification email.
 */
export async function handleEnquirySubmission(payload: EnquiryPayload): Promise<LeadStatus> {
  if (!payload.privacyConsent || !payload.mobileNumber) {
    return "invalid";
  }

  await Promise.all([
    sendBrevoNotification({
      subject: `New Enquiry: ${payload.fullName}`,
      replyToEmail: payload.email,
      replyToName: payload.fullName,
      rows: [
        { label: "Full Name", value: payload.fullName },
        { label: "Mobile", value: payload.mobileNumber },
        { label: "Email", value: payload.email },
        { label: "Consultation Type", value: payload.consultationType },
        { label: "Health Goal / Service", value: payload.serviceInterest },
        { label: "Preferred Date", value: payload.preferredDate },
        { label: "Message", value: payload.message },
      ],
    }),
    sendToGoogleSheet({
      type: "Enquiry",
      fullName: payload.fullName,
      mobileNumber: payload.mobileNumber,
      email: payload.email ?? "",
      serviceOrGoal: payload.serviceInterest ?? "",
      preferredDate: payload.preferredDate ?? "",
      preferredTime: "",
      messageOrNotes: payload.message ?? "",
    }),
  ]);

  return "ok";
}

/**
 * Server handler for consultation booking requests — validates and sends a Brevo notification email.
 */
export async function handleAppointmentSubmission(payload: AppointmentPayload): Promise<LeadStatus> {
  if (!payload.privacyConsent || !payload.mobileNumber) {
    return "invalid";
  }

  await Promise.all([
    sendBrevoNotification({
      subject: `New Consultation Request: ${payload.fullName}`,
      replyToEmail: payload.email,
      replyToName: payload.fullName,
      rows: [
        { label: "Full Name", value: payload.fullName },
        { label: "Mobile", value: payload.mobileNumber },
        { label: "Email", value: payload.email },
        { label: "Selected Service", value: payload.selectedService },
        { label: "Consultation Type", value: payload.consultationType },
        { label: "Preferred Date", value: payload.preferredDate },
        { label: "Preferred Time", value: payload.preferredTime },
        { label: "Notes", value: payload.notes },
      ],
    }),
    sendToGoogleSheet({
      type: "Appointment",
      fullName: payload.fullName,
      mobileNumber: payload.mobileNumber,
      email: payload.email ?? "",
      serviceOrGoal: payload.selectedService,
      preferredDate: payload.preferredDate,
      preferredTime: payload.preferredTime,
      messageOrNotes: payload.notes ?? "",
    }),
  ]);

  return "ok";
}
