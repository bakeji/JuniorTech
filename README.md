# JuniorTech

An online coding school for children aged 10–16. This repo covers the public site, the enrollment + payment flow, passwordless student login, and the admin dashboard.

**Stack:** Next.js (App Router) · TypeScript · Tailwind CSS · Firebase (Firestore + Authentication, client SDK) · Paystack

---

## How enrollment works

1. **Parent fills the enrollment form** (`EnrollForm.tsx`) — student details, program selection (course or private coaching), consent.
2. **Server creates/reuses an enrollment doc** in Firestore (`/api/paystack/initialize`) with `paymentStatus: "pending"`, and initializes a Paystack transaction using a price looked up server-side from the selected program — never trusting a client-supplied amount.
3. **Parent is redirected to Paystack** to complete payment.
4. **Paystack redirects back** to `/enroll/callback`, which calls `/api/paystack/verify` to confirm the transaction immediately.
5. **A webhook** (`/api/webhooks/paystack`) also listens for `charge.success` as a reliable backup, in case the redirect never fires.
6. Both paths call the same idempotent `fulfillEnrollment()`, which:
   - Verifies the transaction directly with Paystack (never trusts the webhook payload alone)
   - Updates the enrollment doc to `paymentStatus: "paid"`
   - Sends a Firebase passwordless sign-in link to the enrolled email
7. **One enrollment per email, ever.** If an email already has a `paid` enrollment, new attempts are rejected. Non-paid attempts (`pending`, `failed`, `mismatch`) reuse the same document instead of creating duplicates.

## How login works

There are no passwords anywhere in this system.

- A student requests a login link by entering their email on `/login`.
- The email is checked against Firestore for a `paid` enrollment before a link is sent.
- Firebase's `sendSignInLinkToEmail` sends a magic link (also sent automatically right after successful payment).
- Clicking the link completes sign-in via `signInWithEmailLink`. The link carries `?email=` in its URL so it works across devices, with `localStorage` as a same-device convenience.

## How access is gated

Since the project intentionally avoids `firebase-admin` (client SDK only), access control relies on two layers:

1. **Firestore security rules** — the actual security boundary. Clients can `create` a `pending` enrollment, but only server code paths (via `fulfillEnrollment`) may ever set `paymentStatus: "paid"`.
2. **Dashboard route guard** (`app/dashboard/layout.tsx`) — checks Firestore for a `paid` enrollment matching the signed-in user's email before rendering any dashboard page. No claim, no dashboard.

## Data model

Everything lives in one Firestore collection: **`enrollments`**. There are no separate `students` or `payments` collections — the admin dashboard's Students and Payments views are just different projections of the same `enrollments` data, since an enrollment *is* a student record and a payment record at once.

Two standalone collections exist for content unrelated to payment:
- **`classes`** — scheduled live sessions (title, course level, date/time, meet link)
- **`resources`** — course materials (PDFs, videos, slides, code, links), grouped by course level and month

### Enrollment document shape
```ts
{
  program: string;            // e.g. "advanced-web-dev" or "coaching-basic"
  parentName: string;
  childName: string;
  email: string;
  childAge: string;
  experience: string;
  additionalInfo: string | null;
  consent: boolean;
  amountKobo: number;         // price locked in server-side at initialization
  paymentStatus: "pending" | "paid" | "failed" | "mismatch";
  createdAt: Timestamp;
  paidAt?: Timestamp;
}
```

## Hooks

| Hook | Purpose |
|---|---|
| `useStudentDashboard` | The signed-in student's own enrollment data, live via `onSnapshot`, keyed off their auth email |
| `useStudents` | Admin: all `paid` enrollments, shaped as student records |
| `usePayments` | Admin: all enrollments, shaped as payment/receipt records |
| `useClasses` | Real-time CRUD for the `classes` collection |
| `useResources` | Real-time CRUD for the `resources` collection |
