// Cache this token — it expires, so reuse it until it does
export async function getNombaToken(): Promise<string> {
  const res = await fetch("https://api.nomba.com/v1/auth/token/issue", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      accountId: process.env.NEXT_PUBLIC_NOMBA_CLIENT_ID!,
    },
    body: JSON.stringify({
      grant_type: "client_credentials",
      client_id: process.env.NEXT_PUBLIC_NOMBA_CLIENT_ID!,
      client_secret: process.env.NEXT_PUBLIC_NOMBA_CLIENT_SECRET!,
    }),
  });
  const data = await res.json();
  return data.data.access_token;
}