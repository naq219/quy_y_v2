<script setup lang="ts">
import { products as staticProducts, categories as staticCategories, type Product } from '~/data/products'

useSeoMeta({
  title: 'Phát Hành Nghệ An',
  description: '',
  ogTitle: 'Phát Hành Nghệ An',
  ogDescription: ''
})

// Lazy fetch products and categories from API (non-blocking)
// Page renders immediately with static data, then updates when API responds
const { data: apiProducts } = useFetch<{ products: any[] }>('/api/products', { lazy: true })
const { data: apiCategories } = useFetch<{ categories: any[] }>('/api/categories', { lazy: true })

// Use API data if available, otherwise fallback to static data
const products = computed<Product[]>(() => {
  if (apiProducts.value?.products && apiProducts.value.products.length > 0) {
    return apiProducts.value.products.map((p: any) => ({
      id: p.id,
      name: p.name,
      price: p.price,
      category: p.category || p.category_slug,
      categoryLabel: p.category_label,
      description: p.description,
      fullDescription: p.full_description,
      image: p.image,
      images: p.images || [],
      craftNote: p.craft_note
    }))
  }
  return staticProducts
})

const categories = computed(() => {
  if (apiCategories.value?.categories && apiCategories.value.categories.length > 0) {
    return [
      { id: 'all', name: 'Tất cả' },
      ...apiCategories.value.categories.map((c: any) => ({
        id: c.slug,
        name: c.name
      }))
    ]
  }
  return staticCategories
})

const activeCategory = ref('all')
const selectedProduct = ref<Product | null>(null)
const isDialogOpen = ref(false)

const filteredProducts = computed(() => {
  if (activeCategory.value === 'all') {
    return products.value
  }
  return products.value.filter(p => p.category === activeCategory.value)
})

const handleCategorySelect = (categoryId: string) => {
  activeCategory.value = categoryId
}

const handleProductClick = (product: Product) => {
  selectedProduct.value = product
  isDialogOpen.value = true
}

const handleDialogClose = () => {
  isDialogOpen.value = false
}
</script>

<template>
  <div class="page">
    <!-- Header -->
    <header class="header">
      <div class="header-content">
        <div class="logo">
          <div class="logo-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
          </div>
          <h2 class="logo-text">Phát Hành Nghệ An</h2>
        </div>
        <nav class="nav-links">
          <a href="#" class="nav-link">Giới thiệu</a>
          <a href="#" class="nav-link">Bộ sưu tập</a>
          <a href="#" class="nav-link">Liên hệ</a>
        </nav>
      </div>
    </header>

    <!-- Main Content -->
    <main class="main">
      <div class="container">
        <!-- Hero Section -->
        <section class="hero">
          <span class="hero-badge">Chào mừng đến với Phát Hành Nghệ An</span>
          
          <p class="hero-subtitle">
            Bao nhiêu phúc vẫn chưa vừa <br>
Chỉ cần chút tội đã thừa với ta <br>
Luân hồi mờ mịt nẻo xa <br>
Phúc là cánh cửa bước ra dần dần <br>
Tinh chuyên thiền định vô ngần <br>
Hướng tâm vô ngã bụi trần gió bay.
          </p>
          
          <!-- Zen Divider -->
          <div class="zen-divider">
            <span class="zen-circle">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
              </svg>
            </span>
          </div>
        </section>

        <!-- Category Filter -->
        <CategoryFilter 
          :categories="categories" 
          :active-category="activeCategory"
          @select="handleCategorySelect"
        />

        <!-- Products Grid -->
        <section class="products-section">
          <TransitionGroup name="products" tag="div" class="products-grid">
            <ProductCard
              v-for="product in filteredProducts"
              :key="product.id"
              :product="product"
              @click="handleProductClick"
            />
          </TransitionGroup>
          
          <p v-if="filteredProducts.length === 0" class="no-products">
            Không có sản phẩm nào trong danh mục này.
          </p>
        </section>
      </div>
    </main>

    <!-- Footer -->
    <footer class="footer">
      <div class="footer-content">
        <div class="footer-logo">
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
        </div>
        <div class="footer-links">
          <a href="#" class="footer-link">Về chúng tôi</a>
          <a href="#" class="footer-link">Vận chuyển</a>
          <a href="#" class="footer-link">Đổi trả</a>
          <a href="#" class="footer-link">Chính sách</a>
        </div>
        <div class="footer-divider"></div>
        <p class="footer-copyright">© 2024 Phát Hành Nghệ An. Bình an trong từng sản phẩm.</p>
      </div>
    </footer>

    <!-- Product Dialog -->
    <ProductDialog
      :product="selectedProduct"
      :is-open="isDialogOpen"
      @close="handleDialogClose"
    />
  </div>
</template>

<style scoped>
.page {
  min-height: 100vh;
  background-color: #f8f7f6;
  position: relative;
  overflow-x: hidden;
  font-family: 'Work Sans', sans-serif;
}

.container {
  max-width: 1024px;
  width: 100%;
  margin: 0 auto;
  padding: 0 1rem;
}

@media (min-width: 768px) {
  .container {
    padding: 0 2.5rem;
  }
}

/* Header */
.header {
  width: 100%;
  display: flex;
  justify-content: center;
  border-bottom: 1px solid #e6e2de;
  background-color: rgba(255, 255, 255, 0.5);
  backdrop-filter: blur(12px);
  position: sticky;
  top: 0;
  z-index: 50;
}

.header-content {
  max-width: 1280px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.5rem;
  white-space: nowrap;
}

@media (min-width: 768px) {
  .header-content {
    padding: 1rem 2.5rem;
  }
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: #181411;
}

.logo-icon {
  width: 2rem;
  height: 2rem;
  color: #d47311;
  display: flex;
  align-items: center;
  justify-content: center;
}

.logo-text {
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #181411;
  margin: 0;
}

.nav-links {
  display: none;
  align-items: center;
  gap: 2rem;
}

@media (min-width: 768px) {
  .nav-links {
    display: flex;
  }
}

.nav-link {
  font-size: 0.875rem;
  font-weight: 500;
  color: #181411;
  text-decoration: none;
  transition: color 0.3s ease;
}

.nav-link:hover {
  color: #d47311;
}

/* Hero */
.hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 0 2rem;
  text-align: center;
}

@media (min-width: 768px) {
  .hero {
    padding: 6rem 0 2.5rem;
  }
}

.hero-badge {
  color: #d47311;
  font-weight: 500;
  letter-spacing: 0.1em;
  font-size: 0.75rem;
  text-transform: uppercase;
  margin-bottom: 1.5rem;
}

.hero-title {
  max-width: 42rem;
  font-size: 2.25rem;
  font-weight: 300;
  color: #181411;
  line-height: 1.2;
  letter-spacing: -0.025em;
  margin: 0 0 1.5rem;
}

@media (min-width: 768px) {
  .hero-title {
    font-size: 3rem;
  }
}

.hero-subtitle {
  max-width: 32rem;
  font-size: 1.125rem;
  font-weight: 300;
  color: #897561;
  line-height: 1.6;
  margin: 0 auto;
}

/* Zen Divider */
.zen-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 2rem 0;
  width: 100%;
}

.zen-divider::before,
.zen-divider::after {
  content: '';
  flex: 1;
  border-bottom: 1px solid #e0ddd9;
  max-width: 100px;
}

.zen-circle {
  margin: 0 1rem;
  color: #d47311;
}

/* Products Section */
.products-section {
  padding-bottom: 5rem;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem 0.75rem;
}

@media (min-width: 640px) {
  .products-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 2.5rem 1.5rem;
  }
}

@media (min-width: 1024px) {
  .products-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.no-products {
  text-align: center;
  color: #897561;
  font-size: 1.125rem;
  padding: 4rem 0;
}

/* Products Transition */
.products-enter-active {
  transition: all 0.4s ease;
}

.products-leave-active {
  transition: all 0.3s ease;
  position: absolute;
}

.products-enter-from {
  opacity: 0;
  transform: scale(0.95) translateY(20px);
}

.products-leave-to {
  opacity: 0;
  transform: scale(0.95);
}

.products-move {
  transition: transform 0.4s ease;
}

/* Footer */
.footer {
  width: 100%;
  background-color: #edeae6;
  padding: 4rem 1rem;
}

.footer-content {
  max-width: 1024px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  text-align: center;
}

.footer-logo {
  width: 2rem;
  height: 2rem;
  color: rgba(212, 115, 17, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
}

@media (min-width: 768px) {
  .footer-links {
    gap: 3rem;
  }
}

.footer-link {
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: 0.025em;
  text-transform: uppercase;
  color: #897561;
  text-decoration: none;
  transition: color 0.3s ease;
}

.footer-link:hover {
  color: #d47311;
}

.footer-divider {
  height: 1px;
  width: 4rem;
  background-color: #d6cdc4;
}

.footer-copyright {
  font-size: 0.875rem;
  font-weight: 300;
  color: #a89988;
  margin: 0;
}
</style>
