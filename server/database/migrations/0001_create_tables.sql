-- Categories table
CREATE TABLE IF NOT EXISTS categories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  price INTEGER NOT NULL,
  category_id INTEGER NOT NULL,
  category_label TEXT NOT NULL,
  description TEXT,
  full_description TEXT,
  image TEXT,
  images TEXT,
  craft_note TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);

-- Insert default categories
INSERT OR IGNORE INTO categories (name, slug) VALUES 
  ('Tượng Phật', 'tuong-phat'),
  ('Tràng Hạt', 'trang-hat'),
  ('Đồ Thờ', 'do-tho'),
  ('Kinh Sách', 'kinh-sach');
