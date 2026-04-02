# Hướng Dẫn Deploy NuxtHub & Cloudflare D1 (Chuẩn)

Tài liệu này tổng hợp quy trình chuẩn để deploy dự án NuxtHub sử dụng Cloudflare D1 Database, đúc kết từ thực tế để tránh lỗi kết nối và đồng bộ.

## 1. Cấu hình `wrangler.json` (Quan Trọng Nhất)

File `wrangler.json` là bản đồ chỉ đường cho Cloudflare. Bạn **BẮT BUỘC** phải chỉ định đường dẫn chứa file migration.

```json
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "ten-du-an",
  "compatibility_date": "2024-12-01",
  "compatibility_flags": ["nodejs_compat"],
  "pages_build_output_dir": ".output/public",
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "ten-database-db",
      "database_id": "xxx-xxx-xxx-xxx",
      "migrations_dir": "server/database/migrations" 
    }
  ]
}
```

> **Lưu ý:** Dòng `"migrations_dir": "server/database/migrations"` là bắt buộc để Wrangler tìm thấy file SQL tạo bảng.

---

## 2. Quy Trình Setup Dự Án Mới (Từng Bước)

### Bước 1: Tạo Database trên Cloudflare
Chạy lệnh sau để tạo DB mới:
```bash
npx wrangler d1 create ten-du-an-db
```
Sau khi chạy, terminal sẽ in ra cấu hình `database_id`. Hãy copy nó vào file `wrangler.json`.

### Bước 2: Tạo Migration (File SQL)
Tạo bảng bằng cách viết migration thay vì chạy SQL thủ công:
```bash
npx nuxthub database migrations create init_tables
```
File `.sql` sẽ được tạo trong `server/database/migrations`. Viết code `CREATE TABLE` vào đó.

### Bước 3: Chạy Migration (Đồng bộ cấu trúc)

1.  **Local (Testing):** Chỉ cần chạy `npm run dev`. NuxtHub tự động chạy migration vào DB local.
2.  **Remote (Production):** Chạy lệnh sau để áp dụng cấu trúc lên Cloudflare D1:
    ```bash
    npx wrangler d1 migrations apply ten-du-an-db --remote
    ```

---

## 3. Liên Kết (Bindings) trên Cloudflare

Dù đã cấu hình trong `wrangler.json`, đôi khi bạn cần kiểm tra lại trên Dashboard để chắc chắn 100%.

1.  Truy cập [Cloudflare Dashboard](https://dash.cloudflare.com).
2.  Vào **Workers & Pages** -> Chọn dự án của bạn.
3.  Vào **Settings** -> **Bindings**.
4.  Đảm bảo có dòng sau:
    *   **Type:** D1 Database
    *   **Variable name:** `DB` (Phải trùng với `binding` trong `wrangler.json`)
    *   **Value:** `ten-du-an-db`

---

## 4. Tự Động Hóa Deploy (GitHub Actions)

Để không phải deploy thủ công, sử dụng file workflow `.github/workflows/deploy.yml` này. Nó bao gồm cả bước **tự động chạy migration**.

```yaml
name: Deploy to Cloudflare Pages

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Install pnpm
        uses: pnpm/action-setup@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'pnpm'

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Build
        run: pnpm run build
        env:
          NITRO_PRESET: cloudflare-pages

      # BƯỚC QUAN TRỌNG: Tự động cập nhật DB schema
      - name: Apply D1 Migrations
        uses: cloudflare/wrangler-action@v3
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
          command: d1 migrations apply ten-du-an-db --remote

      - name: Deploy
        uses: cloudflare/wrangler-action@v3
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
          command: pages deploy dist --project-name=ten-du-an --commit-dirty=true
```

---

## 5. Troubleshooting (Gỡ Lỗi)

*   **Lỗi `Missing Cloudflare DB binding (D1)`**:
    *   Nguyên nhân: Chưa thiết lập Binding trên Dashboard hoặc tên binding trong code (`hubDatabase()`) không khớp với `wrangler.json`.
    *   Khắc phục: Vào Dashboard thêm binding `DB`.

*   **Lỗi `UNIQUE constraint failed: migrations.name` hoặc bảng chưa có**:
    *   Nguyên nhân: Có thể bạn đã chạy lệnh SQL thủ công (`execute`) thay vì `migrations apply`, làm lệch lịch sử migration.
    *   Khắc phục: Sửa file migration dùng `CREATE TABLE IF NOT EXISTS` và `INSERT OR IGNORE`.

*   **Web chạy nhưng không có dữ liệu**:
    *   Nguyên nhân: Chưa chạy migration lên Remote hoặc chưa Seed dữ liệu.
    *   Khắc phục: Chạy `wrangler d1 migrations apply ... --remote` và vào trang Admin để Seed.
