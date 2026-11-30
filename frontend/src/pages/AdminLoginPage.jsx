
import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

import { loginAdmin } from "../api/authApi";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent } from "../components/ui/card";

export const AdminLoginPage = () => {
    const [identifier, setIdentifier] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [fieldErrors, setFieldErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const { token, role, saveSession } = useAuth();
    const { toast } = useToast();
    const navigate = useNavigate();

    // Redirect if admin is already logged in
    if (token && role === "admin") {
        return <Navigate to="/admin" replace />;
    }

    // Form validation
    const validate = () => {
        const errors = {};

        if (!identifier.trim()) {
            errors.identifier = "Phone number or email is required.";
        }

        if (!password) {
            errors.password = "Password is required.";
        } else if (password.length < 4) {
            errors.password = "Password must be at least 4 characters.";
        }

        setFieldErrors(errors);

        return Object.keys(errors).length === 0;
    };

    // Admin login
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validate()) return;

        setLoading(true);

        try {
            const trimmed = identifier.trim();

            const payload = trimmed.includes("@")
                ? { email: trimmed, password }
                : { phone: trimmed, password };

            const res = await loginAdmin(payload);

            saveSession(res.data, res.token, "admin");

            toast.success("Signed in to Admin Workspace.");

            navigate("/admin");
        } catch (err) {
            toast.error(
                err.message || "Admin login failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="mx-auto flex max-w-6xl justify-center px-5 py-12">
            <Card className="w-full max-w-md">

                <CardContent className="p-7">

                    <h1 className="font-serif text-2xl text-foreground">
                        Admin Sign In
                    </h1>

                    <p className="mt-1 mb-5 text-sm text-muted-foreground">
                        Sign in with your admin phone number or email to
                        manage the menu, customers, and deliveries.
                    </p>

                    <form
                        onSubmit={handleSubmit}
                        noValidate
                        className="space-y-4"
                    >

                        {/* Phone or Email */}
                        <div className="space-y-1.5">

                            <label
                                htmlFor="identifier"
                                className="text-xs font-medium text-muted-foreground"
                            >
                                Phone or Email
                            </label>

                            <Input
                                id="identifier"
                                type="text"
                                placeholder="e.g. 9999999999"
                                value={identifier}
                                onChange={(e) => {
                                    setIdentifier(e.target.value);

                                    setFieldErrors((prev) => ({
                                        ...prev,
                                        identifier: ""
                                    }));
                                }}
                                className={
                                    fieldErrors.identifier
                                        ? "border-destructive"
                                        : ""
                                }
                            />

                            {fieldErrors.identifier && (
                                <p className="text-xs text-destructive">
                                    {fieldErrors.identifier}
                                </p>
                            )}

                        </div>

                        {/* Password with Show/Hide */}
                        <div className="space-y-1.5">

                            <label
                                htmlFor="admin-password"
                                className="text-xs font-medium text-muted-foreground"
                            >
                                Password
                            </label>

                            <div className="relative">

                                <Input
                                    id="admin-password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => {
                                        setPassword(e.target.value);

                                        setFieldErrors((prev) => ({
                                            ...prev,
                                            password: ""
                                        }));
                                    }}
                                    className={`pr-11 ${
                                        fieldErrors.password
                                            ? "border-destructive"
                                            : ""
                                    }`}
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword((prev) => !prev)
                                    }
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                                    aria-label={
                                        showPassword
                                            ? "Hide password"
                                            : "Show password"
                                    }
                                    title={
                                        showPassword
                                            ? "Hide password"
                                            : "Show password"
                                    }
                                >
                                    {showPassword ? (
                                        <EyeOff size={18} />
                                    ) : (
                                        <Eye size={18} />
                                    )}
                                </button>

                            </div>

                            {fieldErrors.password && (
                                <p className="text-xs text-destructive">
                                    {fieldErrors.password}
                                </p>
                            )}

                        </div>

                        {/* Login Button */}
                        <Button
                            type="submit"
                            className="mt-2 w-full"
                            disabled={loading}
                        >
                            {loading
                                ? "Signing in..."
                                : "Sign In as Admin"}
                        </Button>

                    </form>

                </CardContent>

            </Card>

        </main>
    );
};
