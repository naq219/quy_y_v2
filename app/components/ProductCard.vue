<script setup lang="ts">
import type { Product } from '~/data/products'

interface Props {
  product: Product
}

defineProps<Props>()
const emit = defineEmits<{
  click: [product: Product]
}>()

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(price)
}
</script>

<template>
  <article 
    class="product-card group"
    @click="emit('click', product)"
  >
    <div class="product-image-wrapper">
      <div 
        class="product-image"
        :style="{ backgroundImage: `url('${product.image}')` }"
      ></div>
      <div class="product-overlay"></div>
    </div>
    <div class="product-info">
      <div class="product-header">
        <h3 class="product-name">{{ product.name }}</h3>
        <span class="product-price">{{ formatPrice(product.price) }}</span>
      </div>
      <p class="product-description">{{ product.description }}</p>
      <div class="product-category">
        <span class="category-badge">{{ product.categoryLabel }}</span>
      </div>
    </div>
  </article>
</template>

<style scoped>
.product-card {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  cursor: pointer;
}

.product-image-wrapper {
  position: relative;
  width: 100%;
  aspect-ratio: 4/5;
  overflow: hidden;
  border-radius: 0.75rem;
  background-color: #edeae6;
}

.product-image {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  transition: transform 0.7s ease;
}

.product-card:hover .product-image {
  transform: scale(1.05);
}

.product-overlay {
  position: absolute;
  inset: 0;
  background-color: rgba(0, 0, 0, 0);
  transition: background-color 0.3s ease;
}

.product-card:hover .product-overlay {
  background-color: rgba(0, 0, 0, 0.05);
}

.product-info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.product-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.product-name {
  font-size: 1rem;
  font-weight: 500;
  color: #181411;
  line-height: 1.4;
  transition: color 0.3s ease;
  margin: 0;
}

@media (min-width: 768px) {
  .product-name {
    font-size: 1.125rem;
  }
}

.product-card:hover .product-name {
  color: #d47311;
}

.product-price {
  font-size: 0.875rem;
  font-weight: 700;
  color: #d47311;
  white-space: nowrap;
  margin-left: 0.5rem;
}

.product-description {
  font-size: 0.875rem;
  font-weight: 300;
  color: #897561;
  line-height: 1.5;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-category {
  margin-top: 0.5rem;
}

.category-badge {
  display: inline-block;
  padding: 0.25rem 0.5rem;
  border: 1px solid #e6e2de;
  border-radius: 0.25rem;
  font-size: 0.625rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #897561;
  font-weight: 500;
  background-color: rgba(255, 255, 255, 0.5);
}
</style>
