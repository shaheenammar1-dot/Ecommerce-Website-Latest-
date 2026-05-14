import { createResource } from "frappe-ui"
import router from "@/router"


/**
 * GET LOGGED IN USER FROM FRAPPE COOKIE
 */
export function sessionUser() {
	const cookies = new URLSearchParams(
		document.cookie.split("; ").join("&")
	)

	const user = cookies.get("user_id")

	return user && user !== "Guest" ? user : ""
}

export const session = {

	// LOGIN STATE
	isLoggedIn: false,

	/**
	 * LOGIN
	 */
	login: createResource({
		url: "login",

		makeParams(values) {
			return {
				usr: values.email,
				pwd: values.password,
			}
		},

		onSuccess(data) {

			console.log("Login Success:", data)

			// set login state
			session.isLoggedIn = true

			// redirect to home
			router.push("/")
		},

		onError(error) {

			console.error("Login failed:", error)

			alert("Invalid Email or Password")
		},
	}),


	/**
	 * REGISTER
	 */
	register: createResource({
		url: "star_ecom.api.auth.register",

		makeParams(values) {
			return {
				email: values.email,
				password: values.password,
			}
		},

		onSuccess(data) {

			console.log("Registration Success:", data)

			alert("Registration Successful")

			// redirect to login page
			router.push("/login")
		},

		onError(error) {

			console.error("Registration failed:", error)

			alert("Registration Failed")
		},
	}),


	/**
	 * LOGOUT
	 */
	logout: createResource({
		url: "logout",

		onSuccess() {

			console.log("Logout Success")

			// reset login state
			session.isLoggedIn = false

			// clear frappe cookies
			document.cookie =
				"sid=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;"

			document.cookie =
				"user_id=Guest; path=/;"

			// redirect to login
			router.push("/login")
		},

		onError(error) {

			console.error("Logout failed:", error)

			// force redirect anyway
			session.isLoggedIn = false

			router.push("/login")
		},
	}),
}