-- ============================================================
-- MIGRATION : Ajout de la table gardes (périodes de garde)
-- À exécuter dans : Supabase Dashboard > SQL Editor
-- (uniquement si les autres tables existent déjà)
-- ============================================================

-- ── Table gardes ─────────────────────────────────────────────
-- Une ligne = une période de garde. Les dates sont incluses
-- (date_fin = dernier jour de garde). Les heures sont au format HH:MM,
-- '00:00' en fermeture signifiant minuit.
CREATE TABLE IF NOT EXISTS gardes (
  id               UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  date_debut       DATE        NOT NULL,
  date_fin         DATE        NOT NULL,
  heure_ouverture  TEXT        NOT NULL DEFAULT '09:00' CHECK (heure_ouverture ~ '^[0-2][0-9]:[0-5][0-9]$'),
  heure_fermeture  TEXT        NOT NULL DEFAULT '00:00' CHECK (heure_fermeture ~ '^[0-2][0-9]:[0-5][0-9]$'),
  jours_annonce    INTEGER     NOT NULL DEFAULT 3 CHECK (jours_annonce BETWEEN 0 AND 30),
  note             TEXT        NOT NULL DEFAULT '',
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (date_fin >= date_debut)
);

-- ── Trigger auto-update updated_at ───────────────────────────
DROP TRIGGER IF EXISTS gardes_updated_at ON gardes;
CREATE TRIGGER gardes_updated_at
  BEFORE UPDATE ON gardes
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ── RLS ──────────────────────────────────────────────────────
ALTER TABLE gardes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read gardes" ON gardes;
CREATE POLICY "Public can read gardes"
  ON gardes FOR SELECT TO anon
  USING (true);

DROP POLICY IF EXISTS "Auth full access on gardes" ON gardes;
CREATE POLICY "Auth full access on gardes"
  ON gardes FOR ALL TO authenticated
  USING (true) WITH CHECK (true);

-- ── Garde de fin d'année 2026 ────────────────────────────────
INSERT INTO gardes (date_debut, date_fin, heure_ouverture, heure_fermeture, jours_annonce)
SELECT '2026-12-28', '2027-01-03', '09:00', '00:00', 3
WHERE NOT EXISTS (SELECT 1 FROM gardes WHERE date_debut = '2026-12-28');
