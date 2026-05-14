<template>
  <div class="min-h-screen bg-gray-50">

    <!-- CONTENT -->
    <main class="p-6">

      <h2 class="text-2xl font-semibold mb-4">
        Our Products:
      </h2>

      <!-- LOADING -->
      <div v-if="productsResource.loading" class="text-gray-500">
        Loading products...
      </div>

      <!-- EMPTY STATE -->
      <div v-else-if="!productsList.length" class="text-gray-500">
        You need to log in to access the products.
      </div>

      <!-- PRODUCT GRID -->
      <div
        v-else
        class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
      >
        <ProductCard
          v-for="product in productsList"
          :key="product.name"
          :product="product"
        />
      </div>

    </main>

  </div>
</template>

<script setup>
import { computed } from "vue"
import { createListResource } from "frappe-ui"
import ProductCard from "@/components/ProductCard.vue"

// PRODUCTS
const productsResource = createListResource({
  doctype: "Product",
  fields: ["name", "preview_image", "price", "currency"],
  auto: true,
})

// safer computed
const productsList = computed(() => {
  return productsResource.list.data || []
})
</script>