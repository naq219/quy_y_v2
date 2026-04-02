<script setup lang="ts">
import type { Product } from '~/data/products'

interface Props {
  product: Product | null
  isOpen: boolean
}

const props = defineProps<Props>()
const emit = defineEmits<{
  close: []
}>()

const currentImageIndex = ref(0)

// Combine main image with additional images, removing duplicates
const allImages = computed(() => {
  if (!props.product) return []
  const images: string[] = []
  if (props.product.image) images.push(props.product.image)
  if (props.product.images && props.product.images.length > 0) {
    props.product.images.forEach(img => {
      if (img && !images.includes(img)) images.push(img)
    })
  }
  return images
})

const currentImage = computed(() => {
  return allImages.value[currentImageIndex.value] || props.product?.image || ''
})

watch(() => props.product, () => {
  currentImageIndex.value = 0
})

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(price)
}

const selectImage = (index: number) => {
  currentImageIndex.value = index
}

const handleBackdropClick = (e: MouseEvent) => {
  if (e.target === e.currentTarget) {
    emit('close')
  }
}

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape') {
    emit('close')
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})

// Prevent body scroll when dialog is open
watch(() => props.isOpen, (isOpen) => {
  if (isOpen) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <Teleport to="body">
    <Transition name="dialog">
      <div 
        v-if="isOpen && product"
        class="dialog-backdrop"
        @click="handleBackdropClick"
      >
        <div class="dialog-container">
          <!-- Mobile Close Button -->
          <button class="close-btn-mobile" @click="emit('close')">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
          
          <!-- Image Section -->
          <div class="image-section">
            <div class="main-image-container">
              <div 
                class="main-image"
                :style="{ backgroundImage: `url('${currentImage}')` }"
              ></div>
            </div>
            
            <div class="image-thumbnails" v-if="allImages.length > 1">
              <button
                v-for="(image, index) in allImages"
                :key="index"
                :class="['thumbnail', { active: index === currentImageIndex }]"
                @click="selectImage(index)"
              >
                <div 
                  class="thumbnail-image"
                  :style="{ backgroundImage: `url('${image}')` }"
                ></div>
              </button>
            </div>
          </div>
          
          <!-- Info Section -->
          <div class="info-section">
            <!-- Desktop Close Button -->
            <div class="close-header">
              <button class="close-btn-desktop" @click="emit('close')">
                <span>Đóng</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
            
            <div class="info-content">
              <!-- Category Badge -->
              <div class="category-wrapper">
                <span class="category-badge">{{ product.categoryLabel }}</span>
              </div>
              
              <!-- Title & Price -->
              <h1 class="product-title">{{ product.name }}</h1>
              <p class="product-price">{{ formatPrice(product.price) }}</p>

              <!-- Contact Actions -->
              <div class="contact-actions">
                <a href="tel:0394780274" class="btn btn-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                  <span>Gọi điện</span>
                </a>
                <a href="https://zalo.me/0394780274" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                  </svg>
                  <span>Nhắn Zalo</span>
                </a>
              </div>
              

              
              <!-- Description -->
              <div class="description-content">
                <p v-for="(paragraph, index) in product.fullDescription.split('\n\n')" :key="index" class="description-paragraph">
                  {{ paragraph }}
                </p>
                
                <!-- Craft Note -->
                <!-- Craft Note removed -->
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.dialog-backdrop {
  position: fixed;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background-color: rgba(24, 20, 17, 0.3);
  backdrop-filter: blur(8px);
  transition: opacity 0.3s ease;
}

@media (min-width: 640px) {
  .dialog-backdrop {
    padding: 1.5rem;
  }
}

@media (min-width: 768px) {
  .dialog-backdrop {
    padding: 2rem;
  }
}

.dialog-container {
  position: relative;
  width: 100%;
  max-width: 1100px;
  background-color: #f8f7f6;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  border-radius: 1rem;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  max-height: 90vh;
  animation: fadeInUp 0.6s ease-out;
}

@media (min-width: 768px) {
  .dialog-container {
    flex-direction: row;
    height: auto;
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Mobile Close Button */
.close-btn-mobile {
  position: absolute;
  top: 1rem;
  right: 1rem;
  z-index: 20;
  padding: 0.5rem;
  border-radius: 9999px;
  background-color: rgba(255, 255, 255, 0.5);
  color: #181411;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
}

.close-btn-mobile:hover {
  background-color: #d47311;
  color: white;
}

@media (min-width: 768px) {
  .close-btn-mobile {
    display: none;
  }
}

/* Image Section */
.image-section {
  width: 100%;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  background-color: white;
  overflow-y: auto;
}

@media (min-width: 768px) {
  .image-section {
    width: 58.333333%;
    padding: 2rem;
  }
}

@media (min-width: 1024px) {
  .image-section {
    width: 50%;
    padding: 2.5rem;
  }
}

.main-image-container {
  width: 100%;
  aspect-ratio: 1/1;
  border-radius: 0.5rem;
  overflow: hidden;
  background-color: #edeae6;
}

@media (min-width: 768px) {
  .main-image-container {
    aspect-ratio: 4/5;
  }
}

@media (min-width: 1024px) {
  .main-image-container {
    aspect-ratio: 4/5;
  }
}

.main-image {
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  transition: transform 0.7s ease-out;
}

.main-image-container:hover .main-image {
  transform: scale(1.05);
}

.image-thumbnails {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.75rem;
}

.thumbnail {
  aspect-ratio: 1;
  border-radius: 0.375rem;
  overflow: hidden;
  border: 2px solid transparent;
  padding: 0;
  background: none;
  cursor: pointer;
  opacity: 0.6;
  transition: all 0.3s ease;
}

.thumbnail:hover {
  opacity: 1;
}

.thumbnail.active {
  opacity: 1;
  border-color: #d47311;
  box-shadow: 0 0 0 2px rgba(212, 115, 17, 0.2);
}

.thumbnail-image {
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
}

/* Info Section */
.info-section {
  width: 100%;
  padding: 1.5rem;
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow-y: auto;
}

@media (min-width: 768px) {
  .info-section {
    width: 41.666667%;
    padding: 2rem;
  }
}

@media (min-width: 1024px) {
  .info-section {
    width: 50%;
    padding: 3rem;
  }
}

/* Desktop Close Button */
.close-header {
  display: none;
  justify-content: flex-end;
  margin-bottom: 0.5rem;
}

@media (min-width: 768px) {
  .close-header {
    display: flex;
  }
}

.close-btn-desktop {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #9ca3af;
  background: none;
  border: none;
  cursor: pointer;
  transition: color 0.3s ease;
}

.close-btn-desktop:hover {
  color: #d47311;
}

.close-btn-desktop:hover svg {
  transform: rotate(90deg);
}

.close-btn-desktop svg {
  transition: transform 0.3s ease;
}

/* Info Content */
.info-content {
  flex: 1;
  overflow-y: auto;
  padding-right: 0.5rem;
}

.category-wrapper {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.category-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  background-color: rgba(212, 115, 17, 0.1);
  color: #d47311;
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  border: 1px solid rgba(212, 115, 17, 0.2);
}

.product-title {
  font-size: 1.875rem;
  font-weight: 300;
  color: #181411;
  line-height: 1.2;
  letter-spacing: -0.025em;
  margin: 0 0 0.5rem;
}

@media (min-width: 768px) {
  .product-title {
    font-size: 2rem;
  }
}

@media (min-width: 1024px) {
  .product-title {
    font-size: 2.5rem;
  }
}

.product-price {
  font-size: 1.125rem;
  color: #6b7280;
  margin: 0.5rem 0 0;
}

@media (min-width: 768px) {
  .product-price {
    font-size: 1.25rem;
  }
}

.zen-divider {
  display: flex;
  justify-content: center;
  margin: 2rem 0;
  opacity: 0.8;
  color: rgba(212, 115, 17, 0.4);
}

.description-content {
  margin-top: 1rem;
}

.description-paragraph {
  font-weight: 300;
  color: #4b5563;
  line-height: 1.8;
  font-size: 1rem;
  margin-bottom: 1.5rem;
}

@media (min-width: 768px) {
  .description-paragraph {
    font-size: 1.125rem;
  }
}

.craft-note {
  margin-top: 2rem;
  padding: 1rem;
  background-color: #f8f7f6;
  border-radius: 0.5rem;
  border: 1px solid rgba(212, 115, 17, 0.1);
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
}

.craft-icon {
  color: #d47311;
  margin-top: 0.125rem;
  flex-shrink: 0;
}

.craft-title {
  font-size: 0.875rem;
  font-weight: 600;
  color: #181411;
  text-transform: uppercase;
  letter-spacing: 0.025em;
  margin: 0 0 0.25rem;
}

.craft-text {
  font-size: 0.875rem;
  color: #6b7280;
  font-weight: 300;
  line-height: 1.6;
  margin: 0;
}

.contact-actions {
  display: flex;
  gap: 1rem;
  margin-top: 1.5rem;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.375rem;
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  font-weight: 500;
  font-size: 0.875rem;
  text-decoration: none;
  transition: all 0.3s ease;
  flex: 1;
}

.btn-primary {
  background-color: #d47311;
  color: white;
  border: 1px solid #d47311;
}

.btn-primary:hover {
  background-color: #b05d0e;
  border-color: #b05d0e;
}

.btn-secondary {
  background-color: white;
  color: #0068ff; /* Zalo Blue-ish or stick to theme? sticking to Zalo-like or theme secondary */
  color: #d47311;
  border: 1px solid #d47311;
}

.btn-secondary:hover {
  background-color: rgba(212, 115, 17, 0.1);
}

/* Custom Scrollbar */
.info-content::-webkit-scrollbar,
.image-section::-webkit-scrollbar {
  width: 6px;
}

.info-content::-webkit-scrollbar-track,
.image-section::-webkit-scrollbar-track {
  background: transparent;
}

.info-content::-webkit-scrollbar-thumb,
.image-section::-webkit-scrollbar-thumb {
  background-color: rgba(212, 115, 17, 0.2);
  border-radius: 20px;
}

.info-content::-webkit-scrollbar-thumb:hover,
.image-section::-webkit-scrollbar-thumb:hover {
  background-color: rgba(212, 115, 17, 0.5);
}

/* Transitions */
.dialog-enter-active,
.dialog-leave-active {
  transition: all 0.3s ease;
}

.dialog-enter-from,
.dialog-leave-to {
  opacity: 0;
}

.dialog-enter-from .dialog-container,
.dialog-leave-to .dialog-container {
  transform: translateY(20px);
  opacity: 0;
}
</style>
