# MAGIKA Support Payment Integration

## Current state
- Frontend support panel is present.
- Preset amounts: RM5, RM10, RM20.
- Custom amount: RM1.00–RM10,000.00.
- Payment is DISABLED. No QR is displayed and no money can be collected through this module.
- No provider credentials, customer data, or bank details are stored in frontend code.

## Before enabling live payments
1. Obtain written merchant approval from a DuitNow QR payment gateway that supports dynamic QR creation and server-to-server payment notifications/webhooks.
2. Confirm that the merchant account is permitted to accept voluntary support/contributions for MAGIKA and confirm settlement bank-account requirements.
3. Obtain the provider's current API documentation, sandbox credentials, webhook signature-validation rules, refund/expiry behaviour, and supported DuitNow QR flow.
4. Deploy a server-side Cloudflare Worker and a Cloudflare D1 database (or another trusted backend).
5. Store all provider secrets as Worker secrets. Never place API keys or webhook secrets in HTML, CSS, or browser JavaScript.
6. Create a pending order server-side with a unique order ID and the amount in sen. The server—not the browser—must validate the amount.
7. Request a dynamic DuitNow QR from the approved provider from the Worker. Return only the QR payload/image and expiry information to the browser.
8. Verify provider webhook signatures server-side. Check merchant/order reference, amount, currency, final paid status, and provider transaction ID. Make the handler idempotent so duplicate notifications cannot double-credit an order.
9. Provide a server-side status endpoint for the browser to poll. Never mark an order paid based only on a screenshot, redirect URL, or client-side claim.
10. Test successful, failed, expired, duplicate, replayed, and amount-mismatch notifications in sandbox before production activation.

## Suggested API contract (not implemented)
- POST /api/support/orders — create a pending order and request provider QR.
- GET /api/support/orders/:id — return current order status and safe display fields.
- POST /api/payments/provider-webhook — verify provider signature and update order state.
- Allowed states: pending, paid, failed, expired, refunded.
- Store money as integer sen, currency MYR, and immutable provider transaction references.

## Activation gate
Do not enable payments until provider approval, backend deployment, webhook verification, and sandbox test sign-off are complete. Do not use a personal static QR as a substitute for a dynamic QR/webhook integration.
