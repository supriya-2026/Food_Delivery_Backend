import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import { ToastProvider } from "./context/ToastContext";
import { Toaster } from "./components/ui/toaster";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { HomePage } from "./pages/HomePage";
import { MenuPage } from "./pages/MenuPage";
import { FoodDetailPage } from "./pages/FoodDetailPage";
import { CustomerAuthPage } from "./pages/CustomerAuthPage";
import { CartPage } from "./pages/CartPage";
import { CustomerOrdersPage } from "./pages/CustomerOrdersPage";
import { AdminLoginPage } from "./pages/AdminLoginPage";
import { AdminDashboardPage } from "./pages/AdminDashboardPage";

export default function App() {
    return (
        <BrowserRouter>
            <ToastProvider>
                <AuthProvider>
                    <CartProvider>
                        <div className="flex min-h-screen flex-col">
                            <Navbar />
                            <div className="flex-1">
                                <Routes>
                                    <Route path="/" element={<HomePage />} />
                                    <Route path="/menu" element={<MenuPage />} />
                                    <Route path="/foods/:id" element={<FoodDetailPage />} />
                                    <Route path="/login" element={<CustomerAuthPage />} />
                                    <Route path="/admin/login" element={<AdminLoginPage />} />
                                    <Route
                                        path="/cart"
                                        element={
                                            <ProtectedRoute allowedRole="customer" redirectTo="/login">
                                                <CartPage />
                                            </ProtectedRoute>
                                        }
                                    />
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
                            </div>
                            <Footer />
                        </div>
                        <Toaster />
                    </CartProvider>
                </AuthProvider>
            </ToastProvider>
        </BrowserRouter>
    );
}
