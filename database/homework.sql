CREATE TABLE IF NOT EXISTS items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  done INTEGER NOT NULL DEFAULT 0
);

INSERT INTO items (title) VALUES ('อ่านเรื่องสั้นและเขียนสรุป 1 หน้า');
INSERT INTO items (title) VALUES ('ทำแบบฝึกหัดคณิตศาสตร์เรื่องสมการเชิงเส้น');
INSERT INTO items (title) VALUES ('จัดทำรายงานวิทยาศาสตร์เรื่องแรงเสียดทาน');
