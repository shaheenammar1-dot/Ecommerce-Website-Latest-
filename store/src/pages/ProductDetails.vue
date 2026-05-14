<template>
  <div class="max-w-6xl mx-auto p-6">

    <!-- PRODUCT -->
    <div
      v-if="productDoc"
      class="grid grid-cols-1 md:grid-cols-2 gap-10"
    >

      <!-- LEFT -->
      <div>

        <!-- MAIN IMAGE -->
        <div class="bg-white rounded-2xl shadow-sm border p-4">

          <img
            v-if="currentPreviewImageURL"
            :src="currentPreviewImageURL"
            class="w-full h-[420px] object-contain rounded-xl"
          />

        </div>

        <!-- THUMBNAILS -->
        <div class="flex gap-3 mt-4 overflow-x-auto pb-2">

          <img
            v-for="image in productDoc.images"
            :key="image.name"
            :src="image.image_url"
            @click="currentPreviewImageURL = image.image_url"
            class="h-20 w-20 object-cover rounded-xl border cursor-pointer transition hover:scale-105 shrink-0"
            :class="
              currentPreviewImageURL === image.image_url
                ? 'border-black'
                : 'border-gray-200'
            "
          />

        </div>

      </div>

      <!-- RIGHT -->
      <div class="space-y-6">

        <!-- TITLE -->
        <div>

          <h1 class="text-4xl font-bold text-gray-900 leading-tight">
            {{ productDoc.name }}
          </h1>

          <!-- AVG RATING -->
          <div class="flex items-center gap-3 mt-4">

            <div class="flex items-center gap-1">

              <FeatherIcon
                v-for="star in 5"
                :key="star"
                name="star"
                class="h-5 w-5"
                :class="
                  star <= roundedAverageRating
                    ? 'text-yellow-400 fill-yellow-400'
                    : 'text-gray-300'
                "
              />

            </div>

            <span class="text-sm text-gray-600">
              {{ averageRating }}/5
            </span>

            <span class="text-sm text-gray-400">
              ({{ reviews.length }} reviews)
            </span>

          </div>

        </div>

        <!-- PRICE -->
        <div class="bg-gray-50 border rounded-2xl p-5">

          <p class="text-3xl font-bold text-gray-900">
            {{ formatCurrency(productDoc.price, productDoc.currency) }}
          </p>

          <div class="flex items-center gap-3 mt-4">

            <span class="bg-green-100 text-green-700 text-sm px-3 py-1 rounded-full font-medium">
              In Stock
            </span>

            <span class="text-sm text-gray-500">
              Inclusive of all taxes
            </span>

          </div>

        </div>

        <!-- DESCRIPTION -->
        <div
          class="prose prose-sm max-w-none text-gray-600"
          v-html="md.render(productDoc.description || '')"
        ></div>

        <!-- CART -->
        <div class="flex items-center gap-4">

          <input
            type="number"
            v-model="qty"
            min="1"
            class="w-24 border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
          />

          <Button
            @click="addProductToCart"
            variant="solid"
            size="lg"
            class="w-full"
          >

            <template #prefix>
              <FeatherIcon
                name="shopping-cart"
                class="h-5"
              />
            </template>

            Add to Cart

          </Button>

        </div>

      </div>

    </div>

    <!-- LOADING -->
    <div
      v-else
      class="text-center py-24"
    >

      <div class="inline-flex items-center gap-3 text-gray-500">

        <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-gray-700"></div>

        Loading product details...

      </div>

    </div>

    <!-- REVIEWS -->
    <div
      v-if="productDoc"
      class="mt-24"
    >

      <!-- HEADER -->
      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">

        <div>

          <h2 class="text-3xl font-bold text-gray-900">
            Customer Reviews
          </h2>

          <p class="text-gray-500 mt-2">
            Real reviews from customers
          </p>

        </div>

        <!-- REVIEW STATS -->
        <div class="bg-gray-50 border rounded-2xl px-5 py-4 min-w-[220px]">

          <div class="flex items-center gap-2 mb-2">

            <span class="text-3xl font-bold text-gray-900">
              {{ averageRating }}
            </span>

            <span class="text-gray-500">
              out of 5
            </span>

          </div>

          <div class="flex gap-1 mb-2">

            <FeatherIcon
              v-for="star in 5"
              :key="star"
              name="star"
              class="h-5 w-5"
              :class="
                star <= roundedAverageRating
                  ? 'text-yellow-400 fill-yellow-400'
                  : 'text-gray-300'
              "
            />

          </div>

          <p class="text-sm text-gray-500">
            Based on {{ reviews.length }} reviews
          </p>

        </div>

      </div>

      <!-- REVIEW FORM -->
      <div class="bg-white border shadow-sm rounded-3xl p-8 mb-12">

        <div class="flex items-center justify-between mb-8">

          <div>

            <h3 class="text-2xl font-bold text-gray-900">
              Write a Review
            </h3>

            <p class="text-gray-500 mt-1">
              Share your experience with this product
            </p>

          </div>

        </div>

        <!-- USER INFO -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">

          <!-- NAME -->
          <div>

            <label class="block text-sm font-medium text-gray-700 mb-2">
              Your Name
            </label>

            <input
              v-model="reviewForm.customer_name"
              type="text"
              placeholder="Enter your name"
              class="w-full border rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
            />

          </div>

          <!-- EMAIL -->
          <div>

            <label class="block text-sm font-medium text-gray-700 mb-2">
              Your Email
            </label>

            <input
              v-model="reviewForm.customer_email"
              type="email"
              placeholder="Enter your email"
              class="w-full border rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
            />

          </div>

        </div>

        <!-- RATING -->
        <div class="mb-6">

          <label class="block text-sm font-medium text-gray-700 mb-3">
            Rating
          </label>

          <div class="flex items-center gap-2">

            <button
              v-for="star in 5"
              :key="star"
              type="button"
              @click="reviewForm.rating = star"
              class="transition hover:scale-110"
            >

              <FeatherIcon
                name="star"
                class="h-8 w-8"
                :class="
                  star <= reviewForm.rating
                    ? 'text-yellow-400 fill-yellow-400'
                    : 'text-gray-300'
                "
              />

            </button>

          </div>

        </div>

        <!-- REVIEW -->
        <div class="mb-6">

          <label class="block text-sm font-medium text-gray-700 mb-2">
            Review
          </label>

          <textarea
            v-model="reviewForm.customer_remarks"
            rows="5"
            placeholder="Write your review..."
            class="w-full border rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
          ></textarea>

        </div>

        <!-- BUTTON -->
        <Button
          @click="submitReview"
          variant="solid"
          size="lg"
          :loading="isSubmittingReview"
        >

          <template #prefix>
            <FeatherIcon
              name="send"
              class="h-4"
            />
          </template>

          Submit Review

        </Button>

      </div>

      <!-- REVIEWS LIST -->
      <div class="space-y-6">

        <div
          v-for="review in reviews"
          :key="review.id"
          class="bg-white border rounded-3xl shadow-sm p-7"
        >

          <!-- TOP -->
          <div class="flex items-start justify-between gap-4 mb-5">

            <div>

              <div class="flex items-center gap-3 flex-wrap">

                <h4 class="font-bold text-lg text-gray-900">
                  {{ review.customer_name }}
                </h4>

                <span class="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                  Verified Review
                </span>

              </div>

              <p class="text-sm text-gray-500 mt-1">
                {{ review.date }}
              </p>

            </div>

            <!-- STARS -->
            <div class="flex gap-1 shrink-0">

              <FeatherIcon
                v-for="star in 5"
                :key="star"
                name="star"
                class="h-5 w-5"
                :class="
                  star <= parseInt(review.rating)
                    ? 'text-yellow-400 fill-yellow-400'
                    : 'text-gray-300'
                "
              />

            </div>

          </div>

          <!-- COMMENT -->
          <p class="text-gray-700 leading-relaxed whitespace-pre-line">
            {{ review.customer_remarks }}
          </p>

        </div>

        <!-- EMPTY -->
        <div
          v-if="reviews.length === 0"
          class="bg-gray-50 border rounded-3xl p-14 text-center"
        >

          <div class="flex justify-center mb-4">

            <div class="bg-white border rounded-full p-4">

              <FeatherIcon
                name="message-square"
                class="h-8 w-8 text-gray-400"
              />

            </div>

          </div>

          <h3 class="text-xl font-semibold text-gray-800 mb-2">
            No reviews yet
          </h3>

          <p class="text-gray-500">
            Be the first customer to review this product.
          </p>

        </div>

      </div>

    </div>

  </div>
</template>

<script setup>
import markdownit from "markdown-it"

import {
  computed,
  inject,
  ref,
  watch
} from "vue"

import { useRoute } from "vue-router"

import {
  createDocumentResource,
  createResource,
  Button,
  FeatherIcon
} from "frappe-ui"

import { useToast } from "vue-toastification"

import { formatCurrency } from "@/utils.js"

// ROUTE
const route = useRoute()

// TOAST
const toast = useToast()

// CART
const cart = inject("cart")

// MARKDOWN
const md = markdownit()

// QUANTITY
const qty = ref(1)

// IMAGE PREVIEW
const currentPreviewImageURL = ref(null)

// REVIEW SUBMIT LOADING
const isSubmittingReview = ref(false)

/**
 * PRODUCT NAME FROM URL
 * Example:
 * Samsung%20Galaxy%20Z%20Fold7
 */
const productName = decodeURIComponent(route.params.name)

/**
 * PRODUCT RESOURCE
 */
const productResource = createDocumentResource({
  doctype: "Product",
  name: productName,
  auto: true,
})

/**
 * PRODUCT DOC
 */
const productDoc = computed(() => productResource.doc)

/**
 * REVIEW FORM
 */
const reviewForm = ref({
  customer_name: "",
  customer_email: "",
  rating: 5,
  customer_remarks: "",
})

/**
 * GET REVIEWS RESOURCE
 */
const reviewResource = createResource({
  url: "frappe.client.get_list",

  makeParams() {
    return {
      doctype: "Customer Reviews",

      fields: [
        "name",
        "customer_name",
        "customer_email",
        "product",
        "rating",
        "customer_remarks",
        "creation",
      ],

      filters: {
        product: productName
      },

      order_by: "creation desc",
      limit_page_length: 100,
    }
  },

  auto: true,
})

/**
 * REVIEWS
 */
const reviews = computed(() => {

  return (reviewResource.data || []).map((review) => ({
    id: review.name,

    customer_name: review.customer_name,

    customer_email: review.customer_email,

    product: review.product,

    rating: parseInt(review.rating) || 0,

    customer_remarks: review.customer_remarks,

    date: new Date(review.creation).toLocaleDateString(),
  }))
})

/**
 * AVERAGE RATING
 */
const averageRating = computed(() => {

  if (!reviews.value.length) {
    return 0
  }

  const total = reviews.value.reduce((sum, review) => {

    return sum + parseInt(review.rating || 0)

  }, 0)

  return (
    total / reviews.value.length
  ).toFixed(1)
})

/**
 * ROUNDED AVG
 */
const roundedAverageRating = computed(() => {
  return Math.round(averageRating.value)
})

/**
 * CREATE REVIEW RESOURCE
 */
const createReview = createResource({
  url: "frappe.client.insert",
})

/**
 * SUBMIT REVIEW
 */
async function submitReview() {

  // VALIDATION
  if (
    !reviewForm.value.customer_name ||
    !reviewForm.value.customer_email ||
    !reviewForm.value.customer_remarks
  ) {

    toast.error("Please fill all fields")

    return
  }

  try {

    isSubmittingReview.value = true

    // INSERT REVIEW
    await createReview.submit({
      doc: {
        doctype: "Customer Reviews",

        customer_name: reviewForm.value.customer_name,

        customer_email: reviewForm.value.customer_email,

        product: productName,

        rating: parseInt(reviewForm.value.rating),

        customer_remarks: reviewForm.value.customer_remarks,
      }
    })

    // RELOAD REVIEWS
    await reviewResource.reload()

    // RESET FORM
    reviewForm.value = {
      customer_name: "",
      customer_email: "",
      rating: 5,
      customer_remarks: "",
    }

    toast.success("Review submitted successfully ⭐")

  } catch (error) {

    console.error(error)

    toast.error(
      error?.messages?.[0] ||
      error?.message ||
      "Failed to submit review"
    )

  } finally {

    isSubmittingReview.value = false
  }
}

/**
 * SET DEFAULT IMAGE
 */
watch(productDoc, (val) => {

  if (val?.images?.length) {

    currentPreviewImageURL.value =
      val.images[0].image_url
  }
})

/**
 * ADD TO CART
 */
function addProductToCart() {

  cart.items.push({
    product: productName,
    qty: qty.value,
  })

  toast.success("Added to cart 🛒")
}
</script>