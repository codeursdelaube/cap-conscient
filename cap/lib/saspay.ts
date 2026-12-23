import crypto from "crypto";

export interface SasPayCheckoutInput {
  amount: number;
  currency?: string;
  country?: string;
  description: string;
  customerName?: string;
  customerEmail?: string;
  returnUrl: string;
}

export interface SasPayCheckoutSession {
  id: string;
  slug?: string;
  checkout_url: string;
  amount: string;
  currency: string;
  status: string;
  return_url?: string;
}

export interface SasPayConfig {
  secretKey: string;
  webhookSecret: string;
  apiUrl: string;
}

export interface SasPaySoftpayInput {
  amount: number;
  country: string;
  currency: string;
  customerName: string;
  customerEmail?: string;
  customerPhone: string;
  network: string;
  prepaymentOtp?: string;
  returnUrl?: string;
}

export interface SasPayNetwork {
  code: string;
  name: string;
  requiresOtp?: boolean;
  otpInstructions?: string;
}

export interface SasPayPaymentCountry {
  code: string;
  name: string;
  currency: string;
  networks: SasPayNetwork[];
}

export interface SasPaySoftpayResult {
  id: string;
  status: string;
  checkout_url?: string;
  instructions?: string;
}

export class SasPayApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code?: string,
    readonly providerMessage?: string,
    readonly providerFields: string[] = [],
  ) {
    super(message);
    this.name = "SasPayApiError";
  }
}

const DEFAULT_SANDBOX_URL = "https://sandbox-api.saspay.me/api/v1";
const DEFAULT_LIVE_URL = "https://api.saspay.me/api/v1";
const WEBHOOK_TOLERANCE_SECONDS = 300; // 5 minutes per SasPay docs
const DONATION_COUNTRIES = new Set(["CI", "SN", "TG", "BJ", "CM", "BF"]);
const DONATION_COUNTRY_ORDER = ["CI", "SN", "TG", "BJ", "CM", "BF"];
const NETWORK_DISPLAY_NAMES: Record<string, string> = {
  freemoney_sn: "YAS",
};
const DONATION_PAYMENT_CATALOG: SasPayPaymentCountry[] = [
  {
    code: "CI",
    name: "Côte d'Ivoire",
    currency: "XOF",
    networks: [
      { code: "djamo_ci", name: "Djamo" },
      {
        code: "orange_ci",
        name: "Orange Money",
        requiresOtp: true,
        otpInstructions: "Composez #144*82# sur votre téléphone puis choisissez l’option 2 pour obtenir votre code de paiement.",
      },
      { code: "mtn_ci", name: "MTN MoMo" },
      { code: "wave_ci", name: "Wave" },
      { code: "moov_ci", name: "Moov Money" },
    ],
  },
  {
    code: "SN",
    name: "Sénégal",
    currency: "XOF",
    networks: [
      { code: "djamo_sn", name: "Djamo" },
      { code: "expresso_sn", name: "Expresso" },
      { code: "orange_sn", name: "Orange Money" },
      { code: "wave_sn", name: "Wave" },
      { code: "freemoney_sn", name: "YAS" },
      { code: "paydunya_sn", name: "PayDunya" },
      { code: "wizall_sn", name: "Wizall" },
    ],
  },
  {
    code: "TG",
    name: "Togo",
    currency: "XOF",
    networks: [
      { code: "moov_tg", name: "Moov Money" },
      { code: "togocel", name: "Togocel Money" },
    ],
  },
  {
    code: "BJ",
    name: "Bénin",
    currency: "XOF",
    networks: [
      { code: "mtn_bj", name: "MTN MoMo" },
      { code: "moov_bj", name: "Moov Money" },
      { code: "celtiis_bj", name: "Celtiis Cash" },
      { code: "coris_bj", name: "Coris Money" },
    ],
  },
  {
    code: "CM",
    name: "Cameroun",
    currency: "XAF",
    networks: [
      { code: "mtn_cm", name: "MTN MoMo" },
      { code: "orange_cm", name: "Orange Money" },
    ],
  },
  {
    code: "BF",
    name: "Burkina Faso",
    currency: "XOF",
    networks: [
      {
        code: "orange_bf",
        name: "Orange Money",
        requiresOtp: true,
        otpInstructions: "Composez *144*4*6*{montant}# sur votre téléphone pour obtenir votre code de paiement à usage unique.",
      },
      { code: "moov_bf", name: "Moov Money" },
      { code: "touchcash_bf", name: "TouchCash" },
    ],
  },
];

/**
 * Resolves SasPay environment configuration from server environment variables.
 */
export function getSasPayConfig(): SasPayConfig {
  const secretKey = process.env.SASPAY_SECRET_KEY?.trim() ?? "";
  const webhookSecret = process.env.SASPAY_WEBHOOK_SECRET?.trim() ?? "";
  const configuredUrl = process.env.SASPAY_API_URL?.trim();

  const fallbackUrl = secretKey.startsWith("sk_live_")
    ? DEFAULT_LIVE_URL
    : DEFAULT_SANDBOX_URL;

  let apiUrl = configuredUrl || fallbackUrl;
  try {
    const parsedUrl = new URL(apiUrl);
    if (
      parsedUrl.protocol !== "https:" ||
      !["api.saspay.me", "sandbox-api.saspay.me"].includes(parsedUrl.hostname) ||
      parsedUrl.username ||
      parsedUrl.password
    ) {
      throw new Error("Invalid SasPay API URL");
    }
    apiUrl = parsedUrl.toString().replace(/\/+$/, "");
  } catch {
    throw new Error("SASPAY_API_URL must be a valid HTTPS SasPay API URL.");
  }

  return {
    secretKey,
    webhookSecret,
    apiUrl,
  };
}

/**
 * Creates a hosted SasPay checkout session (POST /checkout-sessions/).
 */
export async function createCheckoutSession(
  input: SasPayCheckoutInput,
): Promise<SasPayCheckoutSession> {
  const { secretKey, apiUrl } = getSasPayConfig();

  if (!secretKey) {
    throw new Error("SASPAY_SECRET_KEY is not configured.");
  }

  const payload: Record<string, string> = {
    amount: input.amount.toFixed(2),
    currency: input.currency ?? "XOF",
    description: input.description,
    return_url: input.returnUrl,
  };
  if (input.country) payload.country = input.country;

  if (input.customerEmail?.trim()) {
    payload.customer_email = input.customerEmail.trim();
  }
  if (input.customerName?.trim()) {
    payload.customer_name = input.customerName.trim();
  }

  const response = await fetch(`${apiUrl}/checkout-sessions/`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${secretKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });

  const body = await response.json().catch(() => null);

  const session = body?.data ?? body;
  if (!response.ok || typeof session?.id !== "string" || typeof session?.checkout_url !== "string") {
    const detail =
      body?.message || body?.detail || `SasPay API error (${response.status})`;
    throw new Error(detail);
  }

  let checkoutUrl: URL;
  try {
    checkoutUrl = new URL(session.checkout_url);
  } catch {
    throw new Error("SasPay returned an invalid checkout URL.");
  }
  if (
    checkoutUrl.protocol !== "https:" ||
    !(checkoutUrl.hostname === "saspay.me" || checkoutUrl.hostname.endsWith(".saspay.me")) ||
    checkoutUrl.username ||
    checkoutUrl.password
  ) {
    throw new Error("SasPay returned an untrusted checkout URL.");
  }

  return { ...session, checkout_url: checkoutUrl.toString() } as SasPayCheckoutSession;
}

/** Starts an on-site donation flow and asks SasPay to push a mobile-money prompt. */
export async function createSoftpayPayment(
  input: SasPaySoftpayInput,
  idempotencyKey: string,
): Promise<SasPaySoftpayResult> {
  const { secretKey, apiUrl } = getSasPayConfig();
  if (!secretKey) throw new Error("SASPAY_SECRET_KEY is not configured.");

  const [firstName, ...lastNameParts] = input.customerName.trim().split(/\s+/);
  const payload = {
    amount: input.amount.toFixed(2),
    currency: input.currency,
    country: input.country,
    network: input.network,
    ...(input.prepaymentOtp ? { otp: input.prepaymentOtp } : {}),
    description: "Don en soutien à l'association CAP CONSCIENT",
    ...(input.returnUrl ? { return_url: input.returnUrl } : {}),
    customer: {
      phone: input.customerPhone,
      ...(firstName ? { first_name: firstName } : {}),
      ...(lastNameParts.length ? { last_name: lastNameParts.join(" ") } : {}),
      ...(input.customerEmail ? { email: input.customerEmail } : {}),
    },
  };

  const response = await fetch(`${apiUrl}/payments/softpay/`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${secretKey}`,
      "Content-Type": "application/json",
      "Idempotency-Key": idempotencyKey,
    },
    body: JSON.stringify(payload),
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });
  const body = await response.json().catch(() => null);
  const payment = body?.data ?? body;
  if (!response.ok || typeof payment?.id !== "string" || typeof payment?.status !== "string") {
    const errorData = body?.data && typeof body.data === "object" ? body.data : body;
    const nestedError = body?.error && typeof body.error === "object" ? body.error : undefined;
    const rawCode = body?.code ?? body?.error_code ?? errorData?.code ?? errorData?.error_code ?? nestedError?.code;
    const code = typeof rawCode === "string" && /^[a-z0-9_-]{1,80}$/i.test(rawCode)
      ? rawCode
      : undefined;
    const rawMessage = [body?.message, body?.detail, errorData?.message, errorData?.detail, nestedError?.message]
      .find((candidate): candidate is string => typeof candidate === "string" && candidate.length > 0);
    let providerMessage = rawMessage?.slice(0, 500);
    if (providerMessage) {
      const sensitiveValues = [secretKey, input.customerPhone, input.customerEmail, input.customerName, ...input.customerName.split(/\s+/)]
        .filter((value): value is string => typeof value === "string" && value.length > 0)
        .sort((left, right) => right.length - left.length);
      for (const value of sensitiveValues) providerMessage = providerMessage.split(value).join("[redacted]");
      providerMessage = providerMessage
        .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[email]")
        .replace(/\+?\d[\d\s().-]{7,}\d/g, "[number]")
        .slice(0, 240);
    }
    const validationData = body?.errors ?? errorData?.errors ?? nestedError?.errors;
    const providerFields = validationData && typeof validationData === "object"
      ? Object.keys(validationData).filter((field) => /^[a-zA-Z0-9_.-]{1,80}$/.test(field)).slice(0, 12)
      : [];
    throw new SasPayApiError("SasPay rejected the payment request.", response.status, code, providerMessage, providerFields);
  }

  const checkoutUrl = typeof payment.checkout_url === "string" ? payment.checkout_url : "";
  if (checkoutUrl) {
    let parsedCheckoutUrl: URL;
    try {
      parsedCheckoutUrl = new URL(checkoutUrl);
    } catch {
      throw new Error("SasPay returned an invalid checkout URL.");
    }
    if (
      parsedCheckoutUrl.protocol !== "https:" ||
      !(parsedCheckoutUrl.hostname === "saspay.me" || parsedCheckoutUrl.hostname.endsWith(".saspay.me")) ||
      parsedCheckoutUrl.username ||
      parsedCheckoutUrl.password
    ) {
      throw new Error("SasPay returned an untrusted checkout URL.");
    }
  }

  return {
    id: payment.id,
    status: payment.status,
    ...(checkoutUrl ? { checkout_url: checkoutUrl } : {}),
    ...(typeof payment.instructions === "string" ? { instructions: payment.instructions } : {}),
  };
}

function copyDonationCatalog(): SasPayPaymentCountry[] {
  return DONATION_PAYMENT_CATALOG.map((country) => ({
    ...country,
    networks: country.networks.map((network) => ({ ...network })),
  }));
}

function responseData(value: unknown): unknown {
  return value && typeof value === "object" && "data" in value ? value.data : value;
}

/** Returns active account networks, with the CAP catalogue as a fallback if SasPay is unavailable. */
export async function getPaymentCountries(): Promise<SasPayPaymentCountry[]> {
  const fallback = copyDonationCatalog();
  const { secretKey, apiUrl } = getSasPayConfig();
  if (!secretKey) return fallback;

  try {
    const countriesResponse = await fetch(`${apiUrl}/countries/`, {
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    if (!countriesResponse.ok) return fallback;
    const countriesData = responseData(await countriesResponse.json());
    const countryRows = Array.isArray(countriesData)
      ? countriesData
      : countriesData && typeof countriesData === "object" && Array.isArray((countriesData as { results?: unknown }).results)
        ? (countriesData as { results: unknown[] }).results
        : [];

    const networkRows: unknown[] = [];
    for (let page = 1; page <= 20; page += 1) {
      const networksResponse = await fetch(`${apiUrl}/networks/?page=${page}&page_size=100`, {
        headers: { Authorization: `Bearer ${secretKey}` },
        cache: "no-store",
        signal: AbortSignal.timeout(10_000),
      });
      if (!networksResponse.ok) return fallback;
      const networkData = responseData(await networksResponse.json());
      const pageRows = networkData && typeof networkData === "object" && Array.isArray((networkData as { results?: unknown }).results)
        ? (networkData as { results: unknown[] }).results
        : [];
      networkRows.push(...pageRows);
      if (!networkData || typeof networkData !== "object" || !(networkData as { next?: unknown }).next) break;
    }

    let rateRows: unknown[] = [];
    try {
      const ratesResponse = await fetch(`${apiUrl}/pricing/my-rates/`, {
        headers: { Authorization: `Bearer ${secretKey}` },
        cache: "no-store",
        signal: AbortSignal.timeout(10_000),
      });
      if (ratesResponse.ok) {
        const ratesData = responseData(await ratesResponse.json());
        rateRows = Array.isArray(ratesData)
          ? ratesData
          : ratesData && typeof ratesData === "object" && Array.isArray((ratesData as { results?: unknown }).results)
            ? (ratesData as { results: unknown[] }).results
            : [];
      }
    } catch {
      // Network availability remains useful if SasPay's rates endpoint is temporarily unavailable.
    }

    const available = countryRows.flatMap((country): SasPayPaymentCountry[] => {
      if (!country || typeof country !== "object") return [];
      const item = country as { id?: unknown; iso_code?: unknown; name?: unknown; default_currency?: unknown };
      if (
        typeof item.id !== "string" ||
        typeof item.iso_code !== "string" || !DONATION_COUNTRIES.has(item.iso_code) ||
        typeof item.name !== "string" || typeof item.default_currency !== "string"
      ) return [];

      const networks = networkRows.flatMap((network): SasPayNetwork[] => {
        if (!network || typeof network !== "object") return [];
        const row = network as { code?: unknown; name?: unknown; country?: unknown; is_active?: unknown };
        if (
          row.country !== item.id || row.is_active !== true ||
          typeof row.code !== "string" || !/^[a-z0-9_-]{2,80}$/i.test(row.code) ||
          typeof row.name !== "string" || row.name.length > 100 ||
          (item.iso_code === "TG" && row.code === "mixx_tg")
        ) return [];
        const rateRow = rateRows.find((candidate) => {
          if (!candidate || typeof candidate !== "object") return false;
          const rate = candidate as { country_code?: unknown; network_code?: unknown };
          return rate.country_code === item.iso_code && rate.network_code === row.code;
        });
        const payin = rateRow && typeof rateRow === "object"
          ? (rateRow as { payin?: { otp_required?: unknown; otp_instructions?: unknown } }).payin
          : undefined;
        const fallbackNetwork = DONATION_PAYMENT_CATALOG
          .find((catalogCountry) => catalogCountry.code === item.iso_code)
          ?.networks.find((catalogNetwork) => catalogNetwork.code === row.code);
        const requiresOtp = typeof payin?.otp_required === "boolean"
          ? payin.otp_required
          : fallbackNetwork?.requiresOtp === true;
        const otpInstructions = typeof payin?.otp_instructions === "string" && payin.otp_instructions
          ? payin.otp_instructions
          : fallbackNetwork?.otpInstructions;
        return [{
          code: row.code,
          name: NETWORK_DISPLAY_NAMES[row.code] ?? row.name,
          ...(requiresOtp ? { requiresOtp: true, ...(otpInstructions ? { otpInstructions } : {}) } : {}),
        }];
      });
      return [{ code: item.iso_code, name: item.name, currency: item.default_currency, networks }];
    });

    return available.length
      ? available.sort((left, right) => DONATION_COUNTRY_ORDER.indexOf(left.code) - DONATION_COUNTRY_ORDER.indexOf(right.code))
      : fallback;
  } catch {
    return fallback;
  }
}

/** Fetches the authoritative state for a softpay transaction. */
export async function verifyPayment(paymentId: string) {
  const { secretKey, apiUrl } = getSasPayConfig();
  if (!secretKey) throw new Error("SASPAY_SECRET_KEY is not configured.");

  const response = await fetch(`${apiUrl}/payments/${encodeURIComponent(paymentId)}/verify/`, {
    headers: { Authorization: `Bearer ${secretKey}` },
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  const body = await response.json().catch(() => null);
  if (!response.ok) throw new Error(`SasPay verification error (${response.status})`);
  return body?.data ?? body;
}

/**
 * Retrieves the current status of a SasPay checkout session.
 */
export async function getCheckoutSessionStatus(sessionId: string) {
  const { secretKey, apiUrl } = getSasPayConfig();

  if (!secretKey) {
    throw new Error("SASPAY_SECRET_KEY is not configured.");
  }

  const response = await fetch(
    `${apiUrl}/checkout-sessions/${encodeURIComponent(sessionId)}/status/`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${secretKey}`,
      },
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    }
  );

  const body = await response.json().catch(() => null);

  if (!response.ok) {
    const detail =
      body?.message || body?.detail || `SasPay status error (${response.status})`;
    throw new Error(detail);
  }

  return body?.data ?? body;
}

/**
 * Verifies an incoming SasPay webhook signature (X-Webhook-Signature & X-Webhook-Timestamp).
 * Signed string format: `${timestamp}.${rawBody}`, HMAC-SHA256 lowercase hex.
 */
export function verifySasPayWebhookSignature(params: {
  rawBody: string;
  signatureHeader: string | null;
  timestampHeader: string | null;
  webhookSecret: string;
}): { valid: boolean; reason?: string } {
  const { rawBody, signatureHeader, timestampHeader, webhookSecret } = params;

  if (!webhookSecret) {
    return { valid: false, reason: "Missing webhook secret" };
  }
  if (!signatureHeader || !timestampHeader) {
    return { valid: false, reason: "Missing webhook headers" };
  }

  const eventTime = Number(timestampHeader);
  const currentTime = Math.floor(Date.now() / 1000);
  if (!Number.isFinite(eventTime) || Math.abs(currentTime - eventTime) > WEBHOOK_TOLERANCE_SECONDS) {
    return { valid: false, reason: "Timestamp outside tolerance window" };
  }

  const signedPayload = `${timestampHeader}.${rawBody}`;
  const computedHex = crypto
    .createHmac("sha256", webhookSecret)
    .update(signedPayload)
    .digest("hex");

  const normalizedSig = signatureHeader.trim().toLowerCase();
  if (!/^[0-9a-f]+$/.test(normalizedSig)) {
    return { valid: false, reason: "Malformed signature header" };
  }

  const sigBuffer = Buffer.from(normalizedSig, "hex");
  const computedBuffer = Buffer.from(computedHex, "hex");

  if (
    sigBuffer.length !== computedBuffer.length ||
    !crypto.timingSafeEqual(sigBuffer, computedBuffer)
  ) {
    return { valid: false, reason: "Invalid webhook signature" };
  }

  return { valid: true };
}
