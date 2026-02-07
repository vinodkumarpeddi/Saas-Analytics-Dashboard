# SaaS Analytics Dashboard

A production-ready, multi-tenant SaaS analytics dashboard built with Next.js 14 App Router, Prisma, NextAuth.js v5, and Docker.

## Features

- **Multi-tenancy**: Path-based tenant isolation `/tenants/[slug]`.
- **Authentication**: Secure login with NextAuth.js v5 and RBAC (Admin/Member).
- **Dashboard**: Parallel routes for simultaneous view loading.
- **Performance**: Streaming UI with React Server Components and Suspense.
- **Interactivity**: Server Actions for mutations and Intercepting Routes for modals.
- **Real-time**: Server-Sent Events (SSE) for live updates.
- **Data Management**: Server-side search, pagination, and CSV export.

## Setup Instructions

1. **Prerequisites**: Ensure Docker and Docker Compose are installed and running.
2. **Environment Variables**: Copy `.env.example` to `.env`. The default values work with the provided Docker setup.
3. **Start Application**:
   ```bash
   docker-compose up -d --build
   ```
   This command starts the PostgreSQL database and the Next.js application. The database is automatically seeded.

4. **Access Dashboard**:
   - Open [http://localhost:3000](http://localhost:3000)
   - Login with credentials from `submission.json`:
     - **Admin**: `admin@test.com` / `password123`
     - **Member**: `member@test.com` / `password123`

## Architecture

- **Database**: PostgreSQL with Prisma ORM.
- **Auth**: NextAuth.js v5 using Credentials provider (checking against seeded database).
- **Styling**: Tailwind CSS.
- **Containerization**: Multi-stage Docker build for optimized production images.

## Structure

- `/app`: Next.js 14 App Router source code.
- `/prisma`: Database schema and seed script.
- `/types`: TypeScript type definitions.
