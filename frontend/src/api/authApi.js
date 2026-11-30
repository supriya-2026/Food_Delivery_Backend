import { apiRequest } from "./client";

export const registerCustomer = (payload) =>
    apiRequest("/customers/register", {
        method: "POST",
        body: JSON.stringify(payload)
    });

export const loginCustomer = (payload) =>
    apiRequest("/customers/login", {
        method: "POST",
        body: JSON.stringify(payload)
    });

export const loginAdmin = (payload) =>
    apiRequest("/admin/login", {
        method: "POST",
        body: JSON.stringify(payload)
    });
