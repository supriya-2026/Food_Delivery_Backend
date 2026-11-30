import { apiRequest } from "./client";

export const fetchFoods = () => apiRequest("/foods");

export const fetchFoodById = (id) => apiRequest(`/foods/${id}`);

export const createFood = (payload) =>
    apiRequest("/foods", {
        method: "POST",
        body: JSON.stringify(payload)
    });

export const updateFood = (id, payload) =>
    apiRequest(`/foods/${id}`, {
        method: "PUT",
        body: JSON.stringify(payload)
    });

export const deleteFood = (id) =>
    apiRequest(`/foods/${id}`, {
        method: "DELETE"
    });
