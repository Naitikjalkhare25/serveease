# ServeEase – Local Home Services Booking Platform

> **Stage 1 & 2 — Frontend only (React + Vite + Tailwind CSS)**
> The Express + MongoDB backend is planned for Stage 3. The UI runs fully offline today using a built-in demo data store.

---

## What is ServeEase?

ServeEase connects households with vetted local professionals — electricians, plumbers, cleaners and appliance technicians. Customers browse real services, pick published appointment slots and pay only after the job is done. Providers manage their own availability, accept or reject requests and track jobs through to completion. Admins oversee the whole platform from a separate dashboard.

---

## Live demo — no backend needed

The app ships with an in-memory mock API (`src/services/mock/`). When the real Express server is not running, every API call falls back to this store automatically. All dashboard pages, booking actions and notifications work out of the box.

### Demo accounts (password: `Demo@123`)

| Role     | Email                    |
|----------|--------------------------|
| Customer | john@mail.com            |
| Provider | ravi@serveease.com       |
| Admin    | admin@serveease.com      |

---

## Quick start

```bash
# 1. Enter the client folder
cd client

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open **http://localhost:5173** in your browser.

> The Vite dev server proxies `/api/*` to `http://localhost:5001` when the backend is running. When it is not, the mock store takes over — no config needed.

---

## Booking lifecycle

```
Requested → Accepted → In Progress → Completed
              ↓               ↓
           Rejected        Cancelled
```

**Cancellation rules:**
- Customer can cancel a **Requested** booking at any time.
- Customer can cancel an **Accepted** booking up to **2 hours before the slot**.
- Provider can cancel an **Accepted** booking with a mandatory reason.
- Cancelled bookings release their slot.

---

## Demo accounts

| Role | Email | Password |
|------|-------|----------|
| Customer | john@mail.com | Demo@123 |
| Provider | ravi@serveease.com | Demo@123 |
| Admin | admin@serveease.com | Demo@123 |

---

## GitHub

Repository: **https://github.com/Naitikjalkhare25/serveease**
