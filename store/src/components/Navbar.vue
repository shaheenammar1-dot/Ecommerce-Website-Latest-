<template>
  <div>

    <!-- HEADER -->
    <header class="sticky top-0 z-50 bg-yellow-100 border-b shadow-sm">

      <div class="flex items-center justify-between px-6 py-3">

        <!-- BRAND -->
        <router-link
          :to="{ name: 'Home' }"
          class="text-2xl font-bold text-gray-900"
        >
          🛍️ Star Store
        </router-link>

        <!-- NAV -->
        <nav class="flex items-center gap-2 text-sm font-medium">

          <router-link
            to="/"
            class="px-4 py-2 rounded-full text-gray-600 hover:bg-gray-100 hover:text-black"
            active-class="bg-black text-white"
          >
            Home
          </router-link>

          <router-link
            to="/about"
            class="px-4 py-2 rounded-full text-gray-600 hover:bg-gray-100 hover:text-black"
            active-class="bg-black text-white"
          >
            About
          </router-link>

          <router-link
            to="/contact"
            class="px-4 py-2 rounded-full text-gray-600 hover:bg-gray-100 hover:text-black"
            active-class="bg-black text-white"
          >
            Contact
          </router-link>

        </nav>

        <!-- RIGHT SIDE -->
        <div class="flex items-center gap-4">

          <!-- 👤 USER INFO -->
          <div class="hidden md:flex flex-col text-right text-sm text-gray-700 leading-tight">
            <span class="text-xs text-gray-500">Logged in:</span>
            <b class="text-gray-900">{{ loggedInUser || "Guest" }}</b>
          </div>

          <!-- 🚪 LOGOUT (FIXED PROPERLY) -->
          <button
            class="px-3 py-2 text-sm rounded-lg border border-red-400 text-red-600 hover:bg-red-500 hover:text-white transition"
            @click="logout"
          >
            Logout/Login
          </button>

          <!-- 🛒 CART -->
          <button
            @click="cartDialogShown = true"
            class="relative px-4 py-2 rounded-lg border hover:bg-gray-100 transition"
          >
            🛒 Cart

            <span
              v-if="safeCartLength"
              class="absolute -top-2 -right-2 bg-black text-white text-xs px-2 py-0.5 rounded-full"
            >
              {{ safeCartLength }}
            </span>
          </button>

        </div>

      </div>

    </header>

    <!-- CART DIALOG -->
    <Dialog
      v-model="cartDialogShown"
      :options="{
        title: 'Your Shopping Cart',
        size: '3xl',
        actions: [
          {
            label: 'Checkout',
            variant: 'solid',
            theme: 'blue',
            onClick: (close) => {
              router.push('/checkout')
              close()
            }
          }
        ]
      }"
    >

      <template #body-content>

        <!-- CART WRAPPER -->
        <div class="bg-slate-900 text-white rounded-xl p-6">

          <!-- EMPTY -->
          <div
            v-if="!safeCart.length"
            class="text-center py-16 text-gray-300"
          >
            <div class="text-5xl mb-3">🛒</div>
            <p class="text-lg font-semibold text-white">
              Your cart is empty
            </p>
            <p class="text-sm text-gray-400">
              Add products to start shopping
            </p>
          </div>

          <!-- ITEMS -->
          <div v-else class="space-y-4">

            <div
              v-for="(item, index) in safeCart"
              :key="index"
              class="flex items-center justify-between bg-slate-800 border border-slate-700 rounded-xl p-4 hover:bg-slate-700 transition"
            >

              <!-- PRODUCT -->
              <div>
                <p class="font-semibold text-white">
                  {{ item.product }}
                </p>

                <p class="text-xs text-gray-400">
                  Item #{{ index + 1 }}
                </p>
              </div>

              <!-- QTY -->
              <input
                v-model="item.qty"
                type="number"
                min="1"
                class="w-20 text-center bg-slate-900 border border-slate-600 rounded text-white"
              />

              <!-- REMOVE -->
              <button
                @click="removeProductFromCart(index)"
                class="text-red-400 hover:text-red-300 text-sm font-medium"
              >
                Remove
              </button>

            </div>

            <!-- FOOTER -->
            <div class="border-t border-slate-700 pt-5 flex items-center justify-between">

              <p class="text-sm text-gray-300">
                Total Items:
                <b class="text-white">{{ safeCartLength }}</b>
              </p>

            </div>

          </div>

        </div>

      </template>

    </Dialog>

  </div>
</template>

<script setup>
import { Dialog } from "frappe-ui"
import { inject, ref, computed } from "vue"
import { useRouter } from "vue-router"
import { session, sessionUser } from "../data/session"

const router = useRouter()
const cartDialogShown = ref(false)

// CART
const cart = inject("cart", { items: [] })

const safeCart = computed(() => cart?.items || [])
const safeCartLength = computed(() => safeCart.value.length)

/**
 * 🚪 PROPER LOGOUT (FRAPPE + VUE REDIRECT)
 */
async function logout() {
  try {
    // real frappe session logout
    await session.logout.submit?.()
  } catch (e) {
    console.log("logout error ignored", e)
  }

  // clear cart safely
  if (cart?.items) {
    cart.items.splice(0)
  }

  // go to Vue login page
  router.push({ name: "Login" })
}

/**
 * REMOVE ITEM
 */
function removeProductFromCart(index) {
  if (cart?.items) {
    cart.items.splice(index, 1)
  }
}

const loggedInUser = computed(() => {
  return sessionUser()
})
</script>