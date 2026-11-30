import { useEffect, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { fetchFoods, createFood, updateFood, deleteFood } from "../api/foodApi";
import { fetchAllCustomers, fetchAllOrders, updateOrderStatus } from "../api/adminApi";
import { useToast } from "../context/ToastContext";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent } from "../components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "../components/ui/table";

const ORDER_STATUSES = ["Pending", "Preparing", "Out for Delivery", "Delivered"];

const EMPTY_FOOD = {
    name: "",
    description: "",
    price: "",
    category: "General",
    available: true,
    images: []
};

export const AdminDashboardPage = () => {
    const [activeTab, setActiveTab] = useState("foods");
    const [foods, setFoods] = useState([]);
    const [orders, setOrders] = useState([]);
    const [customers, setCustomers] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");

    const [foodForm, setFoodForm] = useState(EMPTY_FOOD);
    const [imageUrlInput, setImageUrlInput] = useState("");
    const [fieldErrors, setFieldErrors] = useState({});
    const [editingId, setEditingId] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    const { toast } = useToast();

    const loadAll = async () => {
        try {
            const [foodsRes, ordersRes, customersRes] = await Promise.all([
                fetchFoods(),
                fetchAllOrders(),
                fetchAllCustomers()
            ]);
            setFoods(foodsRes.data || []);
            setOrders(ordersRes.data || []);
            setCustomers(customersRes.data || []);
        } catch (err) {
            toast.error(err.message);
        }
    };

    useEffect(() => {
        const init = async () => {
            await loadAll();
        };
        init();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const validateFoodForm = () => {
        const errors = {};
        if (!foodForm.name.trim() || foodForm.name.trim().length < 2) {
            errors.name = "Dish name must be at least 2 characters.";
        }
        const parsedPrice = Number(foodForm.price);
        if (foodForm.price === "" || Number.isNaN(parsedPrice) || parsedPrice <= 0) {
            errors.price = "Enter a valid price greater than 0.";
        }
        if (!foodForm.category.trim()) {
            errors.category = "Category is required.";
        }
        setFieldErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleFoodSubmit = async (e) => {
        e.preventDefault();
        if (!validateFoodForm()) return;

        setSubmitting(true);
        const payload = {
            ...foodForm,
            name: foodForm.name.trim(),
            category: foodForm.category.trim(),
            description: foodForm.description.trim(),
            price: Number(foodForm.price)
        };

        try {
            if (editingId) {
                await updateFood(editingId, payload);
                toast.success("Dish updated.");
            } else {
                await createFood(payload);
                toast.success("Dish added to menu.");
            }
            setFoodForm(EMPTY_FOOD);
            setFieldErrors({});
            setEditingId(null);
            await loadAll();
        } catch (err) {
            toast.error(err.message);
        } finally {
            setSubmitting(false);
        }
    };

    const handleEditFood = (food) => {
        setEditingId(food._id);
        setFieldErrors({});
        setFoodForm({
            name: food.name,
            description: food.description || "",
            price: String(food.price),
            category: food.category || "General",
            available: food.available,
            images: food.images || []
        });
    };

    const handleImageFilesChange = (e) => {
        const files = Array.from(e.target.files || []);
        files.forEach((file) => {
            const reader = new FileReader();
            reader.onload = () => {
                if (typeof reader.result === "string") {
                    setFoodForm((prev) => ({
                        ...prev,
                        images: [...prev.images, reader.result]
                    }));
                }
            };
            reader.readAsDataURL(file);
        });
        e.target.value = "";
    };

    const handleAddImageUrl = () => {
        const trimmed = imageUrlInput.trim();
        if (!trimmed) return;
        setFoodForm((prev) => ({
            ...prev,
            images: [...prev.images, trimmed]
        }));
        setImageUrlInput("");
    };

    const handleRemoveImage = (index) => {
        setFoodForm((prev) => ({
            ...prev,
            images: prev.images.filter((_, idx) => idx !== index)
        }));
    };

    const handleDeleteFood = async (id) => {
        try {
            await deleteFood(id);
            toast.success("Dish removed.");
            await loadAll();
        } catch (err) {
            toast.error(err.message);
        }
    };

    const handleStatusChange = async (orderId, status) => {
        try {
            await updateOrderStatus(orderId, status);
            toast.success(`Order marked as "${status}".`);
            await loadAll();
        } catch (err) {
            toast.error(err.message);
        }
    };

    const pendingCount = useMemo(
        () => orders.filter((o) => o.status !== "Delivered").length,
        [orders]
    );

    const filteredOrders = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) return orders;
        return orders.filter(
            (o) =>
                o.foodItem.toLowerCase().includes(q) ||
                (o.customer?.name || "").toLowerCase().includes(q)
        );
    }, [orders, searchQuery]);

    const filteredCustomers = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) return customers;
        return customers.filter(
            (c) =>
                c.name.toLowerCase().includes(q) ||
                c.email.toLowerCase().includes(q)
        );
    }, [customers, searchQuery]);

    return (
        <main className="mx-auto max-w-6xl px-5 py-9">
            <div className="mb-6 flex flex-col justify-between gap-4 border-b border-border pb-5 sm:flex-row sm:items-end">
                <div>
                    <p className="mb-1 text-xs font-medium uppercase tracking-widest text-primary">
                        Admin
                    </p>
                    <h1 className="font-serif text-3xl text-foreground">
                        Kitchen &amp; Delivery Workspace
                    </h1>
                </div>

                <div className="flex flex-wrap gap-2" role="tablist">
                    <Button
                        variant={activeTab === "foods" ? "default" : "secondary"}
                        size="sm"
                        role="tab"
                        aria-selected={activeTab === "foods"}
                        onClick={() => setActiveTab("foods")}
                    >
                        Menu ({foods.length})
                    </Button>
                    <Button
                        variant={activeTab === "orders" ? "default" : "secondary"}
                        size="sm"
                        role="tab"
                        aria-selected={activeTab === "orders"}
                        onClick={() => setActiveTab("orders")}
                    >
                        Orders ({orders.length})
                    </Button>
                    <Button
                        variant={activeTab === "customers" ? "default" : "secondary"}
                        size="sm"
                        role="tab"
                        aria-selected={activeTab === "customers"}
                        onClick={() => setActiveTab("customers")}
                    >
                        Customers ({customers.length})
                    </Button>
                </div>
            </div>

            <div className="mb-6 grid grid-cols-2 divide-x divide-border rounded-md border border-border bg-card sm:grid-cols-4">
                <div className="px-4 py-3">
                    <p className="text-xs text-muted-foreground">Menu Items</p>
                    <p className="mt-0.5 text-xl font-semibold text-foreground">{foods.length}</p>
                </div>
                <div className="px-4 py-3">
                    <p className="text-xs text-muted-foreground">Total Orders</p>
                    <p className="mt-0.5 text-xl font-semibold text-foreground">{orders.length}</p>
                </div>
                <div className="px-4 py-3">
                    <p className="text-xs text-muted-foreground">Active Deliveries</p>
                    <p className="mt-0.5 text-xl font-semibold text-primary">{pendingCount}</p>
                </div>
                <div className="px-4 py-3">
                    <p className="text-xs text-muted-foreground">Customers</p>
                    <p className="mt-0.5 text-xl font-semibold text-foreground">{customers.length}</p>
                </div>
            </div>

            {activeTab !== "foods" && (
                <div className="relative mb-4 max-w-xs">
                    <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder={
                            activeTab === "orders" ? "Search orders or customer..." : "Search customers..."
                        }
                        className="pl-9"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            )}

            {activeTab === "foods" && (
                <div className="grid gap-6 lg:grid-cols-[340px_1fr] lg:items-start">
                    <Card>
                        <CardContent className="p-5">
                            <form onSubmit={handleFoodSubmit} noValidate className="space-y-3.5">
                                <h2 className="text-base font-semibold text-foreground">
                                    {editingId ? "Edit Dish" : "Add New Dish"}
                                </h2>

                                <div className="space-y-1">
                                    <label htmlFor="food-name" className="text-xs font-medium text-muted-foreground">
                                        Dish Name
                                    </label>
                                    <Input
                                        id="food-name"
                                        value={foodForm.name}
                                        onChange={(e) => {
                                            setFoodForm({ ...foodForm, name: e.target.value });
                                            setFieldErrors((prev) => ({ ...prev, name: "" }));
                                        }}
                                        className={fieldErrors.name ? "border-destructive" : ""}
                                    />
                                    {fieldErrors.name && (
                                        <p className="text-xs text-destructive">{fieldErrors.name}</p>
                                    )}
                                </div>

                                <div className="space-y-1">
                                    <label htmlFor="food-price" className="text-xs font-medium text-muted-foreground">
                                        Price (₹)
                                    </label>
                                    <Input
                                        id="food-price"
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={foodForm.price}
                                        onChange={(e) => {
                                            setFoodForm({ ...foodForm, price: e.target.value });
                                            setFieldErrors((prev) => ({ ...prev, price: "" }));
                                        }}
                                        className={fieldErrors.price ? "border-destructive" : ""}
                                    />
                                    {fieldErrors.price && (
                                        <p className="text-xs text-destructive">{fieldErrors.price}</p>
                                    )}
                                </div>

                                <div className="space-y-1">
                                    <label htmlFor="food-category" className="text-xs font-medium text-muted-foreground">
                                        Category
                                    </label>
                                    <Input
                                        id="food-category"
                                        value={foodForm.category}
                                        onChange={(e) => {
                                            setFoodForm({ ...foodForm, category: e.target.value });
                                            setFieldErrors((prev) => ({ ...prev, category: "" }));
                                        }}
                                        className={fieldErrors.category ? "border-destructive" : ""}
                                    />
                                    {fieldErrors.category && (
                                        <p className="text-xs text-destructive">{fieldErrors.category}</p>
                                    )}
                                </div>

                                <div className="space-y-1">
                                    <label htmlFor="food-desc" className="text-xs font-medium text-muted-foreground">
                                        Description
                                    </label>
                                    <textarea
                                        id="food-desc"
                                        rows="2"
                                        className="flex w-full rounded-md border border-input bg-card px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:border-primary"
                                        value={foodForm.description}
                                        onChange={(e) => setFoodForm({ ...foodForm, description: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="food-images" className="text-xs font-medium text-muted-foreground">
                                        Dish Images (Multiple)
                                    </label>
                                    <input
                                        id="food-images"
                                        type="file"
                                        accept="image/*"
                                        multiple
                                        onChange={handleImageFilesChange}
                                        className="block w-full text-xs text-muted-foreground file:mr-3 file:cursor-pointer file:rounded-sm file:border file:border-input file:bg-muted file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-foreground"
                                    />
                                    <div className="flex gap-2">
                                        <Input
                                            type="url"
                                            placeholder="Or paste image URL..."
                                            value={imageUrlInput}
                                            onChange={(e) => setImageUrlInput(e.target.value)}
                                        />
                                        <Button
                                            type="button"
                                            variant="secondary"
                                            size="sm"
                                            onClick={handleAddImageUrl}
                                        >
                                            Add
                                        </Button>
                                    </div>
                                    {foodForm.images.length > 0 && (
                                        <div className="flex flex-wrap gap-2 pt-1">
                                            {foodForm.images.map((src, idx) => (
                                                <div
                                                    key={idx}
                                                    className="relative h-14 w-14 overflow-hidden rounded-sm border border-border"
                                                >
                                                    <img
                                                        src={src}
                                                        alt={`Preview ${idx + 1}`}
                                                        className="h-full w-full object-cover"
                                                    />
                                                    <button
                                                        type="button"
                                                        aria-label="Remove image"
                                                        onClick={() => handleRemoveImage(idx)}
                                                        className="absolute top-0.5 right-0.5 cursor-pointer rounded-full bg-foreground/80 p-0.5 text-card"
                                                    >
                                                        <X className="h-3 w-3" />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                <label className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <input
                                        type="checkbox"
                                        checked={foodForm.available}
                                        onChange={(e) => setFoodForm({ ...foodForm, available: e.target.checked })}
                                    />
                                    Available for ordering
                                </label>

                                <div className="flex gap-2 pt-1">
                                    <Button type="submit" disabled={submitting}>
                                        {submitting
                                            ? "Saving..."
                                            : editingId
                                            ? "Save Changes"
                                            : "Add Dish"}
                                    </Button>
                                    {editingId && (
                                        <Button
                                            type="button"
                                            variant="secondary"
                                            onClick={() => {
                                                setEditingId(null);
                                                setFoodForm(EMPTY_FOOD);
                                                setFieldErrors({});
                                            }}
                                        >
                                            Cancel
                                        </Button>
                                    )}
                                </div>
                            </form>
                        </CardContent>
                    </Card>

                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Dish</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>Price</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {foods.map((food) => (
                                <TableRow key={food._id}>
                                    <TableCell className="font-medium">{food.name}</TableCell>
                                    <TableCell>{food.category || "General"}</TableCell>
                                    <TableCell>₹{Number(food.price).toFixed(2)}</TableCell>
                                    <TableCell>{food.available ? "Available" : "Unavailable"}</TableCell>
                                    <TableCell>
                                        <div className="flex gap-2">
                                            <Button
                                                variant="secondary"
                                                size="sm"
                                                onClick={() => handleEditFood(food)}
                                            >
                                                Edit
                                            </Button>
                                            <Button
                                                variant="destructive"
                                                size="sm"
                                                onClick={() => handleDeleteFood(food._id)}
                                            >
                                                Delete
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            )}

            {activeTab === "orders" && (
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Customer</TableHead>
                            <TableHead>Dish</TableHead>
                            <TableHead>Qty</TableHead>
                            <TableHead>Total</TableHead>
                            <TableHead>Delivery Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredOrders.map((order) => (
                            <TableRow key={order._id}>
                                <TableCell className="font-medium">
                                    {order.customer?.name || "Unknown"}
                                </TableCell>
                                <TableCell>{order.foodItem}</TableCell>
                                <TableCell>{order.quantity}</TableCell>
                                <TableCell>₹{Number(order.totalPrice).toFixed(2)}</TableCell>
                                <TableCell>
                                    <select
                                        className="h-8 rounded-md border border-input bg-card px-2.5 text-sm text-foreground focus-visible:outline-none focus-visible:border-primary"
                                        value={order.status}
                                        onChange={(e) => handleStatusChange(order._id, e.target.value)}
                                    >
                                        {ORDER_STATUSES.map((st) => (
                                            <option key={st} value={st}>
                                                {st}
                                            </option>
                                        ))}
                                    </select>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            )}

            {activeTab === "customers" && (
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Address</TableHead>
                            <TableHead>Joined</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredCustomers.map((customer) => (
                            <TableRow key={customer._id}>
                                <TableCell className="font-medium">{customer.name}</TableCell>
                                <TableCell>{customer.email}</TableCell>
                                <TableCell>{customer.address || "—"}</TableCell>
                                <TableCell className="text-muted-foreground">
                                    {new Date(customer.createdAt).toLocaleDateString()}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            )}
        </main>
    );
};
