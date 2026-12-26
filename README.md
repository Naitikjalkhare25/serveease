# ServeEase

ServeEase is a home-services booking platform that connects customers with local professionals for electrical work, plumbing, cleaning, appliance repair, painting, and garden care.

**Project status:** interactive frontend prototype. The role-based dashboards and booking flows are implemented in React and run on in-memory mock data. The Express + MongoDB backend is planned but not connected yet.

---

## Current Features

### Public site
- Landing page with service catalogue, search, and category filters.
- Provider showcase, platform stats, booking workflow overview, and contact form.
- Preview booking modal for selecting a time slot, address, and notes.
- Preview login and registration flow (`/login`), including provider signup.

### Customer dashboard (`/customer`)
- Overview, service browsing, provider directory, booking list, and booking detail view.
- Create booking requests, cancel eligible bookings, and follow status history.
- File complaints for bookings and leave reviews for completed bookings.
- Notifications with read/dismiss actions.
- Profile settings with editable details.

### Provider dashboard (`/provider`)
- Overview with requests, visits, earnings preview, and average rating.
- Manage services: create, edit, toggle active status, and delete.
- Handle requests: accept, decline, start work, complete work, or cancel an accepted booking.
- Manage availability slots with open/booked status.
- Reviews, notifications, and profile settings.

### Admin dashboard (`/admin`)
- Platform overview, customer list, and provider list with block/unblock toggles.
- Provider approvals: approve or reject pending applications.
- Manage service categories with descriptions.
- Handle complaints by updating status and adding an admin note.
- Reports and statistics with booking breakdown and top providers.

---

## Technology Stack

### Implemented
| Layer | Technology |
|-------|------------|
| Frontend | React 18, Vite 5, Tailwind CSS 3, React Router 6, Axios |
| State & data | React Context API and in-memory mock data |
| Icons | Lucide React |

### Planned
| Layer | Technology |
|-------|------------|
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcrypt |
| Validation | express-validator |
| Testing | Jest, Supertest |
| Tools | Docker, Postman, Swagger UI |

---

## Architecture

The planned architecture is a layered monolith:

```
React SPA  →  Express REST API  →  MongoDB
```

The frontend will call the REST API for authentication, business logic, and persistence. The database schema is designed to cover the current UI flows, including:

- `users`, `provider_profiles`
- `categories`, `services`
- `availability`, `bookings`, `booking_status_history`
- `reviews`, `notifications`, `complaints`

---

## Booking Workflow

Booking statuses follow this lifecycle:

```
REQUESTED → ACCEPTED → IN_PROGRESS → COMPLETED
```

A booking may also become `REJECTED` or `CANCELLED`. Every status change is recorded in `booking_status_history`, and only one booking may hold a given slot in `ACCEPTED`, `IN_PROGRESS`, or `COMPLETED` state.

---

## Project Structure

```
serveease/
├── client/
│   ├── public/                  # Static files (favicon)
│   ├── src/
│   │   ├── components/          # Shared UI components
│   │   ├── context/             # Auth and Toast context providers
│   │   ├── dashboards/          # Customer, Provider, Admin dashboards
│   │   │   ├── admin/
│   │   │   ├── customer/
│   │   │   ├── provider/
│   │   │   └── components/      # Shared dashboard components
│   │   ├── hooks/               # useFetch custom hook
│   │   ├── layouts/             # PublicLayout
│   │   ├── pages/               # Public pages (Home, Services, Login …)
│   │   ├── services/            # Axios client + mock API fallback
│   │   │   └── mock/            # In-memory demo data store
│   │   ├── utils/               # Formatting helpers
│   │   ├── App.jsx              # Route definitions
│   │   └── main.jsx             # Application entry point
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
├── .gitignore
└── README.md
```

---

## Getting Started

Run the frontend from the `client/` directory:

```bash
cd client
npm install
npm run dev
```

The development server starts at **http://localhost:5173**

Other commands:

```bash
npm run build    # Production build
npm run preview  # Preview production build
```

---

## Demo Access

The login page offers quick demo buttons for each role. You can also open the dashboards directly:

| Role | URL | Email | Password |
|------|-----|-------|----------|
| Customer | `/customer` | john@mail.com | Demo@123 |
| Provider | `/provider` | ravi@serveease.com | Demo@123 |
| Admin | `/admin` | admin@serveease.com | Demo@123 |

---

## Data & Persistence Status

- All application data comes from `src/services/mock/db.js` and React Context state.
- There is no real authentication yet — passwords are not verified and no JWT is issued.
- Data is not persisted; reloading the page resets the application state.
- `USE_MOCK = true` in `src/services/index.js` forces all API calls to use the mock store. Set to `false` and re-enable the proxy in `vite.config.js` when the backend is running.

---

## Roadmap

- [ ] Implement the Express REST API and MongoDB schema.
- [ ] Add JWT authentication and bcrypt password hashing.
- [ ] Replace mock data with real API calls.
- [ ] Connect provider availability rules and real bookable slots to bookings.
- [ ] Synchronize booking, complaint, review, and notification state across roles.
- [ ] Add backend integration tests and deployment configuration.
- [ ] Deploy to production (Netlify for frontend, Render/Railway for backend).

---

## Repository

**https://github.com/Naitikjalkhare25/serveease**
