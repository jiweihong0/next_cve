-- Simple shopping system schema + seed data

CREATE TABLE IF NOT EXISTS products (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  sku VARCHAR(64) NOT NULL,
  name VARCHAR(255) NOT NULL,
  price_cents INT UNSIGNED NOT NULL,
  stock INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uniq_products_sku (sku)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO products (sku, name, price_cents, stock) VALUES
  ('SKU-0001', 'Basic T-Shirt', 590, 100),
  ('SKU-0002', 'Canvas Tote Bag', 450, 50),
  ('SKU-0003', 'Wireless Mouse', 1290, 25)
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  price_cents = VALUES(price_cents),
  stock = VALUES(stock);

-- Payments (mock) - references products.id
CREATE TABLE IF NOT EXISTS payments (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  product_id INT UNSIGNED NOT NULL,
  amount_cents INT UNSIGNED NOT NULL,
  currency CHAR(3) NOT NULL DEFAULT 'TWD',
  status ENUM('pending','paid','failed','refunded') NOT NULL DEFAULT 'paid',
  provider VARCHAR(32) NOT NULL DEFAULT 'mock',
  provider_ref VARCHAR(64) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_payments_product_id (product_id),
  CONSTRAINT fk_payments_product
    FOREIGN KEY (product_id) REFERENCES products(id)
    ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Fixed ids for deterministic seed data
INSERT INTO payments (id, product_id, amount_cents, currency, status, provider, provider_ref) VALUES
  (1, 1, 590,  'TWD', 'paid',    'mock', 'MOCK-ORDER-0001'),
  (2, 2, 450,  'TWD', 'paid',    'mock', 'MOCK-ORDER-0002'),
  (3, 3, 1290, 'TWD', 'failed',  'mock', 'MOCK-ORDER-0003'),
  (4, 1, 590,  'TWD', 'refunded','mock', 'MOCK-ORDER-0004'),
  (5, 1, 590,  'TWD', 'paid',    'mock', 'flag{plz_Update_nextjs_to_15.10.0}')
ON DUPLICATE KEY UPDATE
  product_id = VALUES(product_id),
  amount_cents = VALUES(amount_cents),
  currency = VALUES(currency),
  status = VALUES(status),
  provider = VALUES(provider),
  provider_ref = VALUES(provider_ref);


