<template>
  <div class="min-h-screen bg-white-100 flex items-center justify-center p-6">

    <div class="w-full max-w-md">

      <Card title="Login to Your Account">

        <form
          class="flex flex-col gap-4 mt-4"
          @submit.prevent="submit"
        >

          <Input
            required
            name="email"
            type="email"
            label="Email"
            placeholder="Enter your email"
          />

          <Input
            required
            name="password"
            type="password"
            label="Password"
            placeholder="Enter your password"
          />

          <Button
            type="submit"
            variant="solid"
            :loading="session.login.loading"
          >
            Login
          </Button>

        </form>

        <div class="mt-6 text-center">

          <p class="text-sm text-gray-600 mb-3">
            Don't have an account?
          </p>

          <router-link to="/register">
            <Button variant="outline">
              Register
            </Button>
          </router-link>

        </div>

      </Card>

    </div>

  </div>
</template>

<script setup>
import { session } from "@/data/session"
import Card from "@/components/Card.vue"

import {
	Button,
	Input,
} from "frappe-ui"

function submit(e) {
	const formData = new FormData(e.target)

	session.login.submit({
		email: formData.get("email"),
		password: formData.get("password"),
	})
}
</script>