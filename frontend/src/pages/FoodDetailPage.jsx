import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { fetchFoodById } from "../api/foodApi";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";

export const FoodDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { role } = useAuth();
    const { addItem } = useCart();
    const { toast } = useToast();

    const [food, setFood] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeIndex, setActiveIndex] = useState(0);
    const [zoomed, setZoomed] = useState(false);
    const [origin, setOrigin] = useState({ x: 50, y: 50 });

    useEffect(() => {
        const loadFood = async () => {
            try {
                const res = await fetchFoodById(id);
                setFood(res.data);
            } catch (err) {
                toast.error(err.message);
            } finally {
                setLoading(false);
            }
        };
        loadFood();
    }, [id, toast]);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setOrigin({ x, y });
    };

    const handleAddToOrder = () => {
        if (role !== "customer") {
            navigate("/login");
            return;
        }
        addItem(food);
        toast.success(`Added "${food.name}" to your order.`);
    };

    if (loading) {
        return (
            <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
                <p className="text-sm text-muted-foreground">Loading dish details...</p>
            </main>
        );
    }

    if (!food) {
        return (
            <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
                <p className="mb-4 text-sm text-muted-foreground">Dish not found.</p>
                <Link to="/">
                    <Button variant="secondary">Back to Menu</Button>
                </Link>
            </main>
        );
    }

    const images = food.images && food.images.length > 0 ? food.images : [];
    const currentImage = images[activeIndex];

    const handlePrev = () => {
        setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };

    const handleNext = () => {
        setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    };

    return (
        <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-9">
            <Link
                to="/"
                className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
            >
                <ArrowLeft className="h-4 w-4" />
                Back to Menu
            </Link>

            <div className="grid gap-10 md:grid-cols-2 md:items-start">
                <div className="space-y-3">
                    <div
                        className="relative aspect-[4/3] w-full overflow-hidden rounded-md border border-border bg-muted"
                        onMouseEnter={() => currentImage && setZoomed(true)}
                        onMouseLeave={() => setZoomed(false)}
                        onMouseMove={handleMouseMove}
                    >
                        {currentImage ? (
                            <img
                                src={currentImage}
                                alt={food.name}
                                style={{
                                    transformOrigin: `${origin.x}% ${origin.y}%`,
                                    transform: zoomed ? "scale(2)" : "scale(1)"
                                }}
                                className="h-full w-full cursor-crosshair object-cover transition-transform duration-100 ease-out"
                            />
                        ) : (
                            <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                                No image available
                            </div>
                        )}

                        {images.length > 1 && (
                            <>
                                <button
                                    type="button"
                                    aria-label="Previous image"
                                    onClick={handlePrev}
                                    className="absolute top-1/2 left-2.5 -translate-y-1/2 cursor-pointer rounded-full border border-border bg-card/90 p-1.5 text-foreground hover:bg-card"
                                >
                                    <ChevronLeft className="h-4 w-4" />
                                </button>
                                <button
                                    type="button"
                                    aria-label="Next image"
                                    onClick={handleNext}
                                    className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-full border border-border bg-card/90 p-1.5 text-foreground hover:bg-card"
                                >
                                    <ChevronRight className="h-4 w-4" />
                                </button>
                            </>
                        )}
                    </div>

                    {images.length > 1 && (
                        <div className="flex flex-wrap gap-2">
                            {images.map((src, idx) => (
                                <button
                                    key={idx}
                                    type="button"
                                    onClick={() => setActiveIndex(idx)}
                                    className={`h-16 w-16 cursor-pointer overflow-hidden rounded-sm border transition-colors ${
                                        idx === activeIndex
                                            ? "border-primary ring-1 ring-primary"
                                            : "border-border opacity-75 hover:opacity-100"
                                    }`}
                                >
                                    <img
                                        src={src}
                                        alt={`${food.name} ${idx + 1}`}
                                        className="h-full w-full object-cover"
                                    />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                <div className="space-y-5">
                    <div className="space-y-2 border-b border-border pb-5">
                        <div className="flex items-center gap-3">
                            <span className="text-xs font-medium uppercase tracking-widest text-primary">
                                {food.category || "General"}
                            </span>
                            <Badge variant={food.available ? "delivered" : "pending"}>
                                {food.available ? "Available" : "Unavailable"}
                            </Badge>
                        </div>
                        <h1 className="font-serif text-3xl text-foreground sm:text-4xl">
                            {food.name}
                        </h1>
                        <p className="text-2xl font-semibold text-foreground">
                            ₹{Number(food.price).toFixed(2)}
                        </p>
                    </div>

                    <p className="text-sm leading-relaxed text-muted-foreground">
                        {food.description || "Freshly prepared to order in our kitchen."}
                    </p>

                    <Button
                        size="default"
                        disabled={!food.available}
                        onClick={handleAddToOrder}
                        className="w-full sm:w-auto"
                    >
                        {food.available ? "Add to Order" : "Currently Unavailable"}
                    </Button>
                </div>
            </div>
        </main>
    );
};
