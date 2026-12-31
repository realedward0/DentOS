# DentOS

DentOS is a multi-tenant dental practice operating system. This repository starts the application foundation for clinic operations, patient workflows, treatment planning, licensing, data migration, and patient messaging.

## Current implementation

- Next.js App Router application with a responsive clinic dashboard.
- Initial product architecture and module boundaries.
- PostgreSQL/Prisma data model foundation.
- Tenant-aware application design.
- License lifecycle model with warning periods and read-only expiry behavior.
- Migration and messaging integration contracts.

## Stack

- Next.js App Router + TypeScript
- React
- Tailwind CSS
- PostgreSQL + Prisma
- Zod for input validation

## Local development

Requirements: Node.js 20.9+, npm, and PostgreSQL.

```bash
npm install
cp .env.example .env
npx prisma generate
npm run dev
```

Set `DATABASE_URL` in `.env` before running database migrations:

```bash
npx prisma migrate dev --name init
```

Open http://localhost:3000.

## Product principles

1. Clinic data is isolated by tenant.
2. Every protected clinic operation is authorized server-side.
3. License expiry moves the tenant to read-only mode after configured warnings.
4. Offline behavior is policy-driven and explicitly configured.
5. Dental charting is designed around interactive 3D anatomy, not a 2D-only workflow.
6. Patient-facing access should not require installing an application. WhatsApp and Telegram are planned channels, subject to provider setup and patient-consent requirements.
7. Legacy-platform imports must be validated, previewed, and auditable before production data is committed.

## Status

This is the initial runnable foundation, not a production-ready clinical system. Authentication, billing enforcement, 3D dental anatomy, messaging providers, and migration adapters require implementation and security/clinical validation before real patient data is used.
