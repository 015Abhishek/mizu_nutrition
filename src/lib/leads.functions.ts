import { createServerFn } from "@tanstack/react-start";
import { appointmentSchema, enquirySchema, normaliseIndianMobile, type LeadStatus } from "./lead-schemas";
import { callLeadFunction } from "./leads.server";

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((d) => enquirySchema.parse(d))
  .handler(async ({ data }): Promise<{ status: LeadStatus }> => {
    const status = await callLeadFunction("submit_enquiry", {
      _full_name: data.fullName,
      _mobile_number: normaliseIndianMobile(data.mobile),
      _email: data.email || null,
      _service_interest: data.healthGoal || null,
      _consultation_type: data.consultationType,
      _preferred_date: data.preferredDate || null,
      _message: data.message || null,
      _privacy_consent: data.consent,
    });
    return { status };
  });

export const submitAppointmentRequest = createServerFn({ method: "POST" })
  .inputValidator((d) => appointmentSchema.parse(d))
  .handler(async ({ data }): Promise<{ status: LeadStatus }> => {
    const status = await callLeadFunction("submit_appointment_request", {
      _full_name: data.fullName,
      _mobile_number: normaliseIndianMobile(data.mobile),
      _email: data.email || null,
      _selected_service: data.service,
      _consultation_type: data.consultationType,
      _preferred_date: data.preferredDate,
      _preferred_time: data.preferredTime,
      _notes: data.notes || null,
      _privacy_consent: data.consent,
    });
    return { status };
  });
