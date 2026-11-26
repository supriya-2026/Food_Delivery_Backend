import { useEffect, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { fetchMyOrders, placeOrder } from "../api/orderApi";
import { useCart } from "../context/CartContext";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Card, CardContent } from "../components/ui/card";

const STEPS = ["Pending", "Preparing", "Out for Delivery", "Delivered"];

const statusVariant = (status) => {
    switch (status) {
        case "Preparing":
            return "preparing";
        case "Out for Delivery":
            return "delivery";
        case "Delivered":
            return "delivered";
        default:
            return "pending";
    }
};

export const CustomerOrdersPage = () => {
    const { items, updateQuantity, clearCart, totalPrice } = useCart();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [placing, setPlacing] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const loadOrders = async () => {
        try {
            const res = await fetchMyOrders();
            setOrders(res.data || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const init = async () => {
            await loadOrders();
        };
        init();
    }, []);

    const handlePlaceOrder = async () => {
        if (items.length === 0) return;
        setError("");
        setSuccess("");
        setPlacing(true);

        try {
            for (const item of items) {
                await placeOrder({
                    foodItem: item.name,
                    quantity: item.quantity,
                    totalPrice: item.price * item.quantity
                });
            }
            clearCart();
            setSuccess("Your order has been placed.");
            await loadOrders();
        } catch (err) {
            setError(err.message);
        } finally {
            setPlacing(false);
        }
    };

    return (
        <main className="mx-auto max-w-6xl px-5 py-9">
            <h1 className="mb-6 font-serif text-3xl text-foreground">Your Orders</h1>

            {error && (
                <div className="mb-4 rounded-sm bg-red-50 px-3.5 py-2.5 text-sm text-destructive">
                    {error}
                </div>
            )}
            {success && (
                <div className="mb-4 rounded-sm bg-lime-100 px-3.5 py-2.5 text-sm text-lime-800">
                    {success}
                </div>
            )}

            {items.length > 0 && (
                <Card className="mb-9">
                    <CardContent className="p-5">
                        <h2 className="mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                            Ready to Order
                        </h2>
                        <div className="divide-y divide-border">
                            {items.map((item) => (
                                <div
                                    key={item._id}
                                    className="flex items-center justify-between py-3"
                                >
                                    <div>
                                        <p className="font-medium text-foreground">{item.name}</p>
                                        <p className="text-xs text-muted-foreground">
                                            ₹{item.price.toFixed(2)} each
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-2.5">
                                        <Button
                                            variant="secondary"
                                            size="icon"
                                            onClick={() => updateQuantity(item._id, -1)}
                                        >
                                            <Minus className="h-3.5 w-3.5" />
                                        </Button>
                                        <span className="min-w-6 text-center text-sm font-medium">
                                            {item.quantity}
                                        </span>
                                        <Button
                                            variant="secondary"
                                            size="icon"
                                            onClick={() => updateQuantity(item._id, 1)}
                                        >
                                            <Plus className="h-3.5 w-3.5" />
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="flex items-center justify-between border-t border-border pt-4">
                            <span className="text-base font-semibold text-foreground">
                                Total: ₹{totalPrice.toFixed(2)}
                            </span>
                            <Button disabled={placing} onClick={handlePlaceOrder}>
                                {placing ? "Placing Order..." : "Place Order"}
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            )}

            <section>
                <h2 className="mb-4 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Order History
                </h2>
                {loading ? (
                    <p className="text-sm text-muted-foreground">Loading your orders...</p>
                ) : orders.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                        You have not placed any orders yet.
                    </p>
                ) : (
                    <div className="space-y-4">
                        {orders.map((order) => {
                            const currentStep = STEPS.indexOf(order.status);
                            return (
                                <Card key={order._id}>
                                    <CardContent className="p-5">
                                        <div className="flex flex-wrap items-center justify-between gap-3">
                                            <div>
                                                <p className="text-base font-semibold text-foreground">
                                                    {order.foodItem} × {order.quantity}
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    Placed {new Date(order.createdAt).toLocaleDateString()} · ₹
                                                    {Number(order.totalPrice).toFixed(2)}
                                                </p>
                                            </div>
                                            <Badge variant={statusVariant(order.status)}>
                                                {order.status}
                                            </Badge>
                                        </div>

                                        <div className="mt-4 grid grid-cols-4 gap-2">
                                            {STEPS.map((step, idx) => (
                                                <div key={step} className="space-y-1.5">
                                                    <div
                                                        className={`h-1.5 w-full rounded-sm ${
                                                            idx <= currentStep
                                                                ? "bg-primary"
                                                                : "bg-muted"
                                                        }`}
                                                    />
                                                    <p
                                                        className={`text-[11px] ${
                                                            idx <= currentStep
                                                                ? "font-medium text-foreground"
                                                                : "text-muted-foreground"
                                                        }`}
                                                    >
                                                        {step}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                )}
            </section>
        </main>
    );
};
