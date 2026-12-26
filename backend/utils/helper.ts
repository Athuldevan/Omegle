import crypto from "crypto";
export function generateAnonymousToken() {
  const sessionToken = crypto.randomBytes(32).toString("hex");

  return sessionToken;
}

export function hashToken(token: string): string {
  return crypto.createHash("sha256").update(token).digest("hex");
}

