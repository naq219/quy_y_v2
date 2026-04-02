Write-Host "🚀 Bắt đầu quá trình Build & Deploy..." -ForegroundColor Cyan

# Build Nuxt project
Write-Host "📦 Đang build project..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Build thất bại!" -ForegroundColor Red
    exit 1
}

# Deploy to Cloudflare Pages (Production)
Write-Host "☁️ Đang deploy lên Cloudflare Pages (Production)..." -ForegroundColor Yellow
npx wrangler pages deploy dist --project-name=phathanhnghean --branch=main --commit-dirty=true

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Deploy thất bại!" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Deploy thành công!" -ForegroundColor Green
Write-Host "🌐 Website: https://phathanhnghean.pages.dev/" -ForegroundColor Cyan
