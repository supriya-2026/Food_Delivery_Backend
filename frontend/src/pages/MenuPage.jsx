import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Minus, Plus, Search } from "lucide-react";
import { fetchFoods } from "../api/foodApi";
import { placeOrder } from "../api/orderApi";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent } from "../components/ui/card";

export const MenuPage = () => {
    const [foods, setFoods] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [loading, setLoading] = useState(true);
    const [placing, setPlacing] = useState(false);
    const [error, setError] = useState("");
    const [feedback, setFeedback] = useState("");

    const { role } = useAuth();
    const { items, addItem, updateQuantity, clearCart, totalCount, totalPrice } = useCart();
    const navigate = useNavigate();

    useEffect(() => {
        const loadFoods = async () => {
            try {
                const res = await fetchFoods();
                setFoods(res.data || []);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        loadFoods();
    }, []);

    const categories = useMemo(() => {
        const unique = new Set(foods.map((item) => item.category || "General"));
        return ["All", ...Array.from(unique)];
    }, [foods]);

    const filteredFoods = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return foods.filter((item) => {
            const matchesCategory =
                selectedCategory === "All" || (item.category || "General") === selectedCategory;
            const matchesSearch =
                !q ||
                item.name.toLowerCase().includes(q) ||
                (item.description || "").toLowerCase().includes(q);
            return matchesCategory && matchesSearch;
        });
    }, [foods, selectedCategory, searchQuery]);

    const handleAddToOrder = (food) => {
        if (role !== "customer") {
            navigate("/login");
            return;
        }
        addItem(food);
        setFeedback(`Added "${food.name}" to your order.`);
        setTimeout(() => setFeedback(""), 2200);
    };

    const handleQuickPlaceOrder = async () => {
        if (items.length === 0) return;
        setError("");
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
            navigate("/orders");
        } catch (err) {
            setError(err.message);
        } finally {
            setPlacing(false);
        }
    };

    return (
        <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-9">
            <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
                <div>
                    <p className="mb-1.5 text-xs font-medium uppercase tracking-widest text-primary">
                        Daily Kitchen
                    </p>
                    <h1 className="font-serif text-3xl tracking-tight text-foreground sm:text-4xl">
                        Freshly Prepared Menu
                    </h1>
                </div>

                <div className="relative w-full sm:w-64">
                    <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Search dishes..."
                        className="pl-9"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            <div className="my-6 flex flex-wrap gap-2" role="tablist" aria-label="Food categories">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        type="button"
                        role="tab"
                        aria-selected={selectedCategory === cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`cursor-pointer rounded-sm border px-3.5 py-1.5 text-sm transition-colors ${
                            selectedCategory === cat
                                ? "border-foreground bg-foreground text-card"
                                : "border-border bg-transparent text-muted-foreground hover:text-foreground"
                        }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {error && (
                <div className="mb-4 rounded-sm bg-red-50 px-3.5 py-2.5 text-sm text-destructive">
                    {error}
                </div>
            )}
            {feedback && (
                <div className="mb-4 rounded-sm bg-lime-100 px-3.5 py-2.5 text-sm text-lime-800">
                    {feedback}
                </div>
            )}

            <div
                className={
                    role === "customer" && totalCount > 0
                        ? "grid gap-8 lg:grid-cols-[1fr_320px] lg:items-start"
                        : ""
                }
            >
                <div>
                    {loading ? (
                        <p className="py-8 text-sm text-muted-foreground">
                            Loading today&apos;s menu...
                        </p>
                    ) : filteredFoods.length === 0 ? (
                        <p className="py-8 text-sm text-muted-foreground">
                            No dishes match your filter.
                        </p>
                    ) : (
                        <div className="divide-y divide-border">
                            {filteredFoods.map((food) => (
                                <article
                                    key={food._id}
                                    className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center"
                                >
                                    <Link
                                        to={`/foods/${food._id}`}
                                        className="flex flex-1 items-start gap-4 group"
                                    >
                                        {food.images && food.images[0] && (
                                            <img
                                                src={food.images[0]}
                                                alt={food.name}
                                                className="h-16 w-16 shrink-0 rounded-sm border border-border object-cover"
                                            />
                                        )}
                                        <div className="space-y-1">
                                            <div className="flex flex-wrap items-baseline gap-3">
                                                <h2 className="text-base font-semibold text-foreground group-hover:text-primary">
                                                    {food.name}
                                                </h2>
                                                <span className="text-xs uppercase tracking-wider text-muted-foreground">
                                                    {food.category || "General"}
                                                </span>
                                            </div>
                                            {food.description && (
                                                <p className="max-w-xl text-sm text-muted-foreground">
                                                    {food.description}
                                                </p>
                                            )}
                                        </div>
                                    </Link>

                                    <div className="flex items-center justify-between gap-5 sm:justify-end">
                                        <span className="min-w-16 text-base font-semibold text-foreground sm:text-right">
                                            ₹{Number(food.price).toFixed(2)}
                                        </span>
                                        <Button
                                            variant="secondary"
                                            disabled={!food.available}
                                            onClick={() => handleAddToOrder(food)}
                                        >
                                            {food.available ? "Add to Order" : "Unavailable"}
                                        </Button>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </div>

                {role === "customer" && totalCount > 0 && (
                    <Card className="sticky top-24">
                        <CardContent className="p-5">
                            <h2 className="mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                Current Order ({totalCount})
                            </h2>
                            <div className="divide-y divide-border">
                                {items.map((item) => (
                                    <div
                                        key={item._id}
                                        className="flex items-center justify-between py-2.5 text-sm"
                                    >
                                        <div className="pr-2">
                                            <p className="font-medium text-foreground">{item.name}</p>
                                            <p className="text-xs text-muted-foreground">
                                                ₹{(item.price * item.quantity).toFixed(2)}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <Button
                                                variant="secondary"
                                                size="icon"
                                                onClick={() => updateQuantity(item._id, -1)}
                                            >
                                                <Minus className="h-3 w-3" />
                                            </Button>
                                            <span className="min-w-5 text-center text-xs font-medium">
                                                {item.quantity}
                                            </span>
                                            <Button
                                                variant="secondary"
                                                size="icon"
                                                onClick={() => updateQuantity(item._id, 1)}
                                            >
                                                <Plus className="h-3 w-3" />
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
                                <span className="text-sm text-muted-foreground">Total</span>
                                <span className="text-base font-semibold text-foreground">
                                    ₹{totalPrice.toFixed(2)}
                                </span>
                            </div>

                            <Button
                                className="mt-4 w-full"
                                disabled={placing}
                                onClick={handleQuickPlaceOrder}
                            >
                                {placing ? "Placing Order..." : "Place Order Now"}
                            </Button>
                        </CardContent>
                    </Card>
                )}
            </div>
        </main>
    );
};
