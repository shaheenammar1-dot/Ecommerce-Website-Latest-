<template>
  <router-link
    :to="{
      name: 'ProductDetailPage',
      params: { name: product.name }
    }"
    class="block bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition"
  >
    <img
      :src="product.preview_image"
      alt="Product Preview Image"
      class="w-full h-50 object-cover"
    />
    <div class="p-4">
      <p class="text-lg font-semibold mb-2">{{ product.name }}</p>
      <span class="text-gray-700">
        {{ formatCurrency(product.price, product.currency) }}
      </span>
    </div>
  </router-link>
</template>

<script setup>
import { formatCurrency } from '@/utils.js'

defineProps({
  product: Object
})
</script>

