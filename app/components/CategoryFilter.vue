<script setup lang="ts">
interface Category {
  id: string
  name: string
}

interface Props {
  categories: Category[]
  activeCategory: string
}

defineProps<Props>()
const emit = defineEmits<{
  select: [categoryId: string]
}>()
</script>

<template>
  <nav class="category-filter">
    <a
      v-for="category in categories"
      :key="category.id"
      :class="['category-item', { active: activeCategory === category.id }]"
      href="#"
      @click.prevent="emit('select', category.id)"
    >
      <span class="category-name">{{ category.name }}</span>
      <span class="category-underline"></span>
    </a>
  </nav>
</template>

<style scoped>
.category-filter {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
  margin-bottom: 3rem;
}

@media (min-width: 768px) {
  .category-filter {
    gap: 2.5rem;
  }
}

.category-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  transition: all 0.3s ease;
}

.category-name {
  font-size: 0.875rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #897561;
  transition: color 0.3s ease;
}

.category-item:hover .category-name,
.category-item.active .category-name {
  color: #d47311;
}

.category-underline {
  height: 2px;
  width: 0;
  background-color: rgba(212, 115, 17, 0.4);
  border-radius: 9999px;
  transition: width 0.3s ease;
}

.category-item:hover .category-underline {
  width: 2rem;
}

.category-item.active .category-underline {
  width: 2rem;
  background-color: #d47311;
}
</style>
