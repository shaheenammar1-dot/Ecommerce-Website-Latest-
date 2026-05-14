import frappe
from frappe import _


@frappe.whitelist(allow_guest=True)
def register(email, password):

    if frappe.db.exists("User", email):
        frappe.throw(_("User already exists"))

    user = frappe.new_doc("User")

    user.email = email
    user.first_name = email.split("@")[0]
    user.new_password = password
    user.enabled = 1
    user.user_type = "Website User"
    user.send_welcome_email = 0

    user.insert(ignore_permissions=True)

    if frappe.db.exists("Role", "Customer"):
        user.add_roles("Customer")

    frappe.db.commit()

    return {
        "message": "User created successfully"
    }