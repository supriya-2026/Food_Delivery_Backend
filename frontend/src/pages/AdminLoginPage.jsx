import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { loginAdmin } from "../api/authApi";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent } from "../components/ui/card";

export const AdminLoginPage = () => {
    const [identifier, setIdentifier] = useState("");
    const [password, setPassword] = useState("");
    const [fieldErrors, setFieldErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const { token, role, saveSession } = useAuth();
    const { toast } = useToast();
    const navigate = useNavigate();

    if (token && role === "admin") {
        return <Navigate to="/admin" replace />;
    }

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
            toast.error(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="mx-auto flex max-w-6xl justify-center px-5 py-12">
            <Card className="w-full max-w-md">
                <CardContent className="p-7">
                    <h1 className="font-serif text-2xl text-foreground">Admin Sign In</h1>
                    <p className="mt-1 mb-5 text-sm text-muted-foreground">
                        Sign in with your admin phone number or email to manage the menu, customers, and deliveries.
                    </p>

                    <form onSubmit={handleSubmit} noValidate className="space-y-4">
                        <div className="space-y-1.5">
                            <label htmlFor="identifier" className="text-xs font-medium text-muted-foreground">
                                Phone or Email
                            </label>
                            <Input
                                id="identifier"
                                type="text"
                                placeholder="e.g. 9999999999"
                                value={identifier}
                                onChange={(e) => {
                                    setIdentifier(e.target.value);
                                    setFieldErrors((prev) => ({ ...prev, identifier: "" }));
                                }}
                                className={fieldErrors.identifier ? "border-destructive" : ""}
                            />
                            {fieldErrors.identifier && (
                                <p className="text-xs text-destructive">{fieldErrors.identifier}</p>
                            )}
                        </div>

                        <div className="space-y-1.5">
                            <label htmlFor="admin-password" className="text-xs font-medium text-muted-foreground">
                                Password
                            </label>
                            <Input
                                id="admin-password"
                                type="password"
                                value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value);
                                    setFieldErrors((prev) => ({ ...prev, password: "" }));
                                }}
                                className={fieldErrors.password ? "border-destructive" : ""}
                            />
                            {fieldErrors.password && (
                                <p className="text-xs text-destructive">{fieldErrors.password}</p>
                            )}
                        </div>

                        <Button type="submit" className="mt-2 w-full" disabled={loading}>
                            {loading ? "Signing in..." : "Sign In as Admin"}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </main>
    );
};
