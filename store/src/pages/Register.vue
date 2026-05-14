<template>
  <div class="min-h-screen bg-white-100 flex items-center justify-center p-6">

    <div class="w-full max-w-md">

      <Card title="Create New Account">

        <form
          class="flex flex-col gap-4 mt-4"
          @submit.prevent="register"
        >

          <Input
            v-model="email"
            required
            type="email"
            label="Email"
            placeholder="Enter your email"
          />

          <Input
            v-model="password"
            required
            type="password"
            label="Password"
            placeholder="Enter your password"
          />

          <Button
            type="submit"
            variant="solid"
            :loading="session.register?.loading"
          >
            Register
          </Button>

        </form>

        <div class="mt-6 text-center">

          <p class="text-sm text-gray-600 mb-3">
            Already have an account?
          </p>

          <router-link to="/login">
            <Button variant="outline">
              Login
            </Button>
          </router-link>

        </div>

      </Card>

    </div>

  </div>
</template>

<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router"

import { session } from "@/data/session"

import Card from "@/components/Card.vue"

import {
	Button,
	Input,
} from "frappe-ui"

const router = useRouter()

const email = ref("")
const password = ref("")

async function register() {
	try {
		await session.register.submit({
			email: email.value,
			password: password.value,
			
		})

		router.push("/login")

	} catch (error) {
		console.error("Registration failed:", error)
	}
}
</script>