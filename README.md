# ILTIZAAM Web & Admin Dashboard

Next.js web application and administrative dashboard for the ILTIZAAM AI accountability and productivity platform.

## Project Structure

- `src/` — Next.js pages/app routes, admin dashboards, user/goal/account management screens, reports, and API integration helpers
- `components/` — Reusable UI and layout components
- `public/` — Static assets
- `scripts/` — Build and deployment helper scripts

## Configuration

Configure environment variables locally or in your hosting environment (do not commit `.env` or `.env.local` files):

- `NEXT_PUBLIC_API_URL` — Backend API base URL

## Core Capabilities

- **User Web Portal & Subscriptions:** Account authentication, subscription management, and Whop checkout for Pro plans (monthly and yearly).
- **Admin Dashboard & Reporting:** Live database-backed admin reporting, user management, goal monitoring, and account oversight.

## Local Development & Verification

```bash
npm install
npm run build
npm run dev