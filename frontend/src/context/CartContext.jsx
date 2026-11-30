/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
    const [items, setItems] = useState([]);

    const addItem = (food) => {
        setItems((prev) => {
            const existing = prev.find((item) => item._id === food._id);
            if (existing) {
                return prev.map((item) =>
                    item._id === food._id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prev, { ...food, quantity: 1 }];
        });
    };

    const updateQuantity = (foodId, delta) => {
        setItems((prev) =>
            prev
                .map((item) =>
                    item._id === foodId
                        ? { ...item, quantity: item.quantity + delta }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    const removeItem = (foodId) => {
        setItems((prev) => prev.filter((item) => item._id !== foodId));
    };

    const clearCart = () => setItems([]);

    const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <CartContext.Provider
            value={{
                items,
                cartItems: items,
                addItem,
                addToCart: addItem,
                updateQuantity,
                removeItem,
                clearCart,
                totalCount,
                totalPrice
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error("useCart must be used inside CartProvider");
    return ctx;
};
