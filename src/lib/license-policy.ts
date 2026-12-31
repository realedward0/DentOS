export type LicenseState = "ACTIVE" | "EXPIRING" | "EXPIRED" | "REVOKED";
export type TenantAccess = "FULL" | "READ_ONLY" | "BLOCKED";

export interface LicenseSnapshot {
  status: LicenseState;
  startsAt: Date;
  expiresAt: Date;
  warningDays: number;
}

/**
 * Pure policy evaluation. Persisted tenant status must be reconciled by a
 * trusted server-side job; clients must never decide their own access level.
 */
export function evaluateLicense(
  license: LicenseSnapshot,
  now = new Date()
): { state: LicenseState; access: TenantAccess; daysRemaining: number; warning: boolean } {
  const starts = license.startsAt.getTime();
  const expires = license.expiresAt.getTime();
  const current = now.getTime();

  if (!Number.isFinite(starts) || !Number.isFinite(expires) || expires <= starts) {
    return { state: "REVOKED", access: "BLOCKED", daysRemaining: 0, warning: false };
  }
  if (license.status === "REVOKED") {
    return { state: "REVOKED", access: "BLOCKED", daysRemaining: 0, warning: false };
  }
  if (current < starts) {
    return { state: "ACTIVE", access: "BLOCKED", daysRemaining: Math.ceil((starts - current) / 86_400_000), warning: false };
  }

  const daysRemaining = Math.ceil((expires - current) / 86_400_000);
  if (current >= expires || license.status === "EXPIRED") {
    return { state: "EXPIRED", access: "READ_ONLY", daysRemaining: 0, warning: false };
  }

  const warning = daysRemaining <= Math.max(0, license.warningDays);
  return {
    state: warning ? "EXPIRING" : "ACTIVE",
    access: "FULL",
    daysRemaining,
    warning
  };
}
