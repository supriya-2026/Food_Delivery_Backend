import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { fetchFoods } from "../api/foodApi";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { Button } from "../components/ui/button";

export const HomePage = () => {
    const [foods, setFoods] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [loading, setLoading] = useState(true);

    const { role } = useAuth();
    const { addItem } = useCart();
    const { toast } = useToast();
    const navigate = useNavigate();

    useEffect(() => {
        const loadFoods = async () => {
            try {
                const res = await fetchFoods();
                setFoods(res.data || []);
            } catch (err) {
                toast.error(err.message);
            } finally {
                setLoading(false);
            }
        };
        loadFoods();
    }, [toast]);

    const categories = useMemo(() => {
        const unique = new Set(foods.map((item) => item.category || "General"));
        return ["All", ...Array.from(unique)];
    }, [foods]);

    const popularDishes = useMemo(() => {
        const list =
            selectedCategory === "All"
                ? foods
                : foods.filter((item) => (item.category || "General") === selectedCategory);
        return list.slice(0, 6);
    }, [foods, selectedCategory]);

    const handleAddToCart = (food) => {
        if (role !== "customer") {
            navigate("/login");
            return;
        }
        addItem(food);
        toast.success(`Added "${food.name}" to your cart.`);
    };

    return (
        <main>
            {/* Editorial Split Hero */}
            <section className="border-b border-border bg-card">
                <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 lg:grid-cols-12 lg:items-center lg:py-16">
                    <div className="space-y-6 lg:col-span-6">
                        <p className="text-xs font-medium uppercase tracking-widest text-primary">
                            Fast delivery at your doorstep
                        </p>
                        <h1 className="font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
                            Delicious food, delivered fast.
                        </h1>
                        <p className="max-w-lg text-base leading-relaxed text-muted-foreground">
                            Order your favorite meals from the best kitchens around you. Fresh,
                            tasty, and delivered with care—right when you want it.
                        </p>

                        <div className="flex flex-wrap items-center gap-4 pt-1">
                            <Link to="/menu">
                                <Button>
                                    Order Now
                                    <ArrowRight className="h-4 w-4" />
                                </Button>
                            </Link>
                            <Link to="/menu">
                                <Button variant="secondary">Explore Menu</Button>
                            </Link>
                        </div>

                        <div className="flex flex-wrap gap-8 border-t border-border pt-6 text-sm">
                            <div>
                                <p className="font-semibold text-foreground">25–35 min</p>
                                <p className="text-xs text-muted-foreground">Average delivery</p>
                            </div>
                            <div>
                                <p className="font-semibold text-foreground">Made to order</p>
                                <p className="text-xs text-muted-foreground">Fresh ingredients</p>
                            </div>
                            <div>
                                <p className="font-semibold text-foreground">Live tracking</p>
                                <p className="text-xs text-muted-foreground">Kitchen to doorstep</p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 lg:col-span-6">
                        <div className="aspect-[4/5] overflow-hidden rounded-md border border-border bg-muted">
                            <img
                                src="/images/butter-chicken-1.jpg"
                                alt="Butter Chicken Curry in copper bowl"
                                className="h-full w-full object-cover"
                            />
                        </div>
                        <div className="mt-8 aspect-[4/5] overflow-hidden rounded-md border border-border bg-muted">
                            <img
                                src="/images/butter-chicken-2.jpg"
                                alt="Freshly baked garlic naan and curry"
                                className="h-full w-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories & Popular Dishes */}
            <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
                <div className="flex flex-col justify-between gap-4 border-b border-border pb-4 sm:flex-row sm:items-end">
                    <div>
                        <p className="text-xs font-medium uppercase tracking-widest text-primary">
                            Curated Selection
                        </p>
                        <h2 className="mt-1 font-serif text-2xl text-foreground sm:text-3xl">
                            Popular Dishes
                        </h2>
                    </div>

                    <Link
                        to="/menu"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                    >
                        View full menu
                        <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                </div>

                <div className="mt-5 mb-8 flex flex-wrap gap-6 border-b border-border" role="tablist">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            type="button"
                            role="tab"
                            aria-selected={selectedCategory === cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`cursor-pointer border-b-2 pb-2.5 text-sm transition-colors ${
                                selectedCategory === cat
                                    ? "border-primary font-medium text-foreground"
                                    : "border-transparent text-muted-foreground hover:text-foreground"
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {loading ? (
                    <p className="py-8 text-sm text-muted-foreground">Loading popular dishes...</p>
                ) : popularDishes.length === 0 ? (
                    <p className="py-8 text-sm text-muted-foreground">
                        No dishes available yet. Check back soon.
                    </p>
                ) : (
                    <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                        {popularDishes.map((food) => (
                            <article key={food._id} className="group flex flex-col">
                                <Link
                                    to={`/foods/${food._id}`}
                                    className="aspect-[4/3] w-full overflow-hidden rounded-md border border-border bg-muted"
                                >
                                    {food.images && food.images[0] ? (
                                        <img
                                            src={food.images[0]}
                                            alt={food.name}
                                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                                        />
                                    ) : (
                                        <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
                                            No image
                                        </div>
                                    )}
                                </Link>

                                <div className="mt-3.5 flex items-baseline justify-between gap-3">
                                    <Link to={`/foods/${food._id}`}>
                                        <h3 className="text-base font-semibold text-foreground group-hover:text-primary">
                                            {food.name}
                                        </h3>
                                    </Link>
                                    <span className="text-base font-semibold text-foreground">
                                        ₹{Number(food.price).toFixed(2)}
                                    </span>
                                </div>

                                <p className="mt-0.5 text-xs uppercase tracking-wider text-muted-foreground">
                                    {food.category || "General"}
                                </p>

                                {food.description && (
                                    <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                                        {food.description}
                                    </p>
                                )}

                                <div className="mt-4 pt-1">
                                    <Button
                                        variant="secondary"
                                        size="sm"
                                        disabled={!food.available}
                                        onClick={() => handleAddToCart(food)}
                                    >
                                        {food.available ? "Add to Cart" : "Unavailable"}
                                    </Button>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </section>

            {/* Editorial Why Choose SpeedyEats */}
            <section className="border-t border-border bg-muted/50">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
                    <div className="mb-10 max-w-xl">
                        <p className="text-xs font-medium uppercase tracking-widest text-primary">
                            Why SpeedyEats
                        </p>
                        <h2 className="mt-1 font-serif text-2xl text-foreground sm:text-3xl">
                            Built around freshness, speed, and honest kitchens.
                        </h2>
                    </div>

                    <div className="grid gap-8 border-t border-border pt-8 md:grid-cols-3">
                        <div className="space-y-2">
                            <span className="font-serif text-lg text-primary">01</span>
                            <h3 className="text-base font-semibold text-foreground">Fast Delivery</h3>
                            <p className="text-sm leading-relaxed text-muted-foreground">
                                Direct kitchen-to-doorstep dispatch so your meal arrives hot without unnecessary detours.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <span className="font-serif text-lg text-primary">02</span>
                            <h3 className="text-base font-semibold text-foreground">Fresh Food</h3>
                            <p className="text-sm leading-relaxed text-muted-foreground">
                                Every dish is prepared to order using daily-sourced produce and whole spices.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <span className="font-serif text-lg text-primary">03</span>
                            <h3 className="text-base font-semibold text-foreground">Best Quality</h3>
                            <p className="text-sm leading-relaxed text-muted-foreground">
                                Consistent portioning, tamper-evident packaging, and real-time status updates.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};
