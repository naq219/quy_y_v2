# Hướng Dẫn Thiết Lập Project NuxtHub + Turso Database

## 📖 Mục Lục

1. [Giới thiệu](#1-giới-thiệu)
2. [Yêu cầu hệ thống](#2-yêu-cầu-hệ-thống)
3. [Tạo Project NuxtHub mới](#3-tạo-project-nuxthub-mới)
4. [Thiết lập Turso Database](#4-thiết-lập-turso-database)
5. [Cấu hình NuxtHub kết nối Turso](#5-cấu-hình-nuxthub-kết-nối-turso)
6. [Tạo Database Schema](#6-tạo-database-schema)
7. [Tạo API Routes](#7-tạo-api-routes)
8. [Sử dụng NuxtHub Blob Storage](#8-sử-dụng-nuxthub-blob-storage)
9. [Chạy Development Server](#9-chạy-development-server)
10. [Deploy lên Cloudflare Pages](#10-deploy-lên-cloudflare-pages)
11. [Giới hạn và Tối ưu](#11-giới-hạn-và-tối-ưu)
12. [Troubleshooting](#12-troubleshooting)

---

## 1. Giới thiệu

### NuxtHub là gì?
**NuxtHub** là một nền tảng deployment cho Nuxt.js, tích hợp sẵn với Cloudflare để cung cấp:
- **Database**: D1 (SQLite-based)
- **Blob Storage**: R2 (S3-compatible)
- **KV Storage**: Workers KV
- **Caching**: Built-in caching layer

### Turso là gì?
**Turso** là database-as-a-service dựa trên **libSQL** (fork của SQLite), cung cấp:
- Edge database với latency thấp
- Replicas tự động trên toàn cầu
- Tương thích 100% với SQLite syntax
- Free tier hào phóng (9GB storage, 500 DBs)

### Tại sao kết hợp NuxtHub + Turso?
- **Flexibility**: Turso cho phép quản lý database độc lập với Cloudflare
- **Scalability**: Turso hỗ trợ read replicas trên nhiều region
- **Migration**: Dễ dàng migrate data giữa các environments
- **CLI Tools**: Turso CLI mạnh mẽ cho quản lý database

---

## 2. Yêu cầu hệ thống

### Tools cần cài đặt

```bash
# Node.js (v18 trở lên)
node --version

# Package Manager (chọn 1 trong 3)
npm --version
# hoặc
pnpm --version  # Khuyến nghị
# hoặc
yarn --version

# Turso CLI
# Windows (PowerShell)
irm get.turso.tech | iex

# macOS / Linux
curl -sSfL https://get.turso.tech/install.sh | bash

# Wrangler CLI (Cloudflare)
npm install -g wrangler
```

### Tài khoản cần có
- [Turso Account](https://turso.tech) - Free
- [Cloudflare Account](https://cloudflare.com) - Free
- [NuxtHub Account](https://hub.nuxt.com) (Optional) - Free

---

## 3. Tạo Project NuxtHub mới

### 3.1. Khởi tạo project

```bash
# Tạo project mới với NuxtHub template
npx nuxi@latest init my-project -t hub

# Di chuyển vào thư mục project
cd my-project

# Cài đặt dependencies
pnpm install
# hoặc: npm install
```

### 3.2. Cấu trúc thư mục

```
my-project/
├── app/
│   ├── assets/
│   │   └── css/
│   │       └── main.css
│   ├── components/
│   ├── composables/
│   ├── layouts/
│   ├── pages/
│   │   └── index.vue
│   └── app.vue
├── public/
├── server/
│   ├── api/
│   ├── database/
│   │   └── migrations/
│   ├── routes/
│   └── utils/
├── .env
├── .env.example
├── nuxt.config.ts
├── package.json
└── wrangler.json
```

### 3.3. Cài đặt Turso Client

```bash
# Cài đặt libSQL client
pnpm add @libsql/client
# hoặc: npm install @libsql/client
```

---

## 4. Thiết lập Turso Database

### 4.1. Đăng nhập Turso CLI

```bash
turso auth login
```

### 4.2. Tạo Database mới

```bash
# Tạo database với tên tùy chọn
turso db create my-database

# Hoặc tạo với region cụ thể (chọn gần Việt Nam)
turso db create my-database --location hkg  # Hong Kong
turso db create my-database --location sin  # Singapore
```

### 4.3. Lấy thông tin kết nối

```bash
# Lấy Database URL
turso db show my-database --url

# Kết quả: libsql://my-database-username.turso.io

# Tạo Auth Token
turso db tokens create my-database

# Kết quả: eyJhbGciOiJFZERTQSIsInR5cCI6IkpXVCJ9...
```

### 4.4. Lưu vào file `.env`

Tạo file `.env` tại root của project:

```env
# Turso Database Configuration
TURSO_DATABASE_URL=libsql://my-database-username.turso.io
TURSO_AUTH_TOKEN=eyJhbGciOiJFZERTQSIsInR5cCI6IkpXVCJ9...

# NuxtHub Config (optional)
NUXT_PUBLIC_HELLO_TEXT="Hello from the Edge 👋"
```

### 4.5. Tạo file `.env.example`

```env
# Turso Database Configuration
TURSO_DATABASE_URL=libsql://your-database.turso.io
TURSO_AUTH_TOKEN=your-auth-token

# NuxtHub Config
NUXT_PUBLIC_HELLO_TEXT="Hello from the Edge 👋"
```

> ⚠️ **Quan trọng**: Thêm `.env` vào `.gitignore` để bảo vệ credentials!

---

## 5. Cấu hình NuxtHub kết nối Turso

### 5.1. Cập nhật `nuxt.config.ts`

```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  // Modules
  modules: [
    '@nuxthub/core',
    '@nuxt/eslint'
  ],

  // Global CSS
  css: ['~/assets/css/main.css'],

  // App configuration
  app: {
    head: {
      title: 'My NuxtHub App',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'My awesome NuxtHub application' }
      ],
      link: [
        // Google Fonts (optional)
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap' }
      ]
    }
  },

  // Development tools
  devtools: { enabled: true },

  // Environment variables
  runtimeConfig: {
    // Server-only (không expose ra client)
    tursoUrl: process.env.TURSO_DATABASE_URL || '',
    tursoAuthToken: process.env.TURSO_AUTH_TOKEN || '',
    
    // Public (có thể truy cập từ client)
    public: {
      helloText: 'Hello from the Edge 👋'
    }
  },

  // Nuxt 4 compatibility
  future: { compatibilityVersion: 4 },
  compatibilityDate: '2025-03-01',

  // NuxtHub features
  hub: {
    database: true,  // Enable D1 (có thể dùng song song với Turso)
    blob: true       // Enable R2 Blob Storage
  },

  // Route rules
  routeRules: {
    '/': { ssr: true },
    '/api/**': { ssr: true },
    '/admin/**': { ssr: true }
  },

  // Nitro configuration for Cloudflare
  nitro: {
    preset: 'cloudflare-pages'
  }
})
```

### 5.2. Tạo Turso Utility

Tạo file `server/utils/turso.ts`:

```typescript
// server/utils/turso.ts
import { createClient } from '@libsql/client'

let db: ReturnType<typeof createClient> | null = null

/**
 * Sử dụng Turso client với singleton pattern
 * Phù hợp cho long-running processes
 */
export function useTurso() {
  if (db) return db

  const config = useRuntimeConfig()

  db = createClient({
    url: config.tursoUrl || process.env.TURSO_DATABASE_URL || '',
    authToken: config.tursoAuthToken || process.env.TURSO_AUTH_TOKEN || ''
  })

  return db
}

/**
 * Lấy fresh client mỗi lần gọi
 * Phù hợp cho serverless environments
 */
export function getTursoClient() {
  const config = useRuntimeConfig()

  return createClient({
    url: config.tursoUrl || process.env.TURSO_DATABASE_URL || '',
    authToken: config.tursoAuthToken || process.env.TURSO_AUTH_TOKEN || ''
  })
}
```

---

## 6. Tạo Database Schema

### 6.1. Tạo Migration File

Tạo file `server/database/migrations/0001_create_tables.sql`:

```sql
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
  images TEXT,  -- JSON array stored as TEXT
  is_visible INTEGER DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);

-- Insert default categories
INSERT OR IGNORE INTO categories (name, slug) VALUES 
  ('Danh mục 1', 'danh-muc-1'),
  ('Danh mục 2', 'danh-muc-2'),
  ('Danh mục 3', 'danh-muc-3');
```

### 6.2. Chạy Migration

Có 2 cách chạy migration:

**Cách 1: Thông qua Turso CLI**

```bash
# Kết nối shell vào database
turso db shell my-database

# Paste SQL commands và chạy
```

**Cách 2: Tạo Migration Script**

Tạo file `migrate.mjs` tại root:

```javascript
// migrate.mjs
import { createClient } from '@libsql/client'
import { readFileSync } from 'fs'
import { config } from 'dotenv'

// Load .env
config()

const db = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN
})

async function migrate() {
  console.log('🚀 Starting migration...')
  
  // Read SQL file
  const sql = readFileSync('./server/database/migrations/0001_create_tables.sql', 'utf-8')
  
  // Split by semicolon and filter empty statements
  const statements = sql
    .split(';')
    .map(s => s.trim())
    .filter(s => s.length > 0)
  
  for (const statement of statements) {
    try {
      await db.execute(statement)
      console.log('✅ Executed:', statement.substring(0, 50) + '...')
    } catch (error) {
      console.error('❌ Error:', error.message)
    }
  }
  
  console.log('✨ Migration complete!')
}

migrate()
```

Chạy migration:

```bash
node migrate.mjs
```

---

## 7. Tạo API Routes

### 7.1. GET - Lấy danh sách

Tạo file `server/api/products/index.get.ts`:

```typescript
// server/api/products/index.get.ts
import { getTursoClient } from '../../utils/turso'

export default defineEventHandler(async (event) => {
  const db = getTursoClient()
  
  // Query parameters
  const query = getQuery(event)
  const showHidden = query.showHidden === 'true'

  let sql = `
    SELECT 
      p.id, p.name, p.price, p.category_id, p.category_label,
      p.description, p.full_description, p.image, p.images,
      p.is_visible, p.created_at
    FROM products p
  `

  // Filter visible products (unless admin)
  if (!showHidden) {
    sql += ` WHERE p.is_visible = 1 OR p.is_visible IS NULL`
  }

  sql += ` ORDER BY p.id DESC`

  const result = await db.execute(sql)

  // Parse JSON fields
  const products = result.rows.map((p: any) => ({
    ...p,
    images: p.images ? JSON.parse(p.images) : [],
    category: p.category_label
  }))

  return { products }
})
```

### 7.2. POST - Tạo mới

Tạo file `server/api/products/index.post.ts`:

```typescript
// server/api/products/index.post.ts
import { getTursoClient } from '../../utils/turso'

export default defineEventHandler(async (event) => {
  const db = getTursoClient()
  const body = await readBody(event)

  // Validate required fields
  if (!body.name || !body.price || !body.category_id) {
    throw createError({
      statusCode: 400,
      message: 'Tên, giá và danh mục là bắt buộc'
    })
  }

  // Get category name
  const catResult = await db.execute({
    sql: 'SELECT name FROM categories WHERE id = ?',
    args: [body.category_id]
  })
  const categoryLabel = catResult.rows[0]?.name || ''

  // Insert product
  const result = await db.execute({
    sql: `INSERT INTO products (
      name, price, category_id, category_label, 
      description, full_description, image, images, is_visible
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    args: [
      body.name,
      body.price,
      body.category_id,
      categoryLabel,
      body.description || '',
      body.full_description || '',
      body.image || '',
      JSON.stringify(body.images || []),
      body.is_visible ?? true
    ]
  })

  return {
    success: true,
    id: Number(result.lastInsertRowid),
    message: 'Đã thêm thành công'
  }
})
```

### 7.3. PUT - Cập nhật

Tạo file `server/api/products/[id].put.ts`:

```typescript
// server/api/products/[id].put.ts
import { getTursoClient } from '../../utils/turso'

export default defineEventHandler(async (event) => {
  const db = getTursoClient()
  const id = getRouterParam(event, 'id')
  const body = await readBody(event)

  if (!id) {
    throw createError({
      statusCode: 400,
      message: 'ID là bắt buộc'
    })
  }

  // Get category name if category changed
  let categoryLabel = body.category_label
  if (body.category_id) {
    const catResult = await db.execute({
      sql: 'SELECT name FROM categories WHERE id = ?',
      args: [body.category_id]
    })
    categoryLabel = catResult.rows[0]?.name || categoryLabel
  }

  await db.execute({
    sql: `UPDATE products SET
      name = ?, price = ?, category_id = ?, category_label = ?,
      description = ?, full_description = ?, image = ?, images = ?,
      is_visible = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?`,
    args: [
      body.name,
      body.price,
      body.category_id,
      categoryLabel,
      body.description || '',
      body.full_description || '',
      body.image || '',
      JSON.stringify(body.images || []),
      body.is_visible ?? true,
      id
    ]
  })

  return {
    success: true,
    message: 'Đã cập nhật thành công'
  }
})
```

### 7.4. DELETE - Xóa

Tạo file `server/api/products/[id].delete.ts`:

```typescript
// server/api/products/[id].delete.ts
import { getTursoClient } from '../../utils/turso'

export default defineEventHandler(async (event) => {
  const db = getTursoClient()
  const id = getRouterParam(event, 'id')

  if (!id) {
    throw createError({
      statusCode: 400,
      message: 'ID là bắt buộc'
    })
  }

  await db.execute({
    sql: 'DELETE FROM products WHERE id = ?',
    args: [id]
  })

  return {
    success: true,
    message: 'Đã xóa thành công'
  }
})
```

### 7.5. Categories API

Tạo file `server/api/categories/index.get.ts`:

```typescript
// server/api/categories/index.get.ts
import { getTursoClient } from '../../utils/turso'

export default defineEventHandler(async () => {
  const db = getTursoClient()
  
  const result = await db.execute('SELECT * FROM categories ORDER BY id')
  
  return { categories: result.rows }
})
```

---

## 8. Sử dụng NuxtHub Blob Storage

### 8.1. Upload File API

Tạo file `server/api/upload.post.ts`:

```typescript
// server/api/upload.post.ts
export default defineEventHandler(async (event) => {
  // Đọc form data từ request
  const formData = await readFormData(event)
  const file = formData.get('file') as File

  if (!file) {
    throw createError({
      statusCode: 400,
      message: 'Không có file được upload'
    })
  }

  // Validate file type
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
  if (!allowedTypes.includes(file.type)) {
    throw createError({
      statusCode: 400,
      message: 'Chỉ chấp nhận file ảnh (JPEG, PNG, WebP, GIF)'
    })
  }

  // Generate unique filename
  const ext = file.name.split('.').pop()
  const filename = `products/${Date.now()}-${Math.random().toString(36).substring(7)}.${ext}`

  // Upload to NuxtHub Blob (R2)
  const blob = hubBlob()
  const result = await blob.put(filename, file, {
    contentType: file.type,
    addRandomSuffix: false
  })

  return {
    success: true,
    url: result.pathname,
    filename: result.pathname
  }
})
```

### 8.2. Serve Images Route

Tạo file `server/routes/images/[...pathname].get.ts`:

```typescript
// server/routes/images/[...pathname].get.ts
export default defineEventHandler(async (event) => {
  const pathname = getRouterParam(event, 'pathname')
  
  if (!pathname) {
    throw createError({
      statusCode: 404,
      message: 'Image not found'
    })
  }

  // Serve từ NuxtHub Blob
  return hubBlob().serve(event, pathname)
})
```

### 8.3. Sử dụng trong Component

```vue
<template>
  <div>
    <input type="file" @change="handleUpload" accept="image/*" />
    <img v-if="imageUrl" :src="imageUrl" alt="Uploaded" />
  </div>
</template>

<script setup lang="ts">
const imageUrl = ref('')

async function handleUpload(event: Event) {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  
  if (!file) return

  const formData = new FormData()
  formData.append('file', file)

  const { data } = await useFetch('/api/upload', {
    method: 'POST',
    body: formData
  })

  if (data.value?.success) {
    // URL để hiển thị image
    imageUrl.value = `/images/${data.value.url}`
  }
}
</script>
```

---

## 9. Chạy Development Server

### 9.1. Start Development

```bash
# Chạy dev server
pnpm dev
# hoặc: npm run dev

# Server sẽ chạy tại: http://localhost:3000
```

### 9.2. NuxtHub DevTools

Khi chạy development, NuxtHub sẽ tự động:
- Tạo local D1 database tại `.data/hub/`
- Tạo local R2 storage tại `.data/hub/blobs/`
- Mở NuxtHub Admin tại: `http://localhost:3000/__nuxt_hub__`

### 9.3. Preview Production Build

```bash
# Build production
pnpm build

# Preview với NuxtHub
pnpm preview
# hoặc: npx nuxthub preview
```

---

## 10. Deploy lên Cloudflare Pages

### 10.1. Đăng nhập Wrangler

```bash
wrangler login
```

### 10.2. Cấu hình `wrangler.json`

```json
{
  "name": "my-nuxthub-app",
  "compatibility_date": "2025-03-01",
  "pages_build_output_dir": "dist"
}
```

### 10.3. Deploy Commands

```bash
# Build và Deploy (Production)
pnpm build && npx wrangler pages deploy dist --project-name=my-app --branch=main

# Deploy Preview
pnpm build && npx wrangler pages deploy dist --project-name=my-app
```

### 10.4. Thiết lập Environment Variables

Trên Cloudflare Dashboard:
1. Vào **Pages** → **Your Project** → **Settings** → **Environment Variables**
2. Thêm các biến:
   - `TURSO_DATABASE_URL`
   - `TURSO_AUTH_TOKEN`
3. Click **Save**

Hoặc qua Wrangler CLI:

```bash
# Set secret
wrangler pages secret put TURSO_DATABASE_URL
wrangler pages secret put TURSO_AUTH_TOKEN
```

### 10.5. GitHub Actions (CI/CD)

Tạo file `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Cloudflare Pages

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          
      - name: Setup pnpm
        uses: pnpm/action-setup@v2
        with:
          version: 9
          
      - name: Install dependencies
        run: pnpm install
        
      - name: Build
        run: pnpm build
        env:
          TURSO_DATABASE_URL: ${{ secrets.TURSO_DATABASE_URL }}
          TURSO_AUTH_TOKEN: ${{ secrets.TURSO_AUTH_TOKEN }}
          
      - name: Deploy to Cloudflare Pages
        uses: cloudflare/wrangler-action@v3
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
          command: pages deploy dist --project-name=my-app --branch=main --commit-dirty=true
```

---

## 11. Giới hạn và Tối ưu

### 11.1. Cloudflare Workers/Pages Limits

| Loại | Free Plan | Paid Plan |
|------|-----------|-----------|
| **Worker script size** | 1 MB | 10 MB |
| **CPU time per request** | 10ms | 30s |
| **Subrequests per request** | 50 | 1000 |
| **D1 Database size** | 5 GB | 10 GB |
| **R2 Storage** | 10 GB | Unlimited |

### 11.2. Turso Limits (Free Plan)

| Loại | Giới hạn |
|------|----------|
| **Storage** | 9 GB |
| **Databases** | 500 |
| **Locations** | 3 |
| **Rows read/month** | 1 billion |
| **Rows written/month** | 25 million |

### 11.3. Kiểm tra Bundle Size

```bash
# Build và xem bundle size
pnpm build

# Output sẽ hiển thị:
# Σ Total size: XXX kB (YYY kB gzip)
```

### 11.4. Tối ưu Bundle Size

1. **Lazy Loading Components**
```vue
<script setup>
// Thay vì import trực tiếp
// import HeavyComponent from './HeavyComponent.vue'

// Sử dụng defineAsyncComponent
const HeavyComponent = defineAsyncComponent(() => 
  import('./HeavyComponent.vue')
)
</script>
```

2. **Tree Shaking Imports**
```typescript
// ❌ Không nên
import _ from 'lodash'

// ✅ Nên
import { debounce, throttle } from 'lodash-es'
```

3. **Dynamic Imports cho Routes**
```typescript
// nuxt.config.ts - Nuxt tự động làm điều này
// Các pages sẽ được code-split tự động
```

---

## 12. Troubleshooting

### 12.1. Lỗi kết nối Turso

**Lỗi**: `LibsqlError: Network error`

**Giải pháp**:
```bash
# Kiểm tra URL đúng format
echo $TURSO_DATABASE_URL
# Phải là: libsql://database-name.turso.io

# Kiểm tra token còn valid
turso db tokens list my-database

# Tạo token mới nếu cần
turso db tokens create my-database
```

### 12.2. Lỗi Build vượt 1MB

**Lỗi**: `Worker size exceeded 1MB limit`

**Giải pháp**:
1. Kiểm tra dependencies không cần thiết
2. Sử dụng dynamic imports
3. Nâng cấp Cloudflare Paid plan

### 12.3. Lỗi Blob Storage local

**Lỗi**: `hubBlob is not defined`

**Giải pháp**: Đảm bảo `hub.blob: true` trong `nuxt.config.ts`

### 12.4. CORS Error từ Admin Panel

**Giải pháp**: Thêm CORS headers trong API:

```typescript
// server/api/[...].ts
export default defineEventHandler(async (event) => {
  // Set CORS headers
  setResponseHeaders(event, {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization'
  })
  
  // Handle preflight
  if (event.method === 'OPTIONS') {
    return null
  }
  
  // Your logic here
})
```

---

## 📚 Tài liệu tham khảo

- [NuxtHub Documentation](https://hub.nuxt.com/docs)
- [Turso Documentation](https://docs.turso.tech)
- [Cloudflare Workers Limits](https://developers.cloudflare.com/workers/platform/limits/)
- [Cloudflare Pages Limits](https://developers.cloudflare.com/pages/platform/limits/)
- [libSQL Client](https://github.com/tursodatabase/libsql-client-ts)
- [Nuxt 3 Documentation](https://nuxt.com/docs)

---

## 🎉 Kết luận

Bạn đã hoàn thành việc thiết lập project NuxtHub + Turso! Stack này cung cấp:

✅ **Server-Side Rendering** với Nuxt 3  
✅ **Edge Database** với Turso (global replicas)  
✅ **Blob Storage** với Cloudflare R2  
✅ **Free Hosting** với Cloudflare Pages  
✅ **Zero Cold Start** cho static pages  

Chúc bạn code vui vẻ! 🚀
