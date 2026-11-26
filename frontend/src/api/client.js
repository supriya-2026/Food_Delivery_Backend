const TOKEN_KEY = "fd_token";

export const apiRequest = async (endpoint, options = {}) => {
    const token = localStorage.getItem(TOKEN_KEY);

    const headers = {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers
    };

    const response = await fetch(`/api${endpoint}`, {
        ...options,
        headers
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(data.message || "Request failed");
    }

    return data;
};
