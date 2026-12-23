// Works out which signed-in user made a request.
//
// Clerk keeps a short-lived signed token in a cookie on our own domain. The
// signature is checked here with Clerk's public keys, so no secret key is needed.
// The key address comes from the publishable key, so changing Clerk's domain only
// means changing that one setting.
import { createPublicKey, type JsonWebKey } from "node:crypto";
import { verifyToken } from "@clerk/backend";
import { SITE_URL } from "@/config/brand";

const KEYS_TTL_MS = 60 * 60 * 1000;
// Stops made-up tokens from causing a key download on every request.
const REFETCH_GAP_MS = 60 * 1000;

let keys = new Map<string, string>();
let fetchedAt = 0;

/** Clerk's address, for example https://clerk.mockaloud.com. Null when not configured. */
export function clerkIssuer(publishableKey: string | undefined): string | null {
  const encoded = publishableKey?.match(/^pk_(?:live|test)_(.+)$/)?.[1];
  if (!encoded) return null;
  const host = Buffer.from(encoded, "base64").toString("utf8").replace(/\$$/, "");
  return /^[a-z0-9.-]+\.[a-z]+$/i.test(host) ? `https://${host}` : null;
}

async function publicKey(issuer: string, kid: string): Promise<string | undefined> {
  const age = Date.now() - fetchedAt;
  if (age > KEYS_TTL_MS || (!keys.has(kid) && age > REFETCH_GAP_MS)) {
    fetchedAt = Date.now();
    try {
      const res = await fetch(`${issuer}/.well-known/jwks.json`, {
        signal: AbortSignal.timeout(3000),
      });
      if (!res.ok) throw new Error(`status ${res.status}`);
      const body = (await res.json()) as { keys: (JsonWebKey & { kid: string })[] };
      keys = new Map(
        body.keys.map((jwk) => [
          jwk.kid,
          createPublicKey({ key: jwk, format: "jwk" })
            .export({ type: "spki", format: "pem" })
            .toString(),
        ]),
      );
    } catch (e) {
      // Keep the keys we already have; Clerk rarely changes them.
      console.warn("[session] Could not load Clerk's public keys:", e);
    }
  }
  return keys.get(kid);
}

/** The session cookie is `__session`, or `__session_<suffix>` when several apps share a domain. */
function sessionTokens(cookieHeader: string | null): string[] {
  return (cookieHeader ?? "")
    .split(";")
    .map((part) => part.trim().match(/^__session(?:_[\w-]+)?=(.+)$/)?.[1])
    .filter((token): token is string => !!token)
    .slice(0, 4);
}

/** The token must have been issued to a page on our domain or one of its subdomains. */
function issuedToThisSite(azp: unknown): boolean {
  if (typeof azp !== "string") return false;
  try {
    const { hostname } = new URL(azp);
    const ours = new URL(SITE_URL).hostname;
    return hostname === ours || hostname.endsWith(`.${ours}`) || (import.meta.env.DEV && hostname === "localhost");
  } catch {
    return false;
  }
}

/** Clerk user id of the caller, or null when signed out or the token is not valid. */
export async function getSignedInUserId(
  request: Request,
  publishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY as string | undefined,
): Promise<string | null> {
  const issuer = clerkIssuer(publishableKey);
  if (!issuer) return null;

  for (const token of sessionTokens(request.headers.get("cookie"))) {
    try {
      const header = JSON.parse(Buffer.from(token.split(".")[0], "base64url").toString("utf8"));
      const jwtKey = typeof header.kid === "string" && (await publicKey(issuer, header.kid));
      if (!jwtKey) continue;
      const claims = await verifyToken(token, { jwtKey });
      if (claims.iss === issuer && issuedToThisSite(claims.azp) && claims.sts !== "pending") {
        return claims.sub;
      }
    } catch {
      // Expired, altered or malformed: treat it as signed out.
    }
  }
  return null;
}
