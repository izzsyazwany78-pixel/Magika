-- MAGIKA Support Fund
-- Amounts are stored as integer sen. Only verified paid rows count toward progress.
CREATE TABLE IF NOT EXISTS support_payments (
  id TEXT PRIMARY KEY,
  provider TEXT NOT NULL,
  provider_transaction_id TEXT,
  merchant_reference TEXT NOT NULL UNIQUE,
  amount_sen INTEGER NOT NULL CHECK (amount_sen > 0),
  currency TEXT NOT NULL DEFAULT 'MYR' CHECK (currency = 'MYR'),
  status TEXT NOT NULL CHECK (status IN ('pending', 'paid', 'failed', 'expired', 'refunded')),
  verified_at TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  UNIQUE(provider, provider_transaction_id)
);
CREATE INDEX IF NOT EXISTS idx_support_payments_status ON support_payments(status);
