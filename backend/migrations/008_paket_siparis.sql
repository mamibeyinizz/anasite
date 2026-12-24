-- WhatsApp Paket Sipariş modülünü (qr-paket-siparis) lisans kataloğuna ekler ve paket şablonlarını düzeltir.
-- Modül adı kısıtı tek tek slug listesinden biçim kuralına çevrilir: yeni modül için şema değişmez,
-- geçerli adlar listesi uygulamadadır (License\Validator::MODULE_SLUGS).
-- Yeniden uygulanabilir; kayıt silmez. Mevcut lisansların modülleri değişmez.

CREATE TABLE IF NOT EXISTS schema_migrations (
  name VARCHAR(64) NOT NULL,
  applied_at DATETIME NOT NULL,
  PRIMARY KEY (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET @qrl_chk := (
  SELECT COUNT(*) FROM information_schema.TABLE_CONSTRAINTS
  WHERE CONSTRAINT_SCHEMA = DATABASE() AND TABLE_NAME = 'license_modules' AND CONSTRAINT_NAME = 'chk_license_module_slug'
);
SET @qrl_sql := IF(@qrl_chk > 0, 'ALTER TABLE license_modules DROP CONSTRAINT chk_license_module_slug', 'DO 0');
PREPARE qrl_stmt FROM @qrl_sql;
EXECUTE qrl_stmt;
DEALLOCATE PREPARE qrl_stmt;

SET @qrl_chk := (
  SELECT COUNT(*) FROM information_schema.TABLE_CONSTRAINTS
  WHERE CONSTRAINT_SCHEMA = DATABASE() AND TABLE_NAME = 'license_modules' AND CONSTRAINT_NAME = 'chk_license_module_name'
);
SET @qrl_sql := IF(@qrl_chk = 0, 'ALTER TABLE license_modules ADD CONSTRAINT chk_license_module_name CHECK (module_slug REGEXP ''^[a-z][a-z0-9-]{2,63}$'')', 'DO 0');
PREPARE qrl_stmt FROM @qrl_sql;
EXECUTE qrl_stmt;
DEALLOCATE PREPARE qrl_stmt;

SET @qrl_chk := (
  SELECT COUNT(*) FROM information_schema.TABLE_CONSTRAINTS
  WHERE CONSTRAINT_SCHEMA = DATABASE() AND TABLE_NAME = 'tier_modules' AND CONSTRAINT_NAME = 'chk_tier_module_slug'
);
SET @qrl_sql := IF(@qrl_chk > 0, 'ALTER TABLE tier_modules DROP CONSTRAINT chk_tier_module_slug', 'DO 0');
PREPARE qrl_stmt FROM @qrl_sql;
EXECUTE qrl_stmt;
DEALLOCATE PREPARE qrl_stmt;

SET @qrl_chk := (
  SELECT COUNT(*) FROM information_schema.TABLE_CONSTRAINTS
  WHERE CONSTRAINT_SCHEMA = DATABASE() AND TABLE_NAME = 'tier_modules' AND CONSTRAINT_NAME = 'chk_tier_module_name'
);
SET @qrl_sql := IF(@qrl_chk = 0, 'ALTER TABLE tier_modules ADD CONSTRAINT chk_tier_module_name CHECK (module_slug REGEXP ''^[a-z][a-z0-9-]{2,63}$'')', 'DO 0');
PREPARE qrl_stmt FROM @qrl_sql;
EXECUTE qrl_stmt;
DEALLOCATE PREPARE qrl_stmt;

-- Paket şablonları sitede satılan paketlerle eşitlenir (paketler/packages-data.js): eski tohumda Pro'da Servis Paneli
-- ve Masa Oturum Güvenliği yoktu, Temel'de Çoklu Dil yoktu. Şablon elle değiştirilmişse (satır sayısı 25 değilse) dokunulmaz;
-- o durumda yalnız paket sipariş eklenir. Verilmiş lisanslar etkilenmez.
SET @qrl_seed := (SELECT COUNT(*) = 25 FROM tier_modules);

DELETE FROM tier_modules WHERE @qrl_seed AND (
  (tier_slug = 'baslangic' AND module_slug = 'yorum-feedback')
  OR (tier_slug = 'pro' AND module_slug IN ('yorum-feedback', 'qr-analiz'))
);

INSERT IGNORE INTO tier_modules (tier_slug, module_slug)
SELECT n.tier_slug, n.module_slug FROM (
  SELECT 'baslangic' AS tier_slug, 'qr-ceviri' AS module_slug
  UNION ALL SELECT 'baslangic', 'header-footer-builder'
  UNION ALL SELECT 'pro', 'qr-servis-paneli'
  UNION ALL SELECT 'pro', 'qr-masa-oturum-guvenligi'
) AS n WHERE @qrl_seed;

INSERT IGNORE INTO tier_modules (tier_slug, module_slug) VALUES
  ('pro', 'qr-paket-siparis'),
  ('kurumsal', 'qr-paket-siparis');

UPDATE tiers SET label = 'Temel' WHERE slug = 'baslangic' AND label = 'Başlangıç';
UPDATE tiers SET label = 'Plus' WHERE slug = 'kurumsal' AND label = 'Kurumsal';

INSERT IGNORE INTO schema_migrations (name, applied_at) VALUES ('008_paket_siparis.sql', UTC_TIMESTAMP());
