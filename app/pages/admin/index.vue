<script setup lang="ts">
definePageMeta({
  layout: 'admin'
})

useSeoMeta({
  title: 'Admin - Phát Hành Nghệ An',
  robots: 'noindex, nofollow'
})

interface Category {
  id: number
  name: string
  slug: string
}

interface Product {
  id: number
  name: string
  price: number
  category_id: number
  category_label: string
  description: string
  full_description: string
  image: string
  images: string[]
  craft_note: string
  is_visible: boolean | number
}

// State
const activeTab = ref<'categories' | 'products'>('products')
const categories = ref<Category[]>([])
const products = ref<Product[]>([])
const isLoading = ref(false)
const message = ref({ type: '', text: '' })

// Category form
const showCategoryForm = ref(false)
const categoryForm = ref({
  name: '',
  slug: ''
})

// Product form
const showProductForm = ref(false)
const editingProduct = ref<Product | null>(null)
const productForm = ref({
  name: '',
  price: 0,
  category_id: 0,
  description: '',
  full_description: '',
  image: '',
  images: ['', '', ''],
  craft_note: '',
  is_visible: true
})

// Fetch data
const fetchCategories = async () => {
  try {
    const data = await $fetch<{ categories: Category[] }>('/api/categories')
    categories.value = data.categories
  } catch (error) {
    console.error('Error fetching categories:', error)
  }
}

const fetchProducts = async () => {
  try {
    const data = await $fetch<{ products: Product[] }>('/api/products?showHidden=true')
    products.value = data.products
  } catch (error) {
    console.error('Error fetching products:', error)
  }
}

// Seed data
const seedData = async () => {
  isLoading.value = true
  try {
    const result = await $fetch<{ success: boolean, message: string }>('/api/seed', { method: 'POST' })
    message.value = { type: result.success ? 'success' : 'error', text: result.message }
    if (result.success) {
      await fetchCategories()
      await fetchProducts()
    }
  } catch (error: any) {
    message.value = { type: 'error', text: error.data?.message || 'Lỗi khi seed dữ liệu' }
  }
  isLoading.value = false
  setTimeout(() => message.value = { type: '', text: '' }, 3000)
}

// Category actions
const generateSlug = () => {
  categoryForm.value.slug = categoryForm.value.name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

const addCategory = async () => {
  if (!categoryForm.value.name || !categoryForm.value.slug) return
  
  isLoading.value = true
  try {
    await $fetch('/api/categories', {
      method: 'POST',
      body: categoryForm.value
    })
    message.value = { type: 'success', text: 'Đã thêm danh mục thành công' }
    categoryForm.value = { name: '', slug: '' }
    showCategoryForm.value = false
    await fetchCategories()
  } catch (error: any) {
    message.value = { type: 'error', text: error.data?.message || 'Lỗi khi thêm danh mục' }
  }
  isLoading.value = false
  setTimeout(() => message.value = { type: '', text: '' }, 3000)
}

const deleteCategory = async (id: number) => {
  if (!confirm('Bạn có chắc muốn xóa danh mục này?')) return
  
  isLoading.value = true
  try {
    await $fetch(`/api/categories/${id}`, { method: 'DELETE' })
    message.value = { type: 'success', text: 'Đã xóa danh mục thành công' }
    await fetchCategories()
  } catch (error: any) {
    message.value = { type: 'error', text: error.data?.message || 'Lỗi khi xóa danh mục' }
  }
  isLoading.value = false
  setTimeout(() => message.value = { type: '', text: '' }, 3000)
}

// Product actions
const resetProductForm = () => {
  productForm.value = {
    name: '',
    price: 0,
    category_id: categories.value[0]?.id || 0,
    description: '',
    full_description: '',
    image: '',
    images: ['', '', ''],
    craft_note: '',
    is_visible: true
  }
  editingProduct.value = null
}

const openAddProduct = () => {
  resetProductForm()
  showProductForm.value = true
}

const openEditProduct = (product: Product) => {
  editingProduct.value = product
  productForm.value = {
    name: product.name,
    price: product.price,
    category_id: product.category_id,
    description: product.description,
    full_description: product.full_description,
    image: product.image,
    images: product.images.length >= 3 
      ? product.images.slice(0, 3) 
      : [...product.images, ...Array(3 - product.images.length).fill('')],
    craft_note: product.craft_note || '',
    is_visible: product.is_visible === undefined ? true : !!product.is_visible
  }
  showProductForm.value = true
}

const saveProduct = async () => {
  if (!productForm.value.name || !productForm.value.price || !productForm.value.category_id) {
    message.value = { type: 'error', text: 'Vui lòng điền đầy đủ thông tin bắt buộc' }
    return
  }
  
  isLoading.value = true
  
  const payload = {
    ...productForm.value,
    images: productForm.value.images.filter(img => img.trim() !== ''),
    is_visible: productForm.value.is_visible
  }
  
  
  try {
    if (editingProduct.value) {
      await $fetch(`/api/products/${editingProduct.value.id}`, {
        method: 'PUT',
        body: payload
      })
      message.value = { type: 'success', text: 'Đã cập nhật sản phẩm thành công' }
    } else {
      await $fetch('/api/products', {
        method: 'POST',
        body: payload
      })
      message.value = { type: 'success', text: 'Đã thêm sản phẩm thành công' }
    }
    showProductForm.value = false
    await fetchProducts()
  } catch (error: any) {
    message.value = { type: 'error', text: error.data?.message || 'Lỗi khi lưu sản phẩm' }
  }
  isLoading.value = false
  setTimeout(() => message.value = { type: '', text: '' }, 3000)
}

const handleFileUpload = async (e: Event, target: 'main' | number) => {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (!file) return

  isLoading.value = true
  const formData = new FormData()
  formData.append('file', file)

  try {
    const blob = await $fetch<any>('/api/upload', {
      method: 'POST',
      body: formData
    })
    
    if (target === 'main') {
      productForm.value.image = `/images/${blob.pathname}`
    } else {
      productForm.value.images[target] = `/images/${blob.pathname}`
    }
    message.value = { type: 'success', text: 'Upload ảnh thành công' }
  } catch (error: any) {
    message.value = { type: 'error', text: error.data?.message || 'Lỗi khi upload ảnh' }
  }
  isLoading.value = false
}

const deleteProduct = async (id: number) => {
  if (!confirm('Bạn có chắc muốn xóa sản phẩm này?')) return
  
  isLoading.value = true
  try {
    await $fetch(`/api/products/${id}`, { method: 'DELETE' })
    message.value = { type: 'success', text: 'Đã xóa sản phẩm thành công' }
    await fetchProducts()
  } catch (error: any) {
    message.value = { type: 'error', text: error.data?.message || 'Lỗi khi xóa sản phẩm' }
  }
  isLoading.value = false
  setTimeout(() => message.value = { type: '', text: '' }, 3000)
}

const toggleVisibility = async (product: Product) => {
  const newVisibility = !product.is_visible
  // Optimistic update
  const originalVisibility = product.is_visible
  product.is_visible = newVisibility
  
  try {
    await $fetch(`/api/products/${product.id}`, {
      method: 'PUT',
      body: { 
        ...product, 
        is_visible: newVisibility 
      }
    })
    message.value = { type: 'success', text: `Đã ${newVisibility ? 'hiển thị' : 'ẩn'} sản phẩm` }
  } catch (error: any) {
    // Revert if failed
    product.is_visible = originalVisibility
    message.value = { type: 'error', text: error.data?.message || 'Lỗi khi cập nhật trạng thái' }
  }
  setTimeout(() => message.value = { type: '', text: '' }, 3000)
}

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(price)
}

// Initialize
onMounted(async () => {
  await fetchCategories()
  await fetchProducts()
})
</script>

<template>
  <div class="admin-page">
    <!-- Header -->
    <header class="admin-header">
      <div class="header-content">
        <h1 class="header-title">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
          Phát Hành Nghệ An Admin
        </h1>
        <NuxtLink to="/" class="back-link">
          ← Về trang chủ
        </NuxtLink>
      </div>
    </header>

    <!-- Message -->
    <Transition name="message">
      <div v-if="message.text" :class="['message', message.type]">
        {{ message.text }}
      </div>
    </Transition>

    <!-- Main Content -->
    <main class="admin-main">
      <!-- Toolbar -->
      <div class="toolbar">
        <div class="tabs">
          <button 
            :class="['tab', { active: activeTab === 'products' }]"
            @click="activeTab = 'products'"
          >
            Sản phẩm ({{ products.length }})
          </button>
          <button 
            :class="['tab', { active: activeTab === 'categories' }]"
            @click="activeTab = 'categories'"
          >
            Danh mục ({{ categories.length }})
          </button>
        </div>
        <div class="actions">
          <button 
            v-if="products.length === 0 && categories.length === 0"
            class="btn btn-secondary"
            :disabled="isLoading"
            @click="seedData"
          >
            {{ isLoading ? 'Đang xử lý...' : 'Seed dữ liệu mẫu' }}
          </button>
          <button 
            v-if="activeTab === 'categories'"
            class="btn btn-primary"
            @click="showCategoryForm = true"
          >
            + Thêm danh mục
          </button>
          <button 
            v-if="activeTab === 'products'"
            class="btn btn-primary"
            @click="openAddProduct"
          >
            + Thêm sản phẩm
          </button>
        </div>
      </div>

      <!-- Categories Tab -->
      <div v-if="activeTab === 'categories'" class="content-section">
        <div class="table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Tên danh mục</th>
                <th>Slug</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="category in categories" :key="category.id">
                <td>{{ category.id }}</td>
                <td>{{ category.name }}</td>
                <td><code>{{ category.slug }}</code></td>
                <td>
                  <button class="btn-icon btn-delete" @click="deleteCategory(category.id)">
                    🗑️
                  </button>
                </td>
              </tr>
              <tr v-if="categories.length === 0">
                <td colspan="4" class="empty-message">Chưa có danh mục nào</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Products Tab -->
      <div v-if="activeTab === 'products'" class="content-section">
        <div class="table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th>Hình</th>
                <th>Tên sản phẩm</th>
                <th>Giá</th>
                <th>Hiển thị</th>
                <th>Danh mục</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="product in products" :key="product.id">
                <td>
                  <div class="product-thumb">
                    <img :src="product.image" :alt="product.name" />
                  </div>
                </td>
                <td>{{ product.name }}</td>
                <td>{{ formatPrice(product.price) }}</td>
                <td>
                  <label class="switch">
                    <input type="checkbox" :checked="!!product.is_visible" @change="toggleVisibility(product)">
                    <span class="slider round"></span>
                  </label>
                </td>
                <td><span class="category-badge">{{ product.category_label }}</span></td>
                <td>
                  <div class="action-buttons">
                    <button class="btn-icon btn-edit" @click="openEditProduct(product)">
                      ✏️
                    </button>
                    <button class="btn-icon btn-delete" @click="deleteProduct(product.id)">
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
              <tr v-if="products.length === 0">
                <td colspan="5" class="empty-message">Chưa có sản phẩm nào</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>

    <!-- Category Form Modal -->
    <Teleport to="body">
      <Transition name="modal">
        <div v-if="showCategoryForm" class="modal-backdrop" @click.self="showCategoryForm = false">
          <div class="modal">
            <div class="modal-header">
              <h2>Thêm danh mục mới</h2>
              <button class="modal-close" @click="showCategoryForm = false">×</button>
            </div>
            <div class="modal-body">
              <div class="form-group">
                <label>Tên danh mục *</label>
                <input 
                  v-model="categoryForm.name" 
                  type="text" 
                  placeholder="Ví dụ: Tượng Phật"
                  @input="generateSlug"
                />
              </div>
              <div class="form-group">
                <label>Slug *</label>
                <input 
                  v-model="categoryForm.slug" 
                  type="text" 
                  placeholder="Ví dụ: tuong-phat"
                />
              </div>
            </div>
            <div class="modal-footer">
              <button class="btn btn-secondary" @click="showCategoryForm = false">Hủy</button>
              <button class="btn btn-primary" :disabled="isLoading" @click="addCategory">
                {{ isLoading ? 'Đang lưu...' : 'Lưu danh mục' }}
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>

    <!-- Product Form Modal -->
    <Teleport to="body">
      <Transition name="modal">
        <div v-if="showProductForm" class="modal-backdrop" @click.self="showProductForm = false">
          <div class="modal modal-large">
            <div class="modal-header">
              <h2>{{ editingProduct ? 'Sửa sản phẩm' : 'Thêm sản phẩm mới' }}</h2>
              <button class="modal-close" @click="showProductForm = false">×</button>
            </div>
            <div class="modal-body">
              <div class="form-row">
                <div class="form-group">
                  <label>Tên sản phẩm *</label>
                  <input 
                    v-model="productForm.name" 
                    type="text" 
                    placeholder="Ví dụ: Tượng Phật A Di Đà"
                  />
                </div>
                <div class="form-group">
                  <label>Giá (VNĐ) *</label>
                  <input 
                    v-model.number="productForm.price" 
                    type="number" 
                    placeholder="Ví dụ: 2500000"
                  />
                </div>
              </div>
              
              <div class="form-group">
                <label>Danh mục *</label>
                <select v-model="productForm.category_id">
                  <option v-for="cat in categories" :key="cat.id" :value="cat.id">
                    {{ cat.name }}
                  </option>
                </select>
              </div>
              
              <div class="form-group">
                <label>Mô tả ngắn</label>
                <input 
                  v-model="productForm.description" 
                  type="text" 
                  placeholder="Mô tả ngắn gọn (hiển thị trên thẻ sản phẩm)"
                />
              </div>
              
              <div class="form-group">
                <label>Mô tả chi tiết</label>
                <textarea 
                  v-model="productForm.full_description" 
                  rows="5"
                  placeholder="Mô tả đầy đủ sản phẩm. Sử dụng dòng trống để phân đoạn."
                ></textarea>
              </div>

              <div class="form-group">
                <label class="flex items-center gap-2" style="cursor: pointer;">
                  <input type="checkbox" v-model="productForm.is_visible" style="width: auto; margin: 0;">
                  Hiển thị sản phẩm này
                </label>
              </div>
              
              <div class="form-group">
                <label>Link ảnh chính</label>
                <div class="input-with-upload">
                  <input 
                    v-model="productForm.image" 
                    type="text" 
                    placeholder="https://example.com/image.jpg"
                  />
                  <label class="upload-btn">
                    <span>📷</span>
                    <input type="file" accept="image/*" @change="e => handleFileUpload(e, 'main')" hidden>
                  </label>
                </div>
              </div>
              
              <div class="form-group">
                <label>Link ảnh gallery (tối đa 3)</label>
                <div v-for="(_, index) in productForm.images" :key="index" class="input-with-upload mb-2">
                  <input 
                    v-model="productForm.images[index]" 
                    type="text" 
                    :placeholder="`Ảnh ${index + 1}`"
                    class="gallery-input"
                  />
                  <label class="upload-btn">
                    <span>📷</span>
                    <input type="file" accept="image/*" @change="e => handleFileUpload(e, index)" hidden>
                  </label>
                </div>
              </div>
              
              <div class="form-group">
                <label>Ghi chú thủ công (tùy chọn)</label>
                <textarea 
                  v-model="productForm.craft_note" 
                  rows="2"
                  placeholder="Lưu ý về sản phẩm thủ công..."
                ></textarea>
              </div>
            </div>
            <div class="modal-footer">
              <button class="btn btn-secondary" @click="showProductForm = false">Hủy</button>
              <button class="btn btn-primary" :disabled="isLoading" @click="saveProduct">
                {{ isLoading ? 'Đang lưu...' : 'Lưu sản phẩm' }}
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.admin-page {
  min-height: 100vh;
  background-color: #f3f4f6;
  font-family: 'Work Sans', sans-serif;
}

/* Header */
.admin-header {
  background-color: #181411;
  color: white;
  padding: 1rem 1.5rem;
}

.header-content {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.header-title {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 1.25rem;
  font-weight: 600;
  margin: 0;
}

.header-title svg {
  color: #d47311;
}

.back-link {
  color: #9ca3af;
  text-decoration: none;
  font-size: 0.875rem;
  transition: color 0.2s;
}

.back-link:hover {
  color: #d47311;
}

/* Message */
.message {
  position: fixed;
  top: 1rem;
  right: 1rem;
  padding: 1rem 1.5rem;
  border-radius: 0.5rem;
  z-index: 1000;
  font-weight: 500;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.message.success {
  background-color: #10b981;
  color: white;
}

.message.error {
  background-color: #ef4444;
  color: white;
}

.message-enter-active,
.message-leave-active {
  transition: all 0.3s ease;
}

.message-enter-from,
.message-leave-to {
  opacity: 0;
  transform: translateX(100px);
}

/* Main */
.admin-main {
  max-width: 1400px;
  margin: 0 auto;
  padding: 1.5rem;
}

/* Toolbar */
.toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.tabs {
  display: flex;
  gap: 0.5rem;
}

.tab {
  padding: 0.75rem 1.5rem;
  background-color: white;
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: #6b7280;
  cursor: pointer;
  transition: all 0.2s;
}

.tab:hover {
  border-color: #d47311;
  color: #d47311;
}

.tab.active {
  background-color: #d47311;
  border-color: #d47311;
  color: white;
}

.actions {
  display: flex;
  gap: 0.75rem;
}

/* Buttons */
.btn {
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  border: none;
}

.btn-primary {
  background-color: #d47311;
  color: white;
}

.btn-primary:hover {
  background-color: #b86510;
}

.btn-primary:disabled {
  background-color: #9ca3af;
  cursor: not-allowed;
}

.btn-secondary {
  background-color: white;
  color: #374151;
  border: 1px solid #e5e7eb;
}

.btn-secondary:hover {
  background-color: #f9fafb;
}

.btn-icon {
  width: 2rem;
  height: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 0.375rem;
  cursor: pointer;
  transition: all 0.2s;
  background: none;
  font-size: 1rem;
}

.btn-edit:hover {
  background-color: #fef3c7;
}

.btn-delete:hover {
  background-color: #fee2e2;
}

.action-buttons {
  display: flex;
  gap: 0.25rem;
}

/* Table */
.content-section {
  background-color: white;
  border-radius: 0.75rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.table-wrapper {
  overflow-x: auto;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
}

.data-table th,
.data-table td {
  padding: 1rem;
  text-align: left;
  border-bottom: 1px solid #e5e7eb;
}

.data-table th {
  background-color: #f9fafb;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #6b7280;
}

.data-table td {
  font-size: 0.875rem;
  color: #374151;
}

.data-table code {
  background-color: #f3f4f6;
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  font-size: 0.75rem;
}

.empty-message {
  text-align: center;
  color: #9ca3af;
  padding: 3rem 1rem !important;
}

.product-thumb {
  width: 60px;
  height: 60px;
  border-radius: 0.5rem;
  overflow: hidden;
  background-color: #f3f4f6;
}

.product-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.category-badge {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background-color: rgba(212, 115, 17, 0.1);
  color: #d47311;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 500;
}

/* Modal */
.modal-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  z-index: 100;
}

.modal {
  background-color: white;
  border-radius: 0.75rem;
  width: 100%;
  max-width: 500px;
  max-height: 90vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.modal-large {
  max-width: 700px;
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid #e5e7eb;
}

.modal-header h2 {
  font-size: 1.125rem;
  font-weight: 600;
  color: #181411;
  margin: 0;
}

.modal-close {
  width: 2rem;
  height: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: #9ca3af;
  background: none;
  border: none;
  cursor: pointer;
  border-radius: 50%;
  transition: all 0.2s;
}

.modal-close:hover {
  background-color: #f3f4f6;
  color: #374151;
}

.modal-body {
  padding: 1.5rem;
  overflow-y: auto;
  flex: 1;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  padding: 1.25rem 1.5rem;
  border-top: 1px solid #e5e7eb;
  background-color: #f9fafb;
}

/* Form */
.form-group {
  margin-bottom: 1.25rem;
}

.form-group label {
  display: block;
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
  margin-bottom: 0.5rem;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  font-family: inherit;
  transition: border-color 0.2s;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #d47311;
  box-shadow: 0 0 0 3px rgba(212, 115, 17, 0.1);
}

.form-group textarea {
  resize: vertical;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

@media (max-width: 640px) {
  .form-row {
    grid-template-columns: 1fr;
  }
}

.gallery-input {
  margin-bottom: 0.5rem;
}

.gallery-input:last-child {
  margin-bottom: 0;
}

/* Modal Transition */
.modal-enter-active,
.modal-leave-active {
  transition: all 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .modal,
.modal-leave-to .modal {
  transform: scale(0.9) translateY(20px);
}
/* Toggle Switch */
.switch {
  position: relative;
  display: inline-block;
  width: 40px;
  height: 24px;
}

.switch input { 
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ccc;
  -webkit-transition: .4s;
  transition: .4s;
}

.slider:before {
  position: absolute;
  content: "";
  height: 16px;
  width: 16px;
  left: 4px;
  bottom: 4px;
  background-color: white;
  -webkit-transition: .4s;
  transition: .4s;
}

input:checked + .slider {
  background-color: #d47311;
}

input:focus + .slider {
  box-shadow: 0 0 1px #d47311;
}

input:checked + .slider:before {
  -webkit-transform: translateX(16px);
  -ms-transform: translateX(16px);
  transform: translateX(16px);
}

/* Rounded sliders */
.slider.round {
  border-radius: 34px;
}

.slider.round:before {
  border-radius: 50%;
}
</style>
