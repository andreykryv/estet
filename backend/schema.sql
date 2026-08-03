CREATE DATABASE IF NOT EXISTS estet_autoplus CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE estet_autoplus;

CREATE TABLE IF NOT EXISTS leads (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    public_id CHAR(36) NOT NULL,
    name VARCHAR(120) NULL,
    contact VARCHAR(120) NOT NULL,
    vehicle VARCHAR(160) NULL,
    comment TEXT NULL,
    source VARCHAR(80) NOT NULL DEFAULT 'website',
    utm_source VARCHAR(160) NULL,
    utm_medium VARCHAR(160) NULL,
    utm_campaign VARCHAR(160) NULL,
    utm_content VARCHAR(160) NULL,
    utm_term VARCHAR(160) NULL,
    ip_hash CHAR(64) NOT NULL,
    user_agent VARCHAR(512) NULL,
    status ENUM('new','contacted','inspection','estimate','won','lost','spam') NOT NULL DEFAULT 'new',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_leads_public_id (public_id),
    KEY idx_leads_status_created (status, created_at),
    KEY idx_leads_source_created (source, created_at)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS lead_photos (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    lead_id BIGINT UNSIGNED NOT NULL,
    storage_path VARCHAR(500) NOT NULL,
    original_name VARCHAR(255) NOT NULL,
    mime_type VARCHAR(80) NOT NULL,
    size_bytes INT UNSIGNED NOT NULL,
    sha256 CHAR(64) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_lead_photos_lead (lead_id),
    CONSTRAINT fk_lead_photos_lead FOREIGN KEY (lead_id) REFERENCES leads(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS lead_rate_limits (
    limiter_key CHAR(64) NOT NULL,
    window_start DATETIME NOT NULL,
    request_count SMALLINT UNSIGNED NOT NULL DEFAULT 1,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (limiter_key, window_start),
    KEY idx_rate_limits_updated (updated_at)
) ENGINE=InnoDB;
