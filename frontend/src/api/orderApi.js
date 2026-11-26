import { apiRequest } from "./client";

export const placeOrder = (payload) =>
    apiRequest("/orders", {
        method: "POST",
        body: JSON.stringify(payload)
    });

export const fetchMyOrders = () => apiRequest("/orders/my-orders");
