// Central conversion tracking. Events are only forwarded when a tag manager has been
// loaded (IDs live in src/config/site.ts). Never pass names, phone numbers, emails,
// health goals or other personal details as parameters.
export type TrackEvent =
  | "book_consultation_click"
  | "whatsapp_click"
  | "phone_click"
  | "enquiry_form_start"
  | "enquiry_form_submitted"
  | "appointment_request_submitted"
  | "programme_selected";

export function track(event: TrackEvent, params: Record<string, string> = {}): void {
  if (typeof window === "undefined") return;
  const layer = (window as unknown as { dataLayer?: unknown[] }).dataLayer;
  if (Array.isArray(layer)) layer.push({ event, ...params });
}
