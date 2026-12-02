/**
 * M-PESA DARAJA — STK PUSH (Lipa na M-Pesa Online)
 * Server-only. Uses the Safaricom sandbox until MPESA_ENV=production.
 *
 * Sandbox: create an app at https://developer.safaricom.co.ke, copy the
 * consumer key/secret, and use the sandbox shortcode 174379 with its
 * test passkey from the Daraja portal.
 * Production: needs the company's Till/Paybill to be "Go Live" approved.
 */

const BASE =
  process.env.MPESA_ENV === "production" ? "https://api.safaricom.co.ke" : "https://sandbox.safaricom.co.ke";

function env(name: string) {
  const v = process.env[name];
  if (!v) throw new Error(`Missing environment variable ${name}`);
  return v;
}

export function mpesaConfigured() {
  return Boolean(
    process.env.MPESA_CONSUMER_KEY &&
      process.env.MPESA_CONSUMER_SECRET &&
      process.env.MPESA_SHORTCODE &&
      process.env.MPESA_PASSKEY &&
      process.env.MPESA_CALLBACK_URL
  );
}

async function accessToken(): Promise<string> {
  const auth = Buffer.from(`${env("MPESA_CONSUMER_KEY")}:${env("MPESA_CONSUMER_SECRET")}`).toString("base64");
  const res = await fetch(`${BASE}/oauth/v1/generate?grant_type=client_credentials`, {
    headers: { Authorization: `Basic ${auth}` },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`M-Pesa auth failed (${res.status})`);
  const data = (await res.json()) as { access_token: string };
  return data.access_token;
}

function timestamp() {
  // YYYYMMDDHHmmss in Kenya time (EAT, UTC+3)
  const d = new Date(Date.now() + 3 * 60 * 60 * 1000);
  return d.toISOString().replace(/[-:TZ.]/g, "").slice(0, 14);
}

export type StkResult = {
  MerchantRequestID: string;
  CheckoutRequestID: string;
  ResponseCode: string;
  ResponseDescription: string;
  CustomerMessage: string;
};

export async function stkPush(opts: { phone: string; amount: number; reference: string; description: string }) {
  const shortcode = env("MPESA_SHORTCODE");
  const ts = timestamp();
  const password = Buffer.from(`${shortcode}${env("MPESA_PASSKEY")}${ts}`).toString("base64");
  const token = await accessToken();

  const res = await fetch(`${BASE}/mpesa/stkpush/v1/processrequest`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      BusinessShortCode: shortcode,
      Password: password,
      Timestamp: ts,
      // Till numbers use CustomerBuyGoodsOnline; Paybills use CustomerPayBillOnline.
      TransactionType: process.env.MPESA_TRANSACTION_TYPE ?? "CustomerPayBillOnline",
      Amount: Math.max(1, Math.round(opts.amount)),
      PartyA: opts.phone,
      PartyB: process.env.MPESA_PARTY_B ?? shortcode,
      PhoneNumber: opts.phone,
      CallBackURL: env("MPESA_CALLBACK_URL"),
      AccountReference: opts.reference.slice(0, 12),
      TransactionDesc: opts.description.slice(0, 13),
    }),
    cache: "no-store",
  });
  const data = (await res.json()) as StkResult & { errorMessage?: string };
  if (!res.ok || data.ResponseCode !== "0") {
    throw new Error(data.errorMessage || data.ResponseDescription || `STK push failed (${res.status})`);
  }
  return data;
}
