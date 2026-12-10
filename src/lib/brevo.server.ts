const BREVO_ENDPOINT = "https://api.brevo.com/v3/smtp/email";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export type BrevoEmailInput = {
  subject: string;
  replyToEmail?: string | null;
  replyToName?: string;
  rows: Array<{ label: string; value: string | null | undefined }>;
};

/**
 * Sends a transactional notification email via Brevo's v3 SMTP Email API.
 * Returns true when sent, false when skipped (missing env vars) or failed.
 */
export async function sendBrevoNotification(input: BrevoEmailInput): Promise<boolean> {
  const apiKey = process.env["BREVO_API_KEY"]?.trim();
  const senderEmail = process.env["BREVO_SENDER_EMAIL"]?.trim();
  const senderName = process.env["BREVO_SENDER_NAME"]?.trim() || "Misu The Diet Guru";
  const notifyEmail = process.env["BREVO_NOTIFY_EMAIL"]?.trim();

  if (!apiKey || !senderEmail || !notifyEmail) {
    console.warn("[brevo] Skipping email: BREVO_API_KEY, BREVO_SENDER_EMAIL, or BREVO_NOTIFY_EMAIL is not set.");
    return false;
  }

  const filledRows = input.rows.filter((r) => r.value && r.value.trim().length > 0);
  const textContent = filledRows.map((r) => `${r.label}: ${r.value}`).join("\n");
  const htmlRows = filledRows
    .map(
      (r) =>
        `<tr><td style="padding:6px 12px 6px 0;font-weight:600;color:#1F3124;vertical-align:top;">${escapeHtml(r.label)}</td><td style="padding:6px 0;color:#2E3B32;">${escapeHtml(r.value ?? "")}</td></tr>`,
    )
    .join("");

  const htmlContent = `<div style="font-family:system-ui,-apple-system,sans-serif;max-width:560px;padding:16px;border:1px solid #e2e8dc;border-radius:8px;">
    <h2 style="margin:0 0 12px;font-size:18px;color:#1B4B2A;">${escapeHtml(input.subject)}</h2>
    <table style="border-collapse:collapse;width:100%;font-size:14px;">${htmlRows}</table>
  </div>`;

  const body: Record<string, unknown> = {
    sender: { name: senderName, email: senderEmail },
    to: [{ email: notifyEmail }],
    subject: input.subject,
    htmlContent,
    textContent,
  };

  if (input.replyToEmail) {
    body["replyTo"] = {
      email: input.replyToEmail,
      ...(input.replyToName ? { name: input.replyToName } : {}),
    };
  }

  try {
    const res = await fetch(BREVO_ENDPOINT, {
      method: "POST",
      headers: {
        accept: "application/json",
        "content-type": "application/json",
        "api-key": apiKey,
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      console.error("[brevo] Failed to send email", { status: res.status, body: errText });
      return false;
    }

    return true;
  } catch (err) {
    console.error("[brevo] Network error sending email", err);
    return false;
  }
}
