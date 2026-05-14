
import { createRouter, createWebHistory } from "vue-router"
import { userResource } from "@/data/user"
import { session } from "./data/session"

const routes = [
	{
		path: "/",
		name: "Home",
		component: () => import("@/pages/Home.vue"),
	},

	{
		path: "/login",
		name: "Login",
		component: () => import("@/pages/Login.vue"),
	},

	{
		path: "/register",
		name: "Register",
		component: () => import("@/pages/Register.vue"),
	},

	{
		path: "/products/:name",
		name: "ProductDetailPage",
		component: () => import("@/pages/ProductDetails.vue"),
	},

	{
		path: "/checkout",
		name: "CheckoutPage",
		component: () => import("@/pages/Checkout.vue"),
		meta: {
			requiresLogin: true,
		},
	},
]

const router = createRouter({
	history: createWebHistory("/store"),
	routes,
})

router.beforeEach(async (to, from, next) => {
	let isLoggedIn = session.isLoggedIn

	try {
		await userResource.promise
		isLoggedIn = session.isLoggedIn
	} catch (error) {
		isLoggedIn = false
	}

	// Redirect logged-in users away from login/register
	if (
		(to.name === "Login" || to.name === "Register") &&
		isLoggedIn
	) {
		return next({ name: "Home" })
	}

	// Protect routes
	if (to.meta.requiresLogin && !isLoggedIn) {
		return next({ name: "Login" })
	}

	next()
})

export default router






// import { userResource } from "@/data/user"
// import { createRouter, createWebHistory } from "vue-router"
// import { session } from "./data/session"

// const routes = [
// 	{
// 		path: "/",
// 		name: "Home",
// 		component: () => import("@/pages/Home.vue"),
// 	},
// 	{
// 		name: "Login",
// 		path: "/account/login",
// 		component: () => import("@/pages/Login.vue"),
// 	},
// ]

// const router = createRouter({
// 	history: createWebHistory("/store"),
// 	routes,
// })

// router.beforeEach(async (to, from, next) => {
// 	let isLoggedIn = session.isLoggedIn
// 	try {
// 		await userResource.promise
// 	} catch (error) {
// 		isLoggedIn = false
// 	}

// 	if (to.name === "Login" && isLoggedIn) {
// 		next({ name: "Home" })
// 	} else if (to.name !== "Login" && !isLoggedIn) {
// 		next({ name: "Login" })
// 	} else {
// 		next()
// 	}
// })

// export default router
