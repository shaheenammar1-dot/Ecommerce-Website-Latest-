<template>
  <div class="min-h-screen bg-gray-100 flex items-center justify-center p-6">

    <div class="w-full max-w-3xl">

      <!-- HEADER -->
      <div class="text-center mb-6">
        <h1 class="text-3xl font-bold text-gray-900">
          Checkout
        </h1>

        <p class="text-sm text-gray-600 mt-2">
          🚚 Cash on Delivery (COD) only — delivered to your address
        </p>
      </div>

      <!-- EMPTY CART -->
      <div
        v-if="cart.items.length === 0 && !orderPlaced"
        class="bg-white border rounded-xl p-10 text-center shadow-sm"
      >
        <div class="text-5xl mb-3">🛒</div>
        <p class="text-lg font-semibold text-gray-800">
          Your cart is empty
        </p>
      </div>

      <!-- SUCCESS MESSAGE -->
      <div
        v-if="orderPlaced"
        class="bg-green-50 border border-green-200 rounded-xl p-10 text-center shadow-sm"
      >
        <div class="text-5xl mb-3">✅</div>
        <p class="text-xl font-bold text-green-700">
          Your order is placed successfully!
        </p>
        <p class="text-sm text-green-600 mt-2">
          We will deliver your order soon (COD).
        </p>
      </div>

      <!-- CHECKOUT CARD -->
      <div
        v-else-if="cart.items.length > 0"
        class="bg-white border rounded-xl shadow-md p-6 space-y-6"
      >

        <!-- ORDER SUMMARY -->
        <div>
          <h2 class="text-lg font-semibold text-gray-900 mb-4">
            Order Summary
          </h2>

          <div class="space-y-3">

            <div
              v-for="(item, index) in cart.items"
              :key="index"
              class="flex justify-between items-center bg-gray-50 border rounded-lg p-4"
            >
              <div>
                <p class="font-medium text-gray-900">
                  {{ item.product }}
                </p>
                <p class="text-xs text-gray-500">
                  Quantity: {{ item.qty }}
                </p>
              </div>

              <span class="text-xs text-gray-500">
                Item #{{ index + 1 }}
              </span>

            </div>

          </div>
        </div>

        <!-- INFO -->
        <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p class="text-sm text-blue-700">
            Cash on Delivery only — keep exact cash ready at delivery.
          </p>
        </div>

        <!-- 📍 ADDRESS INPUT (ADDED) -->
        <div class="bg-white border rounded-xl p-4">
          <label class="text-sm font-semibold text-gray-700">
            Delivery Address *
          </label>

          <textarea
            v-model="address"
            rows="3"
            class="w-full mt-2 border rounded-lg p-3 text-sm"
            placeholder="Enter your full delivery address"
          ></textarea>

          <p v-if="addressError" class="text-red-500 text-xs mt-1">
            Address is required
          </p>
        </div>

        <!-- TOTAL -->
        <div class="border-t pt-4 flex justify-between items-center">

          <p class="text-sm text-gray-600">
            Total Items:
            <b class="text-gray-900">{{ cart.items.length }}</b>
          </p>

        </div>

        <!-- ACTION BUTTON -->
        <Button
          v-if="!orderPlaced"
          class="w-full"
          size="lg"
          variant="solid"
          :loading="placeOrderResource.loading"
          @click="placeOrder"
        >
          Place Order (COD)
        </Button>

        <ErrorMessage :message="placeOrderResource.error" />

      </div>

    </div>

  </div>
</template>

<script setup>
import { createResource, Button, ErrorMessage } from "frappe-ui"
import { inject, ref } from "vue"

const cart = inject("cart", { items: [] })

const orderPlaced = ref(false)

// ✅ ADDED
const address = ref("")
const addressError = ref(false)

const placeOrderResource = createResource({
  url: "star_ecom.api.api.place_order",

  makeParams() {
    return {
      products: JSON.stringify(cart.items),
      address: address.value   // ✅ ADDED
    }
  }
})

async function placeOrder() {

  // ✅ VALIDATION (ADDED)
  if (!address.value) {
    addressError.value = true
    return
  }

  addressError.value = false

  await placeOrderResource.submit()

  // success UI
  orderPlaced.value = true

  // clear cart
  cart.items.splice(0)

  // clear address
  address.value = ""
}
</script>