-- ============================================================
-- MIGRATION : Ajout de la table produits_selection
-- (« La sélection du moment » : accueil + page Parapharmacie)
-- À exécuter dans : Supabase Dashboard > SQL Editor
-- (uniquement si les autres tables existent déjà)
-- ============================================================

-- ── Table produits_selection ─────────────────────────────────
CREATE TABLE IF NOT EXISTS produits_selection (
  id            UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  nom           TEXT        NOT NULL,
  format        TEXT        NOT NULL DEFAULT '',
  description   TEXT        NOT NULL DEFAULT '',
  offre         TEXT,
  image_url     TEXT,
  order_index   INTEGER     NOT NULL DEFAULT 0,
  active        BOOLEAN     NOT NULL DEFAULT true,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── Trigger auto-update updated_at ───────────────────────────
DROP TRIGGER IF EXISTS produits_selection_updated_at ON produits_selection;
CREATE TRIGGER produits_selection_updated_at
  BEFORE UPDATE ON produits_selection
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ── RLS ──────────────────────────────────────────────────────
ALTER TABLE produits_selection ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read active produits_selection" ON produits_selection;
CREATE POLICY "Public can read active produits_selection"
  ON produits_selection FOR SELECT TO anon
  USING (active = true);

DROP POLICY IF EXISTS "Auth full access on produits_selection" ON produits_selection;
CREATE POLICY "Auth full access on produits_selection"
  ON produits_selection FOR ALL TO authenticated
  USING (true) WITH CHECK (true);

-- ── Données initiales (seulement si la table est vide) ───────
INSERT INTO produits_selection (nom, format, description, offre, image_url, order_index)
SELECT v.nom, v.format, v.description, v.offre, v.image_url, v.order_index
FROM (VALUES
  ('Forcapil Fortifiant', '180 gélules + 60 offertes',
   'Pour les cheveux et les ongles affaiblis. Quatre mois de cure pour le prix de trois.',
   '1 boîte de 60 offerte', '/images/produits/forcapil-pack.webp', 0),
  ('EffiNov Oméga 3', '100 capsules',
   'Complément à base d''huile de poissons sauvages, d''une marque française.',
   NULL, '/images/produits/effinov-omega-3.webp', 1),
  ('Ccygne Beauty Boost', '60 gummies, goût fraise',
   'Biotine, vitamine B6 et zinc en gummies vegan. Un mois à deux gummies par jour.',
   NULL, '/images/produits/ccygne-beauty-boost.webp', 2)
) AS v(nom, format, description, offre, image_url, order_index)
WHERE NOT EXISTS (SELECT 1 FROM produits_selection);
