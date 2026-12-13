-- ============================================================
-- Store Rating App — Database Schema
-- Run once inside store_rating_db
-- ============================================================

USE store_rating_db;

-- ---------- USERS ----------
CREATE TABLE IF NOT EXISTS users (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  name         VARCHAR(60)  NOT NULL,
  email        VARCHAR(255) NOT NULL UNIQUE,
  password     VARCHAR(255) NOT NULL,
  address      VARCHAR(400) NOT NULL,
  role         ENUM('ADMIN','USER','OWNER') NOT NULL DEFAULT 'USER',
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ---------- STORES ----------
CREATE TABLE IF NOT EXISTS stores (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(60)  NOT NULL,
  email       VARCHAR(255) NOT NULL UNIQUE,
  address     VARCHAR(400) NOT NULL,
  owner_id    INT NULL,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_store_owner
    FOREIGN KEY (owner_id) REFERENCES users(id)
    ON DELETE SET NULL
);

-- ---------- RATINGS ----------
CREATE TABLE IF NOT EXISTS ratings (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  store_id    INT NOT NULL,
  user_id     INT NOT NULL,
  rating      TINYINT NOT NULL,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT chk_rating_range CHECK (rating BETWEEN 1 AND 5),
  CONSTRAINT uq_store_user    UNIQUE (store_id, user_id),
  CONSTRAINT fk_rating_store  FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE CASCADE,
  CONSTRAINT fk_rating_user   FOREIGN KEY (user_id)  REFERENCES users(id)  ON DELETE CASCADE
);