# MAGIKA Support Fund Backend

## Cloudflare Pages setup
1. In the Cloudflare Pages project for MAGIKA, add a D1 database binding named `DB`.
2. Apply `migrations/0001_support_payments.sql` to that D1 database.
3. Deploy the Pages project with the `functions/` directory included.
4. Test `GET /api/support/progress`. Before D1 is configured it intentionally returns HTTP 503 and the UI should show that progress is not connected.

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
