import { createApp, reactive } from "vue"

import App from "./App.vue"
import router from "./router"
import { initSocket } from "./socket"
// import "frappe-ui/dist/style.css"

import Toast from "vue-toastification";
import "./index.css";
import "vue-toastification/dist/index.css"; 

import {
	Alert,
	Badge,
	Button,
	Dialog,
	ErrorMessage,
	FormControl,
	Input,
	TextInput,
	frappeRequest,
	pageMetaPlugin,
	resourcesPlugin,
	setConfig,
} from "frappe-ui"



const globalComponents = {
	Button,
	TextInput,
	Input,
	FormControl,
	ErrorMessage,
	Dialog,
	Alert,
	Badge,
}

const app = createApp(App)

let cartData = localStorage.getItem("cart");

if (!cartData) {
  const cartJSON = JSON.stringify({
    items: []
  });
  localStorage.setItem("cart", cartJSON);
  cartData = {
    items: []
  };
} else {
  try {
    cartData = JSON.parse(cartData);
  } catch (e) {
    console.error("Invalid cart data in localStorage, resetting.");
    cartData = { items: [] };
    localStorage.setItem("cart", JSON.stringify(cartData));
  }
}

const cart = reactive(cartData);


app.provide("cart", cart);

setConfig("resourceFetcher", frappeRequest)

app.use(router)
app.use(resourcesPlugin)
app.use(pageMetaPlugin)

const socket = initSocket()
app.config.globalProperties.$socket = socket

for (const key in globalComponents) {
	app.component(key, globalComponents[key])
}

if (localStorage.getItem('newUser') === null) {
  localStorage.setItem('newUser', 'true');
}

const options = {

};
app.use(Toast, options);

app.mount("#app")







// import { createApp } from "vue"

// import App from "./App.vue"
// import router from "./router"
// import { initSocket } from "./socket"

// import {
// 	Alert,
// 	Badge,
// 	Button,
// 	Dialog,
// 	ErrorMessage,
// 	FormControl,
// 	Input,
// 	TextInput,
// 	frappeRequest,
// 	pageMetaPlugin,
// 	resourcesPlugin,
// 	setConfig,
// } from "frappe-ui"

// import "./index.css"

// const globalComponents = {
// 	Button,
// 	TextInput,
// 	Input,
// 	FormControl,
// 	ErrorMessage,
// 	Dialog,
// 	Alert,
// 	Badge,
// }

// const app = createApp(App)

// setConfig("resourceFetcher", frappeRequest)

// app.use(router)
// app.use(resourcesPlugin)
// app.use(pageMetaPlugin)

// const socket = initSocket()
// app.config.globalProperties.$socket = socket

// for (const key in globalComponents) {
// 	app.component(key, globalComponents[key])
// }

// app.mount("#app")
