import path from "node:path"
import vue from "@vitejs/plugin-vue"
// import tailwindcss from "@tailwindcss/vite"
import frappeui from "frappe-ui/vite"
import { defineConfig } from "vite"
import Icons from "unplugin-icons/vite"

// https://vitejs.dev/config/
export default defineConfig({
	plugins: [
		Icons({
			compiler: "vue3",
			autoInstall: true,
		}),
		frappeui({
			frappeProxy: true,
			jinjaBootData: true,
			lucideIcons: true,
			buildConfig: {
				outDir: "../star_ecom/public/store",
				indexHtmlPath: "../star_ecom/www/store.html",
				emptyOutDir: true,
				sourcemap: true,
			},
		}),
		vue(),
		// tailwindcss(),
		// vueDevTools(),
	],
	build: {
		chunkSizeWarningLimit: 1500,
		outDir: "../star_ecom/public/store",
		emptyOutDir: true,
		target: "es2015",
		sourcemap: true,
	},
	resolve: {
		alias: {
			"@": path.resolve(__dirname, "src"),
			"~icons": "virtual:icons",
			"tailwind.config.js": path.resolve(__dirname, "tailwind.config.js"),
		},
	},
	optimizeDeps: {
		include: ["feather-icons", "showdown", "highlight.js/lib/core", "interactjs"],
		exclude: ["frappe-ui"],
	},
	server: {
		allowedHosts: true,
	},
})





// import path from "node:path"
// import vue from "@vitejs/plugin-vue"
// import frappeui from "frappe-ui/vite"
// import { defineConfig } from "vite"

// // https://vitejs.dev/config/
// export default defineConfig({
// 	plugins: [
// 		frappeui({
// 			frappeProxy: true,
// 			jinjaBootData: true,
// 			lucideIcons: true,
// 			buildConfig: {
// 				outDir: "../star_ecom/public/store",
// 				indexHtmlPath: "../star_ecom/www/store.html",
// 				emptyOutDir: true,
// 				sourcemap: true,
// 			},
// 		}),
// 		vue(),
// 	],
// 	build: {
// 		chunkSizeWarningLimit: 1500,
// 		outDir: "../star_ecom/public/store",
// 		emptyOutDir: true,
// 		target: "es2015",
// 		sourcemap: true,
// 	},
// 	resolve: {
// 		alias: {
// 			"@": path.resolve(__dirname, "src"),
// 			"tailwind.config.js": path.resolve(__dirname, "tailwind.config.js"),
// 		},
// 	},
// 	optimizeDeps: {
// 		include: ["feather-icons", "showdown", "highlight.js/lib/core", "interactjs"],
// 	},
// 	server: {
// 		allowedHosts: true,
// 	},
// })
