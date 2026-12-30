# MAGIKA Support Fund Backend

## Current deployment model
MAGIKA is a static Cloudflare Pages site with Pages Functions under the repository-root `functions/` directory. The support progress route is `GET /api/support/progress`.

## Step 1 — Create the D1 database
1. Open the Cloudflare Dashboard and select the account that owns the MAGIKA Pages project.
2. Open **Storage & Databases → D1**.
3. Select **Create database**.
4. Name it `magika-support` and create it.
5. Open the new database and its **Console**.

## Step 2 — Create the support table
1. In GitHub, open `migrations/0001_support_payments.sql`.
2. Copy the complete SQL migration.
3. Paste it into the D1 database Console and execute it.
4. Confirm that the `support_payments` table and `idx_support_payments_status` index exist.

The migration is safe to run again because it uses `CREATE ... IF NOT EXISTS`.

## Step 3 — Bind D1 to the Pages project
1. Open **Workers & Pages → Pages → magika-c6x** (select the actual MAGIKA project if its name differs).
2. Open **Settings → Bindings**.
3. Choose **Add binding → D1 database**.
4. Set the variable/binding name to exactly `DB`.
5. Select the `magika-support` database created in Step 1.
6. Save the binding.
7. Trigger a new deployment/redeploy so the Pages Functions receive the binding.

Do not add a database ID or any secret to frontend JavaScript.

## Step 4 — Verify the endpoint
After deployment, open `https://magika-c6x.pages.dev/api/support/progress`.

Expected response before any verified payments:
- `ok: true`
- `raised: 0`
- `goal: 2000`
- `currency: "MYR"`

If HTTP 503 returns `SUPPORT_DATABASE_NOT_CONFIGURED`, the Pages D1 binding is missing, has the wrong variable name, or the project has not been redeployed.
If it returns `SUPPORT_PROGRESS_UNAVAILABLE`, check that the migration was executed against the same D1 database bound to Pages.

## Progress rules
- Goal: RM2,000 (200,000 sen).
- Amounts are stored as integer sen to avoid floating-point rounding.
- The public progress endpoint sums only rows whose status is `paid`.
- Pending, failed, expired, and refunded rows do not count.
- This endpoint is read-only and does not create payments.

## Payment activation remains blocked
The webhook route intentionally returns HTTP 503. Do not change it until:
- a payment gateway approves MAGIKA as a merchant;
- provider API and webhook signature documentation are available;
- a secure server-side order-creation flow is implemented;
- webhook signature, amount, currency, merchant reference, final status, and idempotency checks are tested in sandbox.

Do not put provider secrets in browser code or commit them to GitHub. Configure secrets only as Cloudflare Worker/Pages secrets after provider approval.


## Deployment note
The D1 binding `DB` must be configured for the Production environment. Saving a Pages binding change requires a subsequent deployment before Pages Functions can access it. This note was added to trigger a fresh GitHub-connected Pages deployment after the binding was saved.
