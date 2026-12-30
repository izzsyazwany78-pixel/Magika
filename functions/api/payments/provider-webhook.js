// Intentionally disabled until a DuitNow QR gateway is approved and configured.
// Never trust client-side payment claims or uploaded screenshots as proof of payment.
export async function onRequestPost() {
  return new Response(JSON.stringify({
    ok: false,
    code: "PAYMENT_PROVIDER_NOT_CONFIGURED",
    message: "MAGIKA payments are not enabled yet."
  }), {
    status: 503,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff"
    }
  });
}
