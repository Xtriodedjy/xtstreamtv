# FreshCart Grocery Store

The FreshCart storefront loads real products and prices from Firebase Realtime Database. Customers submit pickup or delivery orders after making a manual Capitec transfer. Administrators can sign in to review orders, confirm payment, approve orders, and manage products, stock, and shop settings.

## Run locally

```powershell
npm install
npm run dev
```

Open `http://localhost:3000/` for the storefront. Open `http://localhost:3000/admin` for the secure administrator sign-in and dashboard. Run the app through Next.js; opening the saved HTML directly with `file://` does not connect it to Firebase or the order APIs.

The storefront HTML is saved at `public/shop/index.html`. Its checkout submits to the server's `/api/orders` route; the administrator panel at `src/app/admin/page.tsx` reads and manages those same Firebase orders.

## Firebase setup

1. Create a Firebase project, enable **Authentication → Email/Password**, and create a Firebase Realtime Database.
2. Register a Firebase web app and set the `NEXT_PUBLIC_FIREBASE_*` values from `.env.example` in `.env.local`.
3. Configure `FIREBASE_PROJECT_ID`, `FIREBASE_DATABASE_URL`, and a server-only service account using either `FIREBASE_SERVICE_ACCOUNT_PATH` or `FIREBASE_CLIENT_EMAIL` and `FIREBASE_PRIVATE_KEY`.
4. Set `AUTH_SECRET` to a random value of at least 32 characters. Create the administrator account in Firebase Authentication and set `ADMIN_EMAIL` to that account's exact email address.
5. Publish `database.rules.json` before accepting orders. Never put service-account credentials in browser code or commit them.
6. Sign in at `/admin`. Add products with correct prices and stock, and configure the pickup address, delivery fee, Capitec account details, and support phone. Checkout supports Harrismith, Qwa-Qwa, Johannesburg, Pretoria, and Cape Town.

## Order approval

The storefront loads available products and shop settings from the server. At checkout, it sends product IDs and quantities to the server, which validates prices, delivery fee, availability, and stock before creating a `received` order in Realtime Database. Stock is not deducted when the order is submitted.

In the admin panel, open **Orders** and select **Confirm payment & approve** only after checking the Capitec payment and stock. Approval deducts stock atomically. Orders can then move through preparing, ready, and completed. Cancelling an approved open order returns its stock; refunds are handled manually.

## Deployment

Deploy as a Next.js Node.js app (for example, on Vercel), not as a static-only site: order submission and approval use server routes. Configure the environment variables from `.env.example` in the hosting provider, apply the Realtime Database security rules, and deploy the app. Keep Firebase service-account credentials private.

The separate customer tracking pages remain available under `/tracking/`.
