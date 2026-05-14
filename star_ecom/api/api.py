import frappe
import json


@frappe.whitelist()
def place_order(products, address=None):

    if not products:
        frappe.throw("Can't place order with no items.")

    if not address:
        frappe.throw("Address is required")

    # handle JSON string from frontend
    if isinstance(products, str):
        products = json.loads(products)

    current_user = frappe.session.user

    new_order = frappe.new_doc("Order")
    new_order.customer = current_user

    # ✅ ADD ADDRESS (only addition)
    new_order.address = address

    new_order.set("items", products)

    new_order.flags.ignore_permissions = True
    new_order.insert()

    return new_order





# import frappe

# @frappe.whitelist()
# def place_order(products):
#     if not products:
#         frappe.throw("Can't place order with no items.")

#     current_user = frappe.session.user

#     new_order = frappe.new_doc("Order")
#     new_order.customer = current_user
#     # new_order.Items = products
#     new_order.set("items", products)

#     new_order.flags.ignore_permissions = True  
#     new_order.insert()

#     return new_order