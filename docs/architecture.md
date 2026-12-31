# DentOS architecture baseline

## Application boundaries

- `src/app`: Next.js routes and presentation.
- `src/lib`: shared domain policies and server-side utilities.
- `prisma`: persistence schema and migrations.
- `packages/dental-3d`: planned isolated 3D dental scene and anatomy domain.
- `packages/integrations`: planned WhatsApp, Telegram, and legacy-system adapters.

## Tenant isolation

Every clinic-owned record carries a `tenantId`. Queries must derive the tenant from a verified server-side session and include that tenant ID in every read and write. Never accept a tenant ID from an untrusted browser request as proof of authorization. Add database row-level security as defense in depth before production.

## License policy

The initial domain policy supports:
- Active access during the paid license period.
- A configurable warning window before expiry.
- Read-only access after expiry.
- Blocked access before the start date or after revocation.

The policy helper is not an authorization layer by itself. Server routes must enforce the evaluated access level and write audit events. Offline license validation and synchronization need signed, expiring entitlements and replay protection before implementation.

## Clinical data

Patient and clinical data are sensitive. Before real-world use, implement authentication, role-based authorization, encryption, key management, audit logging, backups, retention controls, consent workflows, and jurisdiction-specific privacy/security reviews. Demo dashboard values are illustrative and are not connected to patient records.

## Integration roadmap

WhatsApp and Telegram should use official provider APIs, verified clinic ownership, explicit patient consent, opt-out handling, message templates where required, and a human handoff path. Legacy imports should use per-source adapters, schema mapping, validation reports, dry-run previews, deduplication, and an auditable commit step.
