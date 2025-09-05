PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    price INTEGER NOT NULL,
    stock INTEGER NOT NULL DEFAULT 0
);

INSERT INTO
    products (id, name, price, stock)
VALUES (1, 'T-shirt', 1999, 100),
    (2, 'Hoodie', 3999, 50),
    (3, 'Sticker Pack', 499, 500) ON CONFLICT (id) DO NOTHING;