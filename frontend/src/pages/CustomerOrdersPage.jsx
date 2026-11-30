import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Clock } from "lucide-react";
import { fetchMyOrders } from "../api/orderApi";
import { useToast } from "../context/ToastContext";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";

const TIMELINE = [
    { key: "Pending", label: "Order Received", detail: "Waiting for kitchen confirmation" },
    { key: "Preparing", label: "Preparing", detail: "Chef is cooking your meal" },
    { key: "Out for Delivery", label: "Out for Delivery", detail: "Rider is on the way" },
    { key: "Delivered", label: "Delivered", detail: "Enjoy your meal" }
];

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
    const { toast } = useToast();

    const [orders, setOrders] = useState([]);
    const [filter, setFilter] = useState("All");
    const [selectedId, setSelectedId] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadOrders = async () => {
            try {
                const res = await fetchMyOrders();
                const list = res.data || [];
                setOrders(list);
                if (list.length > 0) setSelectedId(list[0]._id);
            } catch (err) {
                toast.error(err.message);
            } finally {
                setLoading(false);
            }
        };
        loadOrders();
    }, [toast]);

    const filteredOrders = useMemo(() => {
        if (filter === "Active") return orders.filter((o) => o.status !== "Delivered");
        if (filter === "Delivered") return orders.filter((o) => o.status === "Delivered");
        return orders;
    }, [orders, filter]);

    const selectedOrder = useMemo(
        () => filteredOrders.find((o) => o._id === selectedId) || filteredOrders[0] || null,
        [filteredOrders, selectedId]
    );

    const currentStep = selectedOrder
        ? TIMELINE.findIndex((s) => s.key === selectedOrder.status)
        : -1;

    return (
        <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-9">
            <div className="mb-8 flex flex-col justify-between gap-4 border-b border-border pb-5 sm:flex-row sm:items-end">
                <div>
                    <p className="mb-1 text-xs font-medium uppercase tracking-widest text-primary">
                        Order Tracking
                    </p>
                    <h1 className="font-serif text-3xl text-foreground">My Orders</h1>
                </div>

                <div className="flex gap-2" role="tablist">
                    {["All", "Active", "Delivered"].map((tab) => (
                        <button
                            key={tab}
                            type="button"
                            role="tab"
                            aria-selected={filter === tab}
                            onClick={() => setFilter(tab)}
                            className={`cursor-pointer rounded-sm border px-3.5 py-1.5 text-sm transition-colors ${
                                filter === tab
                                    ? "border-foreground bg-foreground text-card"
                                    : "border-border bg-transparent text-muted-foreground hover:text-foreground"
                            }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            {loading ? (
                <p className="py-8 text-sm text-muted-foreground">Loading your orders...</p>
            ) : filteredOrders.length === 0 ? (
                <div className="rounded-md border border-border bg-card py-14 text-center">
                    <p className="text-sm text-muted-foreground">
                        {orders.length === 0
                            ? "You have not placed any orders yet."
                            : `No ${filter.toLowerCase()} orders found.`}
                    </p>
                    <Link to="/menu" className="mt-4 inline-block">
                        <Button variant="secondary" size="sm">
                            Browse Menu
                        </Button>
                    </Link>
                </div>
            ) : (
                <div className="grid gap-8 lg:grid-cols-[1fr_380px] lg:items-start">
                    {/* Left: Scannable Order List */}
                    <div className="divide-y divide-border rounded-md border border-border bg-card">
                        {filteredOrders.map((order) => {
                            const isSelected = selectedOrder?._id === order._id;
                            return (
                                <button
                                    key={order._id}
                                    type="button"
                                    onClick={() => setSelectedId(order._id)}
                                    className={`flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors ${
                                        isSelected ? "bg-muted/60" : "hover:bg-muted/30"
                                    }`}
                                >
                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-semibold text-foreground">
                                            {order.foodItem}{" "}
                                            <span className="font-normal text-muted-foreground">
                                                × {order.quantity}
                                            </span>
                                        </p>
                                        <p className="mt-0.5 text-xs text-muted-foreground">
                                            {new Date(order.createdAt).toLocaleDateString()}
                                        </p>
                                    </div>

                                    <div className="flex shrink-0 items-center gap-4">
                                        <span className="text-sm font-semibold text-foreground">
                                            ₹{Number(order.totalPrice).toFixed(2)}
                                        </span>
                                        <Badge variant={statusVariant(order.status)}>
                                            {order.status}
                                        </Badge>
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    {/* Right: Selected Order Live Timeline */}
                    {selectedOrder && (
                        <aside className="sticky top-24 rounded-md border border-border bg-card p-6">
                            <div className="border-b border-border pb-4">
                                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                    Selected Order
                                </p>
                                <h2 className="mt-1 font-serif text-xl text-foreground">
                                    {selectedOrder.foodItem} × {selectedOrder.quantity}
                                </h2>
                                <p className="mt-1 text-sm font-semibold text-foreground">
                                    ₹{Number(selectedOrder.totalPrice).toFixed(2)}
                                </p>
                            </div>

                            <ol className="mt-5 space-y-5">
                                {TIMELINE.map((step, idx) => {
                                    const completed = idx <= currentStep;
                                    return (
                                        <li key={step.key} className="flex items-start gap-3">
                                            {completed ? (
                                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                                            ) : (
                                                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/50" />
                                            )}
                                            <div>
                                                <p
                                                    className={`text-sm ${
                                                        completed
                                                            ? "font-medium text-foreground"
                                                            : "text-muted-foreground"
                                                    }`}
                                                >
                                                    {step.label}
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    {step.detail}
                                                </p>
                                            </div>
                                        </li>
                                    );
                                })}
                            </ol>
                        </aside>
                    )}
                </div>
            )}
        </main>
    );
};
