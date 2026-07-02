// lib/nomba.ts
// Server-only utility — never import this in client components.
// Handles Nomba OAuth token (with in-memory cache) and virtual account creation.

export const NOMBA_BASE_URL =
  process.env.NODE_ENV === "production"
    ? "https://api.nomba.com"
    : "https://sandbox.nomba.com";

// ─── Token cache ──────────────────────────────────────────────────────────────
// Nomba access tokens are short-lived. We cache the token in memory so we
// don't request a new one on every API call. On serverless (Vercel) this cache
// lives for the duration of a function instance — good enough to avoid
// hammering the auth endpoint.
let cachedToken: string | null = null;
let tokenExpiresAt: number = 0;

export async function getNombaToken(): Promise<string> {
  // Return cached token if it's still valid (with a 60s buffer)
  if (cachedToken && Date.now() < tokenExpiresAt - 60_000) {
    return cachedToken;
  }

  const res = await fetch(`${NOMBA_BASE_URL}/v1/auth/token/issue`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      // Auth always uses the parent account ID
      accountId: process.env.NEXT_PUBLIC_NOMBA_ACCOUNT_ID!,
    },
    body: JSON.stringify({
      grant_type: "client_credentials",
      client_id: process.env.NEXT_PUBLIC_NOMBA_CLIENT_ID!,
      client_secret: process.env.NEXT_PUBLIC_NOMBA_CLIENT_SECRET!,
    }),
  });

  const data = await res.json();

  if (data.code !== "00") {
    throw new Error(`Nomba auth failed: ${JSON.stringify(data)}`);
  }

  cachedToken = data.data.access_token as string;
  // expiresAt is an ISO string like "2026-01-01T14:33:00Z"
  tokenExpiresAt = new Date(data.data.expiresAt).getTime();

  return cachedToken;
}

// ─── Virtual account ──────────────────────────────────────────────────────────
export interface NombaVirtualAccount {
  bankName: string;
  bankAccountNumber: string;
  bankAccountName: string;
  accountRef: string;
}

export async function createNombaVirtualAccount(params: {
  enrollmentId: string; // used as accountRef — ties the account to the Firestore doc
  accountName: string;  // parent's name shown on the account
  amount: number;       // locks the account to accept only this exact amount
}): Promise<NombaVirtualAccount> {
  const token = await getNombaToken();

  const res = await fetch(`${NOMBA_BASE_URL}/v1/accounts/virtual`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      // All non-auth calls are scoped to the sub-account
      accountId: process.env.NEXT_PUBLIC_NOMBA_SUB_ACCOUNT_ID!,
    },
    body: JSON.stringify({
      accountRef: params.enrollmentId,
      accountName: params.accountName,
      currency: "NGN",
      expectedAmount: params.amount,
      // Optional: set an expiry so the account auto-closes after e.g. 24 hours.
      // expiryDate: new Date(Date.now() + 24 * 60 * 60 * 1000)
      //   .toISOString()
      //   .replace("T", " ")
      //   .substring(0, 19),
    }),
  });

  const data = await res.json();

  if (data.code !== "00") {
    throw new Error(`Nomba virtual account creation failed: ${JSON.stringify(data)}`);
  }

  return {
    bankName: data.data.bankName,
    bankAccountNumber: data.data.bankAccountNumber,
    bankAccountName: data.data.bankAccountName,
    accountRef: data.data.accountRef,
  };
}