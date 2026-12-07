import type { LeadStatus } from "./lead-schemas";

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
 * Placeholder server handler for enquiry submissions.
 * TODO: Connect your preferred database, email service (e.g. Resend/SMTP), or webhook here.
 */
export async function handleEnquirySubmission(payload: EnquiryPayload): Promise<LeadStatus> {
  if (!payload.privacyConsent || !payload.mobileNumber) {
    return "invalid";
  }
  console.info("[leads] Enquiry request validated", {
    consultationType: payload.consultationType,
    serviceInterest: payload.serviceInterest,
    preferredDate: payload.preferredDate,
  });
  return "ok";
}

/**
 * Placeholder server handler for consultation booking requests.
 * TODO: Connect your preferred database, email service (e.g. Resend/SMTP), or webhook here.
 */
export async function handleAppointmentSubmission(payload: AppointmentPayload): Promise<LeadStatus> {
  if (!payload.privacyConsent || !payload.mobileNumber) {
    return "invalid";
  }
  console.info("[leads] Appointment request validated", {
    consultationType: payload.consultationType,
    selectedService: payload.selectedService,
    preferredDate: payload.preferredDate,
    preferredTime: payload.preferredTime,
  });
  return "ok";
}
