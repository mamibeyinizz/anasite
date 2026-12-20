-- Eklenti güncelleme sunucusu: sürüm kayıtları.
-- Dosya (zip) belge kökü DIŞINDA, rastgele adla saklanır; file_path yalnız dosya adıdır.
-- audit_events.license_id NULL olabilir hale gelir (sürüm yükleme/yayın lisansa bağlı değildir).
-- Yeniden uygulanabilir; kayıt silmez.

CREATE TABLE IF NOT EXISTS plugin_releases (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  slug VARCHAR(64) NOT NULL DEFAULT 'qr-menu-suite',
  version VARCHAR(32) NOT NULL,
  sha256 CHAR(64) NOT NULL,
  size BIGINT UNSIGNED NOT NULL,
  file_path VARCHAR(64) NOT NULL,
  changelog TEXT NOT NULL,
  requires_php VARCHAR(16) NOT NULL DEFAULT '',
  requires_wp VARCHAR(16) NOT NULL DEFAULT '',
  tested_wp VARCHAR(16) NOT NULL DEFAULT '',
  status ENUM('taslak','yayinda','geri_cekildi') NOT NULL DEFAULT 'taslak',
  created_at DATETIME NOT NULL,
  published_at DATETIME NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_plugin_releases_slug_version (slug, version),
  KEY idx_plugin_releases_slug_status (slug, status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

ALTER TABLE audit_events MODIFY license_id BIGINT UNSIGNED NULL;

SET @qrl_upd_missing := (
  SELECT COUNT(*) = 0
  FROM information_schema.COLUMNS
  WHERE TABLE_SCHEMA = DATABASE()
    AND TABLE_NAME = 'licenses'
    AND COLUMN_NAME = 'last_update_check_at'
);

SET @qrl_upd_sql := IF(
  @qrl_upd_missing,
  'ALTER TABLE licenses ADD COLUMN last_update_check_at DATETIME NULL',
  'DO 0'
);

PREPARE qrl_upd_stmt FROM @qrl_upd_sql;
EXECUTE qrl_upd_stmt;
DEALLOCATE PREPARE qrl_upd_stmt;
