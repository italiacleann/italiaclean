// supabase/functions/email-dispatch/index.ts
//
// Italia Clean — Resend email dispatcher (Supabase Edge Function).
//
// The browser POSTs `{ customer, admin }` (each: { to, subject, html, replyTo? }).
// This function relays both to Resend's API. Customer is required; admin is
// optional but recommended.
//
// Required Edge Function secrets (set with `supabase secrets set …`):
//   RESEND_API_KEY    — your Resend API key (re_xxx)
//   FROM_EMAIL        — e.g. "Italia Clean <onboarding@resend.dev>"
//                        (or your verified domain sender)
//
// Deploy: `supabase functions deploy email-dispatch --no-verify-jwt`

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY") ?? "";
const FROM_EMAIL =
  Deno.env.get("FROM_EMAIL") ??
  "Italia Clean <onboarding@resend.dev>";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

interface EmailMessage {
  to: string | string[];
  subject: string;
  html: string;
  replyTo?: string;
}

interface DispatchPayload {
  customer?: EmailMessage;
  admin?: EmailMessage;
}

interface ResendResponse {
  id?: string;
  message?: string;
  name?: string;
  statusCode?: number;
}

async function sendViaResend(
  msg: EmailMessage,
): Promise<{ ok: true; id: string } | { ok: false; error: string }> {
  if (!RESEND_API_KEY) {
    return { ok: false, error: "RESEND_API_KEY not configured" };
  }
  if (!msg.to || !msg.subject || !msg.html) {
    return {
      ok: false,
      error: "EmailMessage missing required field (to/subject/html)",
    };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: Array.isArray(msg.to) ? msg.to : [msg.to],
        subject: msg.subject,
        html: msg.html,
        ...(msg.replyTo ? { reply_to: msg.replyTo } : {}),
      }),
    });

    const body = (await res.json()) as ResendResponse;

    if (!res.ok) {
      return {
        ok: false,
        error:
          body.message ||
          body.name ||
          `Resend HTTP ${res.status}: ${JSON.stringify(body)}`,
      };
    }

    return { ok: true, id: body.id ?? "unknown" };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Unknown fetch error",
    };
  }
}

Deno.serve(async (req) => {
  // CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return new Response(
      JSON.stringify({ success: false, error: "Method not allowed" }),
      { status: 405, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  }

  let payload: DispatchPayload;
  try {
    payload = (await req.json()) as DispatchPayload;
  } catch {
    return new Response(
      JSON.stringify({ success: false, error: "Invalid JSON body" }),
      { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  }

  const { customer, admin } = payload;

  if (!customer && !admin) {
    return new Response(
      JSON.stringify({
        success: false,
        error: "Body must include `customer` and/or `admin` EmailMessage",
      }),
      { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  }

  // Send both in parallel; return per-message status.
  const [customerResult, adminResult] = await Promise.all([
    customer ? sendViaResend(customer) : Promise.resolve(null),
    admin ? sendViaResend(admin) : Promise.resolve(null),
  ]);

  const customerOk = !customer || (customerResult && customerResult.ok);
  const adminOk = !admin || (adminResult && adminResult.ok);
  const success = customerOk && adminOk;

  return new Response(
    JSON.stringify({
      success,
      customer: customerResult,
      admin: adminResult,
    }),
    {
      status: success ? 200 : 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    },
  );
});
