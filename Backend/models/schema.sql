-- DermaCare Clinic PostgreSQL schema
-- Run once against your database, then optional seed at the bottom.

CREATE TABLE IF NOT EXISTS role (
  role_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  role_name VARCHAR NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS permission (
  permission_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  permission_name VARCHAR NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS role_permission (
  role_id INTEGER NOT NULL REFERENCES role (role_id) ON DELETE CASCADE,
  permission_id INTEGER NOT NULL REFERENCES permission (permission_id) ON DELETE CASCADE,
  PRIMARY KEY (role_id, permission_id)
);

CREATE TABLE IF NOT EXISTS users (
  user_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  username VARCHAR NOT NULL,
  email VARCHAR UNIQUE NOT NULL,
  password VARCHAR NOT NULL,
  phonenumber VARCHAR NOT NULL,
  age INTEGER NOT NULL,
  gender VARCHAR,
  role_id INTEGER REFERENCES role (role_id) DEFAULT 2,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS services (
  services_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  services_name VARCHAR NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  price DECIMAL(10, 2),
  image_url VARCHAR,
  video_url VARCHAR
);

CREATE TABLE IF NOT EXISTS booking (
  book_id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users (user_id) ON DELETE CASCADE,
  user_name VARCHAR,
  service_id INTEGER REFERENCES services (services_id) ON DELETE SET NULL,
  service_name VARCHAR,
  time TIMESTAMP NOT NULL,
  status VARCHAR DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS article (
  article_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  services_id INTEGER REFERENCES services (services_id) ON DELETE SET NULL,
  user_id INTEGER REFERENCES users (user_id) ON DELETE SET NULL,
  title VARCHAR,
  content TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS comments (
  comment_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  article_id INTEGER NOT NULL REFERENCES article (article_id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users (user_id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS orders (
  order_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users (user_id) ON DELETE CASCADE,
  total_price DECIMAL(10, 2),
  status VARCHAR DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS skin_product (
  product_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  product_name VARCHAR NOT NULL,
  description TEXT,
  order_id INTEGER REFERENCES orders (order_id) ON DELETE SET NULL,
  user_id INTEGER REFERENCES users (user_id) ON DELETE SET NULL,
  deliver_at TIMESTAMP,
  image_url VARCHAR,
  price DECIMAL(10, 2) NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS payment (
  payment_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  product_id INTEGER REFERENCES skin_product (product_id) ON DELETE SET NULL,
  product_name VARCHAR,
  order_id INTEGER REFERENCES orders (order_id) ON DELETE SET NULL,
  user_id INTEGER REFERENCES users (user_id) ON DELETE SET NULL,
  user_phonenumber VARCHAR,
  price DECIMAL(10, 2),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Seed roles & permissions
INSERT INTO role (role_name) VALUES ('Admin'), ('User')
ON CONFLICT (role_name) DO NOTHING;

INSERT INTO permission (permission_name)
VALUES ('create'), ('view'), ('update'), ('delete')
ON CONFLICT (permission_name) DO NOTHING;

INSERT INTO role_permission (role_id, permission_id)
SELECT r.role_id, p.permission_id
FROM role r
CROSS JOIN permission p
WHERE r.role_name = 'Admin'
ON CONFLICT DO NOTHING;

INSERT INTO role_permission (role_id, permission_id)
SELECT r.role_id, p.permission_id
FROM role r
JOIN permission p ON p.permission_name IN ('create', 'view')
WHERE r.role_name = 'User'
ON CONFLICT DO NOTHING;

INSERT INTO services (services_name, description, price, image_url)
VALUES
  ('استشارة جلدية', 'تقييم شامل للبشرة وخطة علاج مخصصة مع طبيب الجلدية.', 25.00, '/images/consultation.jpg'),
  ('تنظيف البشرة العميق', 'جلسة تنظيف طبي لإزالة الشوائب وتنقية المسام.', 45.00, '/images/facial-treatment.jpg'),
  ('هيدرافيشل', 'ترطيب عميق وتنشيط البشرة بجهاز HydraFacial.', 80.00, '/images/hydrafacial.jpg'),
  ('ليزر تجديد البشرة', 'جلسات ليزر لطيفة لتوحيد اللون وتحفيز الكولاجين.', 120.00, '/images/laser-skin.jpg'),
  ('علاج حب الشباب', 'بروتوكول طبي لحَب الشباب والندبات الخفيفة.', 60.00, '/images/acne-care.jpg'),
  ('تقشير كيميائي لطيف', 'تقشير طبي لتحسين الملمس والإشراق.', 70.00, '/images/facial-treatment.jpg')
ON CONFLICT DO NOTHING;

INSERT INTO skin_product (product_name, description, price, image_url)
VALUES
  ('سيروم فيتامين C', 'مضاد أكسدة يومي لتوحيد اللون وإشراق البشرة.', 28.00, '/images/product-serum.jpg'),
  ('كريم ترطيب عميق', 'مرطب غني مناسب للبشرة الجافة والحساسة.', 22.00, '/images/product-cream.jpg'),
  ('واقي شمس طبي SPF50', 'حماية واسعة الطيف بملمس خفيف.', 18.00, '/images/product-spf.jpg'),
  ('مجموعة العناية اليومية', 'سيروم + مرطب + واقي شمس بتركيبة العيادة.', 55.00, '/images/skincare-products.jpg')
ON CONFLICT DO NOTHING;

CREATE TABLE IF NOT EXISTS video_clip (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title VARCHAR NOT NULL,
  subtitle VARCHAR,
  description TEXT,
  category VARCHAR,
  duration VARCHAR,
  thumbnail VARCHAR,
  video_url VARCHAR NOT NULL,
  featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

INSERT INTO video_clip (title, subtitle, description, category, duration, thumbnail, video_url, featured)
VALUES
  ('خطوات جلسة الهيدرافيشل لتنظيف البشرة', 'شاهد طريقة التنظيف العميق وضخ السيرومات المغذية', 'تعتمد تقنية HydraFacial على إزالة الخلايا الميتة والشوائب واستبدالها بسيرومات حمض الهيالورونيك لمظهر يشع بالنضارة.', 'تنظيف وترطيب', '1:45', '/images/hydrofacialll.webp', 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', true),
  ('تقنية الليزر لتجديد وتوحيد لون البشرة', 'علاج لطيف بدون ألم لتوحيد لون البشرة وتحفيز الكولاجين', 'استعراض لتقنيات الليزر المعتمدة في عيادة DermaCare لتحسين الملمس وتقليل المسامات تحت إشراف أخصائيين.', 'علاج بالليزر', '2:10', '/images/laser-skin.jpg', 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4', true),
  ('الروتين اليومي الصحي للعناية بالبشرة', 'نصائح أطباء الجلدية للوقاية والترطيب اليومي', 'شرح كامل للطريقة الصحيحة لاستخدام واقي الشمس، سيروم فيتامين C، والمرطبات وفقاً لنوع بشرتك.', 'نصائح العيادة', '3:05', '/images/consultation.jpg', 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', false),
  ('علاج وتصفية البشرة المعرضة لحب الشباب', 'بروتوكول طبي متكامل للسيطرة على الإفرازات والندبات', 'توضيح مراحل التقشير الخفيف وتنقية البشرة الدهنية للحصول على ملمس ناعم وخالي من العيوب.', 'علاج حب الشباب', '2:30', '/images/acne-care.jpg', 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4', false)
ON CONFLICT DO NOTHING;

