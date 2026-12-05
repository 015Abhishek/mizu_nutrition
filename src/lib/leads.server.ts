import { createClient } from "@supabase/supabase-js";
import type { LeadStatus } from "./lead-schemas";

// Stored requests are written through database functions that validate, de-duplicate
// and rate-limit. Visitors can never read the tables.
export async function callLeadFunction(fn: string, args: Record<string, unknown>): Promise<LeadStatus> {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) return "error";
  const client = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });
  const { data, error } = await client.rpc(fn, args);
  if (error) {
    console.error(`${fn} failed`, error.message);
    return "error";
  }
  return data === "ok" || data === "duplicate" || data === "rate_limited" || data === "invalid" ? data : "error";
}
