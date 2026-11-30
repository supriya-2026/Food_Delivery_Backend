import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginCustomer, registerCustomer } from "../api/authApi";
import { useAuth } from "../context/AuthContext";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent } from "../components/ui/card";

export const CustomerAuthPage = () => {
    const [mode, setMode] = useState("login");
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        address: ""
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const { saveSession } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const res =
                mode === "login"
                    ? await loginCustomer({ email: form.email, password: form.password })
                    : await registerCustomer(form);

            saveSession(res.data, res.token, "customer");
            navigate("/");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="mx-auto flex max-w-7xl justify-center px-5 py-12">
            <Card className="w-full max-w-md">
                <CardContent className="p-7">
                    <div className="mb-6 grid grid-cols-2 border-b border-border">
                        <button
                            type="button"
                            onClick={() => {
                                setMode("login");
                                setError("");
                            }}
                            className={`cursor-pointer border-b-2 pb-2.5 text-sm font-medium transition-colors ${
                                mode === "login"
                                    ? "border-primary text-foreground"
                                    : "border-transparent text-muted-foreground"
                            }`}
                        >
                            Sign In
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                setMode("register");
                                setError("");
                            }}
                            className={`cursor-pointer border-b-2 pb-2.5 text-sm font-medium transition-colors ${
                                mode === "register"
                                    ? "border-primary text-foreground"
                                    : "border-transparent text-muted-foreground"
                            }`}
                        >
                            Create Account
                        </button>
                    </div>

                    <h1 className="font-serif text-2xl text-foreground">
                        {mode === "login" ? "Welcome back" : "Join Table & Tiffin"}
                    </h1>
                    <p className="mt-1 mb-5 text-sm text-muted-foreground">
                        {mode === "login"
                            ? "Sign in with your customer credentials to place and track orders."
                            : "Register once to order freshly prepared meals."}
                    </p>

                    {error && (
                        <div className="mb-4 rounded-sm bg-red-50 px-3.5 py-2.5 text-sm text-destructive">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {mode === "register" && (
                            <div className="space-y-1.5">
                                <label htmlFor="name" className="text-xs font-medium text-muted-foreground">
                                    Full Name
                                </label>
                                <Input
                                    id="name"
                                    name="name"
                                    type="text"
                                    value={form.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        )}

                        <div className="space-y-1.5">
                            <label htmlFor="email" className="text-xs font-medium text-muted-foreground">
                                Email Address
                            </label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                value={form.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label htmlFor="password" className="text-xs font-medium text-muted-foreground">
                                Password
                            </label>
                            <Input
                                id="password"
                                name="password"
                                type="password"
                                value={form.password}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {mode === "register" && (
                            <div className="space-y-1.5">
                                <label htmlFor="address" className="text-xs font-medium text-muted-foreground">
                                    Delivery Address
                                </label>
                                <Input
                                    id="address"
                                    name="address"
                                    type="text"
                                    value={form.address}
                                    onChange={handleChange}
                                />
                            </div>
                        )}

                        <Button type="submit" className="mt-2 w-full" disabled={loading}>
                            {loading
                                ? "Please wait..."
                                : mode === "login"
                                ? "Sign In"
                                : "Create Account"}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </main>
    );
};
