// Cloudflare Pages Function: GET /api/support/progress
// Read-only public endpoint. Only provider-verified paid rows count toward the goal.
export async function onRequestGet({ env }) {
  const headers = {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store, max-age=0",
    "x-content-type-options": "nosniff"
  };
  if (!env.DB) {
    return new Response(JSON.stringify({
      ok: false,
      code: "SUPPORT_DATABASE_NOT_CONFIGURED",
      raised: 0,
      goal: 200000,
      currency: "MYR",
      message: "Support progress is not connected yet."
    }), { status: 503, headers });
  }
  try {
    const row = await env.DB.prepare(
      "SELECT COALESCE(SUM(amount_sen), 0) AS raised_sen FROM support_payments WHERE status = 'paid'"
    ).first();
    const raised = Math.max(0, Math.trunc(Number(row?.raised_sen) || 0));
    return new Response(JSON.stringify({
      ok: true,
      raised: raised / 100,
      raised_sen: raised,
      goal: 2000,
      goal_sen: 200000,
      currency: "MYR",
      updated_at: new Date().toISOString()
    }), { status: 200, headers });
  } catch {
    return new Response(JSON.stringify({
      ok: false,
      code: "SUPPORT_PROGRESS_UNAVAILABLE",
      raised: 0,
      goal: 2000,
      currency: "MYR",
      message: "Support progress is temporarily unavailable."
    }), { status: 503, headers });
  }
}
