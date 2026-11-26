import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import { ToastProvider } from "./context/ToastContext";
import { Toaster } from "./components/ui/toaster";
import { Navbar } from "./components/Navbar";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { MenuPage } from "./pages/MenuPage";
import { FoodDetailPage } from "./pages/FoodDetailPage";
import { CustomerAuthPage } from "./pages/CustomerAuthPage";
import { CustomerOrdersPage } from "./pages/CustomerOrdersPage";
import { AdminLoginPage } from "./pages/AdminLoginPage";
import { AdminDashboardPage } from "./pages/AdminDashboardPage";

export default function App() {
    return (
        <BrowserRouter>
            <ToastProvider>
                <AuthProvider>
                    <CartProvider>
                        <Navbar />
                        <Routes>
                            <Route path="/" element={<MenuPage />} />
                            <Route path="/foods/:id" element={<FoodDetailPage />} />
                            <Route path="/login" element={<CustomerAuthPage />} />
                            <Route path="/admin/login" element={<AdminLoginPage />} />
                            <Route
                                path="/orders"
                                element={
                                    <ProtectedRoute allowedRole="customer" redirectTo="/login">
                                        <CustomerOrdersPage />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="/admin"
                                element={
                                    <ProtectedRoute allowedRole="admin" redirectTo="/admin/login">
                                        <AdminDashboardPage />
                                    </ProtectedRoute>
                                }
                            />
                            <Route path="*" element={<Navigate to="/" replace />} />
                        </Routes>
                        <Toaster />
                    </CartProvider>
                </AuthProvider>
            </ToastProvider>
        </BrowserRouter>
    );
}
