import { createServerFn } from "@tanstack/react-start";
import { appointmentSchema, enquirySchema, normaliseIndianMobile, type LeadStatus } from "./lead-schemas";
import { handleAppointmentSubmission, handleEnquirySubmission } from "./leads.server";

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((d) => enquirySchema.parse(d))
  .handler(async ({ data }): Promise<{ status: LeadStatus }> => {
    const mobileNumber = normaliseIndianMobile(data.mobile);
    if (!mobileNumber) return { status: "invalid" };

    const status = await handleEnquirySubmission({
      fullName: data.fullName,
      mobileNumber,
      email: data.email || null,
      serviceInterest: data.healthGoal || null,
      consultationType: data.consultationType,
      preferredDate: data.preferredDate || null,
      message: data.message || null,
      privacyConsent: data.consent,
    });
    return { status };
  });

export const submitAppointmentRequest = createServerFn({ method: "POST" })
  .inputValidator((d) => appointmentSchema.parse(d))
  .handler(async ({ data }): Promise<{ status: LeadStatus }> => {
    const mobileNumber = normaliseIndianMobile(data.mobile);
    if (!mobileNumber) return { status: "invalid" };

    const status = await handleAppointmentSubmission({
      fullName: data.fullName,
      mobileNumber,
      email: data.email || null,
      selectedService: data.service,
      consultationType: data.consultationType,
      preferredDate: data.preferredDate,
      preferredTime: data.preferredTime,
      notes: data.notes || null,
      privacyConsent: data.consent,
    });
    return { status };
  });
