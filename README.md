<p align="center">
  <img src="./public/readme/aquapure-hero.svg" alt="AquaPure — clean water, thoughtfully delivered" width="100%" />
</p>

<h1 align="center">AquaPure <sup>by Abhay Enterprises</sup></h1>

<p align="center">
  A local RO purifier storefront and service-booking experience, built with the Next.js App Router.
</p>

<p align="center">
  <a href="https://abhay-enterprises-ten.vercel.app/"><strong>Open the live website ↗</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/CoderxRaghav/AbhayEnterprises">View the source</a>
</p>

<p align="center">
  <img alt="Next.js 16.1.4" src="https://img.shields.io/badge/Next.js-16.1.4-111827?logo=next.js&logoColor=white" />
  <img alt="React 19.2.3" src="https://img.shields.io/badge/React-19.2.3-111827?logo=react&logoColor=61DAFB" />
  <img alt="TypeScript 5" src="https://img.shields.io/badge/TypeScript-5-111827?logo=typescript&logoColor=3178C6" />
  <img alt="MongoDB with Mongoose" src="https://img.shields.io/badge/MongoDB-Mongoose-111827?logo=mongodb&logoColor=47A248" />
  <img alt="Google OAuth with NextAuth.js" src="https://img.shields.io/badge/Auth-Google%20%2F%20NextAuth.js-111827?logo=google&logoColor=4285F4" />
</p>

## What it is

AquaPure is the digital storefront for Abhay Enterprises, a local water-purifier business serving Kanpur and nearby areas. Visitors can browse a source-defined catalog of RO purifiers and accessories, explore service offerings, request a service appointment, and contact the business. The application brings a customer-facing Next.js interface together with Google sign-in and a MongoDB-backed booking endpoint that emails booking details to the configured business inbox.

The project is intended for customers looking for RO products, maintenance, or repair—not a self-service ecommerce checkout. Product ordering is currently completed by calling the dealer.

## Product capabilities

| Area | What a visitor can do | Implementation |
| --- | --- | --- |
| Product discovery | Browse RO purifiers, filters, accessories, and AMC listings. | A product array in `ProductsGrid` renders reusable product cards with images from `public/products/`. |
| Cart and order enquiry | Add products, adjust quantities, remove items, and see a total. | Cart state is stored in browser `localStorage`; the order action opens a phone call to the dealer. There is no checkout or order API. |
| Service information | Review installation, repair, filter, membrane, UV/UF, and maintenance offerings. | The `/services` page renders a service list from component data. |
| Service request | Submit contact details, a problem description, and a service type. | `/booking` sends a JSON `POST` to `/api/book-service`; the route validates required fields, saves a `Booking` document, then emails the configured owner. |
| Google sign-in | Sign in with Google and view the returned account details on the profile page. | NextAuth.js Google provider uses JWT sessions; the client uses `SessionProvider` and `useSession`. |
| Contact and messaging | Find the business phone/email and open a WhatsApp conversation. | The contact page uses `tel:` and `mailto:` links; the floating WhatsApp link opens `wa.me`. |
| Responsive presentation | Use the storefront across different screen sizes. | Page and component styles are organized in CSS Modules. |

### Current implementation boundaries

- The product catalog is defined in frontend source; it is not loaded from MongoDB.
- Cart contents are per-browser `localStorage` data. A `Cart` Mongoose model exists, but there is no cart API connecting it to the UI.
- The public booking form displays time-slot choices, but `timeSlot` is not currently saved by the API or included in its notification email. The form currently supplies a static guest email value.
- A separate `/book-service` page exists under a route group, but it does not send the email field required by the booking API. The linked public booking flow is `/booking`.
- The profile page reads the client session; the `(protected)` folder name does not itself enforce server-side route authorization.
- The configured live URL returned an HTTP 500 from the NextAuth session endpoint during this README review. The URL is provided for reference, but no live-application screenshots are claimed below.

## Technology

| Layer | Technologies in the repository |
| --- | --- |
| Frontend | Next.js `16.1.4` App Router, React `19.2.3`, TypeScript (`^5`), CSS Modules, Framer Motion (`^12.29.0`) |
| Backend | Next.js Route Handlers; Node.js runtime |
| Database | MongoDB, accessed through Mongoose (`^9.1.5`); the `mongodb` package (`^7.0.0`) is also declared |
| Authentication | NextAuth.js (`^4.24.13`), Google OAuth provider, JWT session strategy |
| Email | Nodemailer (`^7.0.12`) using Gmail transport |
| Deployment | Live deployment URL hosted on Vercel |
| Developer tooling | TypeScript, ESLint (`^9`), `eslint-config-next` (`16.1.4`), React Compiler enabled in Next.js config |

## Architecture

```mermaid
flowchart LR
  visitor["Visitor browser"]

  subgraph app["Next.js App Router"]
    pages["Pages and UI components"]
    catalog["Source-defined product and service data"]
    cart["Cart in browser localStorage"]
    authRoute["/api/auth/[...nextauth]"]
    bookingRoute["POST /api/book-service"]
    bookingModel["Mongoose Booking model"]
  end

  google["Google OAuth"]
  mongo[("MongoDB")]
  mailer["Nodemailer"]
  gmail["Gmail SMTP"]

  visitor --> pages
  pages --> catalog
  pages <--> cart
  pages <--> authRoute
  authRoute <--> google
  pages -->|"booking JSON"| bookingRoute
  bookingRoute --> bookingModel
  bookingModel --> mongo
  bookingRoute --> mailer
  mailer --> gmail
```

### Request and data flow

1. The App Router renders the storefront pages and shared React components. Product and service definitions are held in frontend source; static product imagery is served from `public/`.
2. Adding a product or changing cart quantities reads and writes the browser's `localStorage`. The cart is not persisted to the database.
3. Sign-in calls NextAuth's `/api/auth/[...nextauth]` handler, which delegates authentication to Google and uses JWT sessions.
4. The public booking page posts to `/api/book-service`. The handler checks required fields, connects to MongoDB through the shared Mongoose connection helper, creates a timestamped booking document, and sends a booking email through Gmail using Nodemailer.

### Application routes

| Path | Purpose |
| --- | --- |
| `/` | Home hero, trust strip, service introduction, and contact call to action |
| `/products` | Product catalog and add-to-cart controls |
| `/services` | Service list |
| `/booking` | Public service-request form with service-type and time-slot selection |
| `/cart` | Browser-stored cart and dealer call link |
| `/connect` | Contact details |
| `/login` | Google sign-in |
| `/profile` | Client-session profile details and sign-out |
| `/api/auth/[...nextauth]` | NextAuth.js authentication handler (`GET` and `POST`) |
| `/api/book-service` | Booking creation and owner email notification (`POST`) |

## Visual assets and screenshots

The repository includes the AquaPure logo, product photography, and page-background artwork. It does **not** include screenshots of the rendered application. The current live deployment also returned an authentication-session error during inspection, so the gallery below is intentionally not populated with mockups or unverified captures.

| Screen to capture | Suggested file |
| --- | --- |
| Home | `screenshots/home.png` |
| Product catalog | `screenshots/products.png` |
| Booking form | `screenshots/booking.png` |
| Google sign-in and profile | `screenshots/auth-profile.png` |

Once captured from a working deployment, add the images to the repository and link them here using their relative paths.

## Run locally

### Prerequisites

- Node.js `20.9` or later and npm.
- A MongoDB database and connection string.
- Google OAuth credentials configured for this application.
- A Gmail account with an app password for booking notifications.

### Install

```bash
git clone https://github.com/CoderxRaghav/AbhayEnterprises.git
cd AbhayEnterprises
npm ci
```

Create `.env.local` in the project root and provide values for the variables below. Keep real credentials out of source control.

```dotenv
# MongoDB connection string used by src/lib/db.ts
MONGODB_URI=your_mongodb_connection_string

# Google OAuth credentials used by NextAuth
GOOGLE_CLIENT_ID=your_google_oauth_client_id
GOOGLE_CLIENT_SECRET=your_google_oauth_client_secret

# Gmail sender/recipient and Gmail app password for booking notifications
OWNER_EMAIL=you@example.com
GMAIL_APP_PASSWORD=your_gmail_app_password
```

For Google OAuth, register the local callback URL `http://localhost:3000/api/auth/callback/google` in the Google provider configuration. Use the corresponding deployed callback URL for a hosted environment. Configure a production NextAuth secret in the hosting environment as recommended by NextAuth.js; it is managed by the framework rather than read directly in this codebase.

### Start and build

```bash
# Development server
npm run dev

# Production build
npm run build
npm start

# Lint
npm run lint
```

The development server is available at [http://localhost:3000](http://localhost:3000).

## Engineering notes

- **App Router composition:** Routes live in `src/app`; shared navigation, hero, product, service, and contact UI live in `src/components`.
- **Client/server boundaries:** Interactive cart, booking, profile, and loading UI use client components. The booking handler and authentication handler run as server-side Route Handlers.
- **Session handling:** NextAuth's Google provider is configured with JWT sessions. `SessionProvider` makes session state available to the client profile flow.
- **Booking persistence:** Mongoose reuses a cached connection across requests and the `Booking` schema enables automatic `createdAt`/`updatedAt` timestamps.
- **Notification integration:** A Gmail Nodemailer transport sends booking details to `OWNER_EMAIL`. Booking API errors are logged server-side and return a generic server-error response to the client.
- **Motion and interaction:** Framer Motion powers the application preloader; service cards reveal on intersection, and the product card gives add-to-cart feedback.
- **Explicit scope:** There is no product database, payment flow, order-management API, or server-synchronized cart in the current implementation.

## Project structure

```text
.
├── public/
│   ├── booking/                 # Booking-page background
│   ├── contact/                 # Contact-page background
│   ├── hero/                    # Home hero artwork
│   ├── logo/                    # AquaPure brand logo
│   ├── products/                # Product and accessory images
│   ├── services/                # Services-page background
│   └── readme/
│       └── aquapure-hero.svg    # README-only animated banner
├── src/
│   ├── app/
│   │   ├── (protected)/         # Grouped profile and alternate service pages
│   │   ├── api/
│   │   │   ├── auth/[...nextauth]/route.ts
│   │   │   └── book-service/route.ts
│   │   ├── booking/             # Public booking form
│   │   ├── cart/                # Client-side cart
│   │   ├── connect/             # Contact page
│   │   ├── login/               # Google sign-in page
│   │   ├── products/            # Product catalog page
│   │   ├── services/            # Services page
│   │   ├── layout.tsx           # Root providers and preloader
│   │   └── page.tsx             # Home page
│   ├── components/              # Shared UI and CSS Modules
│   ├── lib/
│   │   ├── db.ts                # Cached Mongoose connection
│   │   └── mailer.ts            # Gmail Nodemailer transport
│   └── models/
│       ├── Booking.ts           # Persisted service booking schema
│       └── Cart.ts              # Cart schema (not currently wired to UI/API)
├── next.config.ts               # React Compiler enabled
├── package.json                # Dependencies and npm scripts
└── tsconfig.json               # TypeScript configuration and @/* alias
```

## Project links

- **Live website:** [abhay-enterprises-ten.vercel.app](https://abhay-enterprises-ten.vercel.app/)
- **Source repository:** [CoderxRaghav/AbhayEnterprises](https://github.com/CoderxRaghav/AbhayEnterprises)

<p align="center">
  <strong>AquaPure — practical product discovery and local RO service, from one full-stack application.</strong><br />
  Built by <a href="https://github.com/CoderxRaghav">Raghav Tiwari</a>
</p>
