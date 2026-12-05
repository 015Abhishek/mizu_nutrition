import { describe, expect, it } from "vitest";
import { enquirySchema, isPastDate, normaliseIndianMobile } from "@/lib/lead-schemas";
import { buildWhatsAppUrl, messageForPath, programmeWhatsAppMessage } from "@/lib/whatsapp";

describe("Indian mobile number validation", () => {
  it("accepts 10-digit numbers with or without +91", () => {
    expect(normaliseIndianMobile("9876543210")).toBe("9876543210");
    expect(normaliseIndianMobile("+91 98765 43210")).toBe("9876543210");
    expect(normaliseIndianMobile("09876543210")).toBe("9876543210");
  });
  it("rejects short, landline-style and non-Indian numbers", () => {
    expect(normaliseIndianMobile("12345")).toBeNull();
    expect(normaliseIndianMobile("5876543210")).toBeNull();
    expect(normaliseIndianMobile("+91")).toBeNull();
  });
});

describe("enquiry form rules", () => {
  const base = { fullName: "Asha Patel", mobile: "9876543210", email: "", healthGoal: "", consultationType: "online", preferredDate: "", message: "", consent: true, website: "" };
  it("accepts an enquiry with only the required fields", () => {
    expect(enquirySchema.safeParse(base).success).toBe(true);
  });
  it("requires privacy consent", () => {
    expect(enquirySchema.safeParse({ ...base, consent: false }).success).toBe(false);
  });
  it("rejects a filled spam trap", () => {
    expect(enquirySchema.safeParse({ ...base, website: "http://spam" }).success).toBe(false);
  });
});

describe("booking dates", () => {
  it("does not allow past dates", () => {
    expect(isPastDate("2026-12-04", "2026-12-05")).toBe(true);
    expect(isPastDate("2026-12-05", "2026-12-05")).toBe(false);
  });
});

describe("WhatsApp messages", () => {
  it("names the service on a service page", () => {
    expect(messageForPath("/services/pcos-pcod-nutrition")).toBe(
      "Hello Misu The Diet Guru, I would like to enquire about your PCOS nutrition consultation. Please share the consultation details.",
    );
  });
  it("uses the default message elsewhere", () => {
    expect(messageForPath("/about")).toBe(
      "Hello Misu The Diet Guru, I would like to know more about your personalised nutrition consultation. Please share the details.",
    );
  });
  it("names the selected programme", () => {
    expect(programmeWhatsAppMessage("three-month wellness programme")).toBe(
      "Hello Misu The Diet Guru, I would like to know more about your three-month wellness programme.",
    );
  });
  it("URL-encodes the message and hides the link without a number", () => {
    expect(buildWhatsAppUrl("919876543210", "Hi there & hello")).toBe("https://wa.me/919876543210?text=Hi%20there%20%26%20hello");
    expect(buildWhatsAppUrl("+91", "Hi")).toBeNull();
  });
});
