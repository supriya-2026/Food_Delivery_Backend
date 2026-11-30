import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { placeOrder } from "../api/orderApi";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";

export const CartPage = () => {
    const { user } = useAuth();
    const { items, updateQuantity, removeItem, clearCart, totalCount, totalPrice } = useCart();
    const { toast } = useToast();
    const navigate = useNavigate();

    const [placing, setPlacing] = useState(false);

    const handlePlaceOrder = async () => {
        if (items.length === 0) return;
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
            toast.success("Order placed! Track your delivery in My Orders.");
            navigate("/orders");
        } catch (err) {
            toast.error(err.message);
        } finally {
            setPlacing(false);
        }
    };

    return (
        <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-9">
            <div className="mb-8 flex flex-col justify-between gap-3 border-b border-border pb-5 sm:flex-row sm:items-end">
                <div>
                    <p className="mb-1 text-xs font-medium uppercase tracking-widest text-primary">
                        Checkout
                    </p>
                    <h1 className="font-serif text-3xl text-foreground">
                        Your Bag ({totalCount})
                    </h1>
                </div>
                {items.length > 0 && (
                    <button
                        type="button"
                        onClick={clearCart}
                        className="cursor-pointer self-start text-xs text-muted-foreground hover:text-destructive sm:self-auto"
                    >
                        Clear bag
                    </button>
                )}
            </div>

            {items.length === 0 ? (
                <div className="rounded-md border border-border bg-card py-16 text-center">
                    <ShoppingBag className="mx-auto mb-3 h-9 w-9 text-muted-foreground/60" />
                    <h2 className="font-serif text-xl text-foreground">Your bag is empty</h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Add freshly prepared dishes from our menu to get started.
                    </p>
                    <Link to="/menu" className="mt-5 inline-block">
                        <Button>
                            Explore Menu
                            <ArrowRight className="h-4 w-4" />
                        </Button>
                    </Link>
                </div>
            ) : (
                <div className="grid gap-8 lg:grid-cols-[1fr_360px] lg:items-start">
                    <div className="divide-y divide-border rounded-md border border-border bg-card px-5">
                        {items.map((item) => (
                            <div
                                key={item._id}
                                className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center"
                            >
                                <div className="flex items-center gap-4">
                                    {item.images && item.images[0] && (
                                        <img
                                            src={item.images[0]}
                                            alt={item.name}
                                            className="h-16 w-16 shrink-0 rounded-sm border border-border object-cover"
                                        />
                                    )}
                                    <div>
                                        <Link
                                            to={`/foods/${item._id}`}
                                            className="text-base font-semibold text-foreground hover:text-primary"
                                        >
                                            {item.name}
                                        </Link>
                                        <p className="text-xs text-muted-foreground">
                                            ₹{Number(item.price).toFixed(2)} each
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between gap-5 sm:justify-end">
                                    <div className="flex items-center gap-2">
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

                                    <span className="min-w-20 text-right text-sm font-semibold text-foreground">
                                        ₹{(item.price * item.quantity).toFixed(2)}
                                    </span>

                                    <button
                                        type="button"
                                        aria-label={`Remove ${item.name}`}
                                        onClick={() => removeItem(item._id)}
                                        className="cursor-pointer p-1 text-muted-foreground hover:text-destructive"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <Card className="sticky top-24">
                        <CardContent className="p-6">
                            <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                Order Summary
                            </h2>

                            {user?.address && (
                                <div className="mb-4 rounded-sm bg-muted/60 p-3 text-xs">
                                    <p className="font-medium text-foreground">Delivering to</p>
                                    <p className="mt-0.5 text-muted-foreground">{user.address}</p>
                                </div>
                            )}

                            <div className="space-y-2.5 text-sm">
                                <div className="flex justify-between text-muted-foreground">
                                    <span>Subtotal ({totalCount} items)</span>
                                    <span>₹{totalPrice.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-muted-foreground">
                                    <span>Delivery Fee</span>
                                    <span>Free</span>
                                </div>
                                <div className="flex justify-between border-t border-border pt-3 text-base font-semibold text-foreground">
                                    <span>Total</span>
                                    <span>₹{totalPrice.toFixed(2)}</span>
                                </div>
                            </div>

                            <Button
                                className="mt-5 w-full"
                                disabled={placing}
                                onClick={handlePlaceOrder}
                            >
                                {placing ? "Placing Order..." : "Place Order"}
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            )}
        </main>
    );
};
