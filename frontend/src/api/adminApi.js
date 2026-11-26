import { apiRequest } from "./client";

export const fetchAllCustomers = () => apiRequest("/admin/customers");

export const fetchAllOrders = () => apiRequest("/admin/orders");

export const updateOrderStatus = (orderId, status) =>
    apiRequest(`/admin/orders/${orderId}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status })
    });
